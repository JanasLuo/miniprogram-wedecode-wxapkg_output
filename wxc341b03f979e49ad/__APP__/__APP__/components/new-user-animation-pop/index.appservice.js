$gwx_XC_48=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_48 || [];
function gz$gwx_XC_48_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_48_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_48_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_48_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'pop'])
Z([[7],[3,'showBgImg']])
Z([[7],[3,'timeShowType']])
Z(z[0])
Z([[7],[3,'countTime']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_48_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_48_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_48=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_48=true;
var x=['./components/new-user-animation-pop/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_48_1()
var x1S=_n('view')
_rz(z,x1S,'class',0,e,s,gg)
var o2S=_v()
_(x1S,o2S)
if(_oz(z,1,e,s,gg)){o2S.wxVkey=1
}
else{o2S.wxVkey=2
var f3S=_mz(z,'time-count',['showType',2,'styleClass',1,'targetTime',2],[],e,s,gg)
_(o2S,f3S)
}
o2S.wxXCkey=1
o2S.wxXCkey=3
_(r,x1S)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_48";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_48();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/new-user-animation-pop/index.wxml'] = [$gwx_XC_48, './components/new-user-animation-pop/index.wxml'];else __wxAppCode__['components/new-user-animation-pop/index.wxml'] = $gwx_XC_48( './components/new-user-animation-pop/index.wxml' );
	;__wxRoute = "components/new-user-animation-pop/index";__wxRouteBegin = true;__wxAppCurrentFile__="components/new-user-animation-pop/index.js";define("components/new-user-animation-pop/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../adapter/index.js"),t=require("../../api/analytics.js").event,o=e.wxAPI.navigateTo,i={data:{countDay:2,showBgImg:!0},properties:{newUserCoupon:{type:Object,value:{},observer:function(){this.handleUpdate()}},categoryCode:{type:String},secondCategoryType:{type:String}},methods:{handleUpdate:function(){var e=this.data.newUserCoupon,t=e.coupon_status,o=e.countTime;this.countTime=o>0?o:0;var i=Math.ceil(this.countTime/86400);this.setData({hasGetCoupon:1===t,countTime:this.countTime,timeShowType:i>=3?"text":"number",countDay:i})},onClickUse:function(){var e=this,t=this.properties,i=t.newUserCoupon,n=t.categoryCode,r=t.secondCategoryType,a=i.scheme;o({url:a||"/sub-activity-inner/new-comer-new/index?category_code=".concat(n,"&second_category_type=").concat(r,"&source_id=99")}),setTimeout((function(){e.triggerEvent("hideNewUserPop")}),1e3),this.reportNewUserLxParams("click","b_waimai_frlnsocu_mc")},onClose:function(){this.triggerEvent("hideNewUserPop"),this.reportNewUserLxParams("click","b_waimai_k8wxn4a0_mc")},reportNewUserLxParams:function(e,o){var i=this.properties.newUserCoupon,n=void 0===i?{}:i,r=n.coupon_value,a=n.limit_price_value;t({event_type:e,val_bid:o,val_lab:{coupon_amount:r,coupon_threshold:a}})}},ready:function(){var e=this;this.reportNewUserLxParams("view","b_waimai_besyqur1_mv"),setTimeout((function(){e.setData({showBgImg:!1})}),1e3)}};require("../../npm/@sgfe/sg-replace-comp/index.js").component(i);
},{isPage:false,isComponent:true,currentFile:'components/new-user-animation-pop/index.js'});require("components/new-user-animation-pop/index.js");