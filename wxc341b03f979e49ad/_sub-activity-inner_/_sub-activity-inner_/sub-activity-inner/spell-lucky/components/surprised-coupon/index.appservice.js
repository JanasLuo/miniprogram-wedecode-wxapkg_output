$gwx5_XC_46=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_46 || [];
function gz$gwx5_XC_46_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_46_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_46_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_46_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showCoupon']])
Z([3,'suprise-coupon-wrap'])
Z([3,'closeDialog'])
Z(z[0])
Z([[7],[3,'isShowCount']])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_46_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_46_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_46=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_46=true;
var x=['./sub-activity-inner/spell-lucky/components/surprised-coupon/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_46_1()
var l3R=_v()
_(r,l3R)
if(_oz(z,0,e,s,gg)){l3R.wxVkey=1
var a4R=_mz(z,'view-catch',['catchtouchmove',-1,'class',1],[],e,s,gg)
var t5R=_mz(z,'common-dialog',['bind:closeDialog',2,'show',1],[],e,s,gg)
var e6R=_v()
_(t5R,e6R)
if(_oz(z,4,e,s,gg)){e6R.wxVkey=1
}
e6R.wxXCkey=1
_(a4R,t5R)
_(l3R,a4R)
}
l3R.wxXCkey=1
l3R.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_46";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_46();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-activity-inner/spell-lucky/components/surprised-coupon/index.wxml'] = [$gwx5_XC_46, './sub-activity-inner/spell-lucky/components/surprised-coupon/index.wxml'];else __wxAppCode__['sub-activity-inner/spell-lucky/components/surprised-coupon/index.wxml'] = $gwx5_XC_46( './sub-activity-inner/spell-lucky/components/surprised-coupon/index.wxml' );
	;__wxRoute = "sub-activity-inner/spell-lucky/components/surprised-coupon/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-activity-inner/spell-lucky/components/surprised-coupon/index.js";define("sub-activity-inner/spell-lucky/components/surprised-coupon/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../@babel/runtime/helpers/interopRequireDefault").default,e=require("../../../../adapter/index.js"),i=t(require("../../../../utils/mix.js")),o=t(require("../../view_click.js")),n=new(t(require("../../../../utils/coupon-countdown.js")).default),a=e.wxAPI.navigateTo,s={properties:{activityInfo:{type:Object,value:{},observer:function(t){if(t&&t.surprisedText){var e=t.surprisedText.split("#");this.setData({supriseText:e})}}},baseInfo:{type:Object,value:{}},messageid:{type:String,value:""},activityUuid:{type:String,value:""},couponVo:{type:Object,value:{}},isShow:{type:Boolean,value:!1,observer:function(t){t&&(this._lxViewClick("view","b_waimai_0vxjbhsu_mv",{page_type:1}),this.setData({showCoupon:!0}))}}},observers:{"activityInfo.couponVO":function(t){var e=this;t&&t.etime&&n.startCountDown(t.etime,(function(t){e.onChangeCount(t)}))}},data:{countDownUnit:"",countDownTxt:"",showCartoon:!1,showCoupon:!1,isShowCount:!0,show:!0,supriseText:[]},methods:{onChangeCount:function(t){var e=t.countDownTxt,i=t.isShowCount,o=t.countDownUnit;this.setData({countDownTxt:e,isShowCount:i,countDownUnit:o})},closeDialog:function(){this._lxViewClick("click","b_waimai_8dw67de0_mc",{page_type:1}),this.setData({showCoupon:!1})},topClose:function(){this._lxViewClick("click","b_waimai_x6kpyib2_mc",{page_type:1}),this.setData({showCoupon:!1})},goUse:function(){this.setData({showCoupon:!1}),this._lxViewClick("click","b_waimai_o5tjjli9_mc",{page_type:1});var t=this.data,e=t.activityInfo,i=e.teamId,o=e.couponVO,n=o.couponConfigId,s=o.urlKey,u=o.couponViewId,c=t.activityUuid,r=t.messageid,p=decodeURIComponent(JSON.stringify({couponConfigId:n,urlKey:s,couponViewId:u}));a({url:"/sub-activity/new-landing/index?teamId=".concat(i,"&activityUuid=").concat(c,"&messageid=").concat(r,"&from=1&coupon=").concat(p)})}}};require("../../../../npm/@sgfe/sg-replace-comp/index.js").component((0,i.default)(s,o.default));
},{isPage:false,isComponent:true,currentFile:'sub-activity-inner/spell-lucky/components/surprised-coupon/index.js'});require("sub-activity-inner/spell-lucky/components/surprised-coupon/index.js");