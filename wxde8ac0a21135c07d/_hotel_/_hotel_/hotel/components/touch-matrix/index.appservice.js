$gwx35_XC_50=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx35_XC_50 || [];
function gz$gwx35_XC_50_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx35_XC_50_1)return __WXML_GLOBAL__.ops_cached.$gwx35_XC_50_1
__WXML_GLOBAL__.ops_cached.$gwx35_XC_50_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'displayFailed'])
Z([3,'displayed'])
Z([3,'onClick'])
Z([[7],[3,'params']])
Z([[7],[3,'style']])
Z([[7],[3,'templateId']])
Z([[7],[3,'touch_mode']])
})(__WXML_GLOBAL__.ops_cached.$gwx35_XC_50_1);return __WXML_GLOBAL__.ops_cached.$gwx35_XC_50_1
}
__WXML_GLOBAL__.ops_set.$gwx35_XC_50=z;
__WXML_GLOBAL__.ops_init.$gwx35_XC_50=true;
var x=['./hotel/components/touch-matrix/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx35_XC_50_1()
var tWS=_mz(z,'template-selector',['bind:displayFailed',0,'bind:displayed',1,'bind:onClick',1,'params',2,'style',3,'templateId',4,'touch_mode',5],[],e,s,gg)
_(r,tWS)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx35_XC_50";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx35_XC_50();	if (__vd_version_info__.delayedGwx) __wxAppCode__['hotel/components/touch-matrix/index.wxml'] = [$gwx35_XC_50, './hotel/components/touch-matrix/index.wxml'];else __wxAppCode__['hotel/components/touch-matrix/index.wxml'] = $gwx35_XC_50( './hotel/components/touch-matrix/index.wxml' );
	;__wxRoute = "hotel/components/touch-matrix/index";__wxRouteBegin = true;__wxAppCurrentFile__="hotel/components/touch-matrix/index.js";define("hotel/components/touch-matrix/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../npm/@nibfe/hotel-mini-programs-nifty/dist/nifty.esm-bundler.js");function e(){return(e=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var i=arguments[e];for(var a in i)Object.prototype.hasOwnProperty.call(i,a)&&(t[a]=i[a])}return t}).apply(this,arguments)}var i=-999;Component({properties:{params:{type:Object,value:{}},templateId:{type:Number,value:0},style:{type:String,value:""},watch:{type:Boolean,value:!0}},lifetimes:{ready:function(){var e=this,i=t.Nifty.Core.touchMatrix,a=i.touchmatrixLoaded,o=i.observer;a?this.init():o&&o.on("touchmatrixLoaded",(function(){e.init()}))}},methods:{init:function(){var t,e=this,a=getApp().space_matrix?getApp().space_matrix.getEventKeyFromRoute():"";(null===(t=getApp())||void 0===t?void 0:t.event_matrix)&&getApp().event_matrix.on("TM_DIALOG_SHOW"+a,(function(t){if(e.data.watch)try{i=t.msg_id;var a=t.msg_body;e.messageHandler(a)}catch(t){}}))},messageHandler:function(e){var i=this,a=e.touch_mode,o=e.style.duration,d=e.business_data.alert_module_list[0].json_data||{},p=d.param_map;p.touch_mode=a;var n=d.pageid;d.wx_platform===t.Nifty.Core.env.getAppName()?(this.setData({params:p,templateId:n,touch_mode:a}),-1!==Number(o)&&setTimeout((function(){i.setData({templateId:0})}),Number(o))):this.displayFailed({detail:{failed_reason:"不在目标小程序"}})},onClick:function(a){var o=a.detail.button_name,d=this.data,p=d.params,n=d.templateId,_=p.activity_id,r=void 0===_?-999:_,s=p.traceid,l=void 0===s?-999:s,c=p.extParam||{},u=c.coupon_type,m=void 0===u?-999:u,v=c.coupon_sub_type,y=void 0===v?-999:v,h=c.apply_id,f={activity_id:r,button_name:o,coupon_sub_type:y,coupon_type:m,hotel_coupons_id:void 0===h?-999:h,message_id:i,templet_id:n,trace_id:l};t.Nifty.Core.lx.setTag("hotel",{hotel_frontpage:e({bid:"b_hotel_cnaha27s_mc"},f)}),t.Nifty.Core.lx.moduleClick("b_hotel_cnaha27s_mc",f)},displayed:function(){var e=this.data,a=e.params,o=e.templateId,d=a.activity_id,p=void 0===d?-999:d,n=a.traceid,_=void 0===n?-999:n,r=a.extParam||{},s=r.coupon_type,l=void 0===s?-999:s,c=r.coupon_sub_type,u=void 0===c?-999:c,m=r.apply_id,v=void 0===m?-999:m;t.Nifty.Core.lx.moduleView("b_hotel_cnaha27s_mv",{activity_id:p,coupon_sub_type:u,coupon_type:l,hotel_coupons_id:v,message_id:i,templet_id:o,trace_id:_})},displayFailed:function(e){var a=e.detail.failed_reason,o=this.data,d=o.params,p=o.templateId,n=d.activity_id,_=void 0===n?-999:n,r=d.traceid,s=void 0===r?-999:r,l=d.extParam||{},c=l.coupon_type,u=void 0===c?-999:c,m=l.coupon_sub_type,v=void 0===m?-999:m,y=l.apply_id,h=void 0===y?-999:y;t.Nifty.Core.lx.moduleView("b_hotel_m37i1pyy_mv",{failed_reason:a,activity_id:_,coupon_sub_type:v,coupon_type:u,hotel_coupons_id:h,message_id:i,templet_id:p,trace_id:s})}}});
},{isPage:false,isComponent:true,currentFile:'hotel/components/touch-matrix/index.js'});require("hotel/components/touch-matrix/index.js");