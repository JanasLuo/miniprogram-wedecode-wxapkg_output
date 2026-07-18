$gwx64_XC_91=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
if(typeof global==='undefined'){if (typeof __GWX_GLOBAL__==='undefined')global={};else global=__GWX_GLOBAL__;}if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
var e_={}
if(typeof(global.entrys)==='undefined')global.entrys={};e_=global.entrys;
var d_={}
if(typeof(global.defines)==='undefined')global.defines={};d_=global.defines;
var f_={}
if(typeof(global.modules)==='undefined')global.modules={};f_=global.modules || {};
var p_={}
__WXML_GLOBAL__.ops_cached = __WXML_GLOBAL__.ops_cached || {}
__WXML_GLOBAL__.ops_set = __WXML_GLOBAL__.ops_set || {};
__WXML_GLOBAL__.ops_init = __WXML_GLOBAL__.ops_init || {};
var z=__WXML_GLOBAL__.ops_set.$gwx64_XC_91 || [];
function gz$gwx64_XC_91_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx64_XC_91_1)return __WXML_GLOBAL__.ops_cached.$gwx64_XC_91_1
__WXML_GLOBAL__.ops_cached.$gwx64_XC_91_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'coupon']],[3,'unit']])
})(__WXML_GLOBAL__.ops_cached.$gwx64_XC_91_1);return __WXML_GLOBAL__.ops_cached.$gwx64_XC_91_1
}
__WXML_GLOBAL__.ops_set.$gwx64_XC_91=z;
__WXML_GLOBAL__.ops_init.$gwx64_XC_91=true;
var x=['./packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/widgets/rt/CouponItem.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx64_XC_91_1()
var xST=_v()
_(r,xST)
if(_oz(z,0,e,s,gg)){xST.wxVkey=1
}
xST.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx64_XC_91";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx64_XC_91();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/widgets/rt/CouponItem.wxml'] = [$gwx64_XC_91, './packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/widgets/rt/CouponItem.wxml'];else __wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/widgets/rt/CouponItem.wxml'] = $gwx64_XC_91( './packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/widgets/rt/CouponItem.wxml' );
	;__wxRoute = "packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/widgets/rt/CouponItem";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/widgets/rt/CouponItem.js";define("packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/widgets/rt/CouponItem.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("Oaf5",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,{MDIA:function(e,t){},Oaf5:function(e,t,s){s.r(t);var i=s("ONqW"),r=s("MDIA"),a=s.n(r),c=s("WwLc"),o=s("FyhB"),u=s("mXrz"),d=s("YeA1"),n={props:{disabled:Boolean,coupon:Object,kdtId:Number,customClass:String,source:Number},data:()=>({subscribeQuery:u.b}),computed:{itemFontSize(){return"font-size: "+this.coupon.size+"px"},couponItemDisabled(){return this.disabled?"coupon-item-disabled":""}},methods:{subscribeMessage(){this.$emit("subscribe-message",this.handleUse)},handleUse(){var{fetchId:e,activityTypeGroup:t}=this.coupon,s="card";t===c.h.CARD.KEY&&(s=c.h.CARD.VALUE),t===c.h.CODE.KEY&&(s=c.h.CODE.VALUE),Object(i.a)().log({et:"click",ei:"coupon_visit_click",en:"进店有礼优惠券点击",params:{coupon_id:e}}),Object(o.a)({couponId:e,groupType:s,kdtId:this.kdtId}).then(e=>{var{weappUrl:t,isSwitchTab:s,qqUrl:i,h5Url:r,aliappUrl:a}=e,c=t;this.$emit("close");var{dmc:o}=Object(d.a)();return s?o.switchTab(c):o.navigate(c)}).catch(e=>{var{msg:t}=e;a()(t)})}},ud:!0},p=s("9ZMt");t.default=p.default.component(n)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/widgets/rt/CouponItem.js'});require("packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/widgets/rt/CouponItem.js");