$gwx41_XC_35=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx41_XC_35 || [];
function gz$gwx41_XC_35_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx41_XC_35_1)return __WXML_GLOBAL__.ops_cached.$gwx41_XC_35_1
__WXML_GLOBAL__.ops_cached.$gwx41_XC_35_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'share-wrap'])
Z([[7],[3,'containerStyle']])
Z([3,'handleShare'])
Z([3,'share-content'])
Z([[2,'&&'],[[7],[3,'isButtonShare']],[[2,'!'],[[7],[3,'isHarmony']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx41_XC_35_1);return __WXML_GLOBAL__.ops_cached.$gwx41_XC_35_1
}
__WXML_GLOBAL__.ops_set.$gwx41_XC_35=z;
__WXML_GLOBAL__.ops_init.$gwx41_XC_35=true;
var x=['./youxuan-sub-5/3e1e.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx41_XC_35_1()
var o2Q=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var o4Q=_mz(z,'view',['bindtap',2,'class',1],[],e,s,gg)
var f5Q=_n('slot')
_(o4Q,f5Q)
_(o2Q,o4Q)
var x3Q=_v()
_(o2Q,x3Q)
if(_oz(z,4,e,s,gg)){x3Q.wxVkey=1
}
x3Q.wxXCkey=1
_(r,o2Q)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx41_XC_35";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx41_XC_35();	if (__vd_version_info__.delayedGwx) __wxAppCode__['youxuan-sub-5/3e1e.wxml'] = [$gwx41_XC_35, './youxuan-sub-5/3e1e.wxml'];else __wxAppCode__['youxuan-sub-5/3e1e.wxml'] = $gwx41_XC_35( './youxuan-sub-5/3e1e.wxml' );
	;__wxRoute = "youxuan-sub-5/3e1e";__wxRouteBegin = true;__wxAppCurrentFile__="youxuan-sub-5/3e1e.js";define("youxuan-sub-5/3e1e.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("./_api.js").qw.getApp,s=require("./_api.js").qw.Component,i=t().yx_req("./2ed2.js"),r=require("./12aa.js"),a=require("./d430.js"),o=require("./2f61.js"),h=require("./b948.js"),n=t().yx_req("./76a9.js"),l=t().yx_req("./b8a1.js")(s),d=t(),p="PShare";l({properties:{containerStyle:{type:String},isMenuShare:{type:Boolean},data:{type:Object},paramsData:{type:Object},lxData:{type:Object},qrcodeConfig:{type:Object},shareId:{type:String},moduleRoute:{type:String},isNewPop:{type:Boolean,value:!1},shareKey:{type:String,value:""},singleMode:{type:Number,value:0},isShowOwnPoster:{type:Boolean,value:!1},isNative:{type:Boolean,value:!1}},data:{shareInfo:null,showActionPop:!1,isButtonShare:!1,isHarmony:null==d||null==(e=d.$systemInfo)?void 0:e.isHarmony()},observers:{"data, lxData, paramsData":function(e){e&&this.reloadData()},"shareId, moduleRoute":function(e){e&&this.init()},isNewPop:function(e){e&&this.init()}},methods:{init:function(){var e=this;if(!0!==this.inited){var t=this.properties,s=t.shareId,a=t.moduleRoute,h=t.isMenuShare,n=t.data,l=t.lxData,d=t.shareKey,u=t.qrcodeConfig,f=t.isNewPop,c=t.isShowOwnPoster;s&&(a||f)?(this.inited=!0,this.checkShareModule(),this.lifeCycle={afterShared:this.afterShared.bind(this),popAfterClosed:this.popAfterClosed.bind(this),shared:this.shared.bind(this),popShow:this.popShow.bind(this),showOwnPoster:this.showOwnPoster.bind(this),popClick:this.popClick.bind(this)},this.shareModule?this.refreshData():(0,r.initModule)({shareId:s,moduleRoute:a,isMenuShare:h,data:n,shareKey:d,lxData:l,qrcodeConfig:u,isShowOwnPoster:c,lifeCycle:this.lifeCycle}).then((function(t){e.shareModule=t,e.hasInit=!0,e.refreshData()})),this.popModule=(0,o.getPopModule)(a)):i.log.error(p,"init shareId: "+s+", "+a+", "+f)}},refreshData:function(){var e=this.properties.singleMode,t=void 0===e?a.SHARETYPE.ALL:e;if(this.checkShareModule(),this.shareModule&&this.shareModule.getShareConfigs){this.reloadData();var s=this.shareModule.getShareConfigs();if(t!==a.SHARETYPE.ALL&&(s=(s||[]).filter((function(e){return e.type===t}))),s&&s.length>0&&1===s.length){var r=s[0].shareItem||{};this.setData({isButtonShare:r.type===a.SHARETYPE.WXFRIEND||r.type===a.SHARETYPE.WEBPAGE,shareInfo:{shareId:r.shareId,shareKey:r.shareKey,type:r.type}})}var o=this.properties.shareId;h.shareMonitor.reportShareConfigListInvalid({shareConfigId:o},!1),this.shareConfigs=s,i.log.info(p,"refreshData shareConfigs: "+this.shareConfigs)}},checkShareModule:function(){var e=this.properties,t=e.shareId,s=e.shareKey;i.log.info(p,"checkShareModule: "+t+", "+s),t&&!this.shareModule&&(this.shareModule=(0,r.getShareModule)({shareId:t,shareKey:s}))},reloadData:function(){var e;this.checkShareModule(),i.log.info(p,"reloadData: "+this.data.data+", "+this.data.lxData),null==(e=this.shareModule)||e.reloadData({data:this.data.data||this.data.paramsData,lxData:this.data.lxData,moduleRoute:this.data.moduleRoute,qrcodeConfig:this.data.qrcodeConfig,lifeCycle:this.lifeCycle})},showWxToast:function(e){n.showToast({title:e,icon:"none",duration:1e3})},handleShare:function(){var e,t,s;if(null!=d&&null!=(e=d.$systemInfo)&&e.isHarmony())null==(t=(s=d.page()).toast)||t.call(s,"该系统暂不支持分享功能！");else if(this.shareConfigs&&0!==this.shareConfigs.length){if(this.shareConfigs&&this.shareConfigs.length>1||this.properties.isNative&&this.data.isButtonShare){var r=this.properties.lxData||{},a=r.mvBid,h=void 0===a?"":a,n=r.closeBid,l=void 0===n?"":n,u=r.mvLxParams,f=void 0===u?{}:u,c=r.shareExtra;(0,o.closeAllPop)(this.popModule),(0,o.showPop)(this.popModule,{type:"n-share-pop",priority:1,data:{shareId:this.properties.shareId,shareKey:this.properties.shareKey,mvBid:h,closeBid:l,mvLxParams:f,shareExtra:c,popAfterClosed:this.popAfterClosed.bind(this),popShow:this.popShow.bind(this),showOwnPoster:this.showOwnPoster.bind(this),popClick:this.popClick.bind(this)}})}else this.doShareAction(this.shareConfigs[0]);this.triggerEvent("clickShare",{shareId:this.properties.shareId,shareKey:this.properties.shareKey})}else{var g,y;i.log.error(p,"handleShare shareId: "+this.properties.shareId+", "+this.shareConfigs);var S,v,C=!0===this.hasInit?"正在准备中，请稍后再试":"活动太火爆了，请稍后再试";this.properties.isNative?this.showWxToast(C):null==(S=(v=d.page()).toast)||S.call(v,C),null==d||null==(g=d.$cat)||null==(y=g.reportError)||y.call(g,{category:"jsError",secCategory:"promotion-share",level:"error",type:"shareConfig",content:{shareId:this.properties.shareId,shareKey:this.properties.shareKey,moduleRoute:this.properties.moduleRoute,hasInit:this.hasInit}})}},doShareAction:function(e){var t;this.checkShareModule();var s=null==(t=this.shareModule)?void 0:t.getAction(e);null==s||s.handle()},afterShared:function(e){this.triggerEvent("afterShared",e)},popAfterClosed:function(e){this.triggerEvent("popAfterClosed",e)},shared:function(e){this.triggerEvent("shared",e)},popShow:function(e){this.triggerEvent("popShow",e)},showOwnPoster:function(e){this.triggerEvent("showOwnPoster",e)},popClick:function(e){this.triggerEvent("popClick",e)}}});
},{isPage:false,isComponent:true,currentFile:'youxuan-sub-5/3e1e.js'});require("youxuan-sub-5/3e1e.js");