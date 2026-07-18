$gwx14_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_2 || [];
function gz$gwx14_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page-container-flex'])
Z([3,'main'])
Z([3,'onClickPanelHeader'])
Z([a,[3,'panel-header '],[[2,'?:'],[[2,'==='],[[7],[3,'activePanel']],[1,0]],[1,'panel-head-active'],[1,'']]])
Z([3,'0'])
Z([[7],[3,'commentsNum']])
Z([3,'main-swiper'])
Z([3,'postCommentsNumber'])
Z([[7],[3,'buz_type']])
Z([3,'tab-comemnt'])
Z([[7],[3,'loadComment']])
Z([[7],[3,'spu_id']])
Z([3,'tab-poi'])
Z([[7],[3,'isGatherPoi']])
Z([[7],[3,'loadPoi']])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_2=true;
var x=['./sub-restaurant/restaurant-tabs/restaurant-tabs.wxml','../../pages/base-template.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_2_1()
var oH=_n('view')
_rz(z,oH,'class',0,e,s,gg)
var cI=e_[x[0]].j
var oJ=_n('view')
_rz(z,oJ,'class',1,e,s,gg)
var lK=_mz(z,'view',['bindtap',2,'class',1,'data-index',2],[],e,s,gg)
var aL=_v()
_(lK,aL)
if(_oz(z,5,e,s,gg)){aL.wxVkey=1
}
aL.wxXCkey=1
_(oJ,lK)
var tM=_n('view')
_rz(z,tM,'class',6,e,s,gg)
var eN=_mz(z,'tab-comment',['bind:postCommentsNumber',7,'buzType',1,'id',2,'loadComment',3,'spuId',4],[],e,s,gg)
_(tM,eN)
var bO=_mz(z,'tab-poi',['id',12,'isGatherPoi',1,'loadPoi',2],[],e,s,gg)
_(tM,bO)
_(oJ,tM)
_(oH,oJ)
_ic(x[1],e_,x[0],e,s,oH,gg);
cI.pop()
_(r,oH)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-restaurant/restaurant-tabs/restaurant-tabs.wxml'] = [$gwx14_XC_2, './sub-restaurant/restaurant-tabs/restaurant-tabs.wxml'];else __wxAppCode__['sub-restaurant/restaurant-tabs/restaurant-tabs.wxml'] = $gwx14_XC_2( './sub-restaurant/restaurant-tabs/restaurant-tabs.wxml' );
	;__wxRoute = "sub-restaurant/restaurant-tabs/restaurant-tabs";__wxRouteBegin = true;__wxAppCurrentFile__="sub-restaurant/restaurant-tabs/restaurant-tabs.js";define("sub-restaurant/restaurant-tabs/restaurant-tabs.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../adapter/index.js"),t=require("../../pages/base.js"),i=require("../../utils/mix.js"),n=require("../../constants.js"),o=require("../../api/analytics.js"),a=require("../../utils/get-poi-id.js"),s={data:{activePanel:0,loadComment:!1,loadPoi:!1,commentsNum:0,isGatherPoi:!1},onLoad:function(t){var i=t.poi_id,n=void 0===i?"":i,o=t.poi_id_str,a=void 0===o?"":o,s=t.name,r=void 0===s?"美团闪购":s,d=t.panelIndex,l=t.buz_type,h=t.spu_id,f=void 0===h?-999:h;this.buz_type=Number(l);var u=e.getStore().getState().poi,m=u.id,_=u.data,v=u.poi_id_str;this.pageName="restaurant-tabs",this._reloadPoiInfo=null,this.poiID=n||m,this.poiIDStr=a||v||"",this.name=r||_&&_.poi_info&&_.poi_info.name,this.panelIndex=Number(d||0),0!==this.panelIndex&&1!==this.panelIndex&&(this.panelIndex=0),this.onClickPanelHeader(),this.bindEvent(),this.setNavigationBarTitle({title:decodeURIComponent(this.name)}),this.setData({buz_type:l,spu_id:f,isGatherPoi:9!==l&&_&&_.poi_info&&1===_.poi_info.poi_domain_type}),wx.hideShareMenu()},onShow:function(){var e=getApp();o.manual_pv({c_id:"c_waimai_sg_3m05420i"});var t=e.afterLoginAction;(this._reloadPoiInfo||this._reloadCommentInfo)&&(t!==n.ANTI_SPIDER_FORCE_LOGIN&&t!==n.ANTI_SPIDER_PRELOGIN||(e.afterLoginAction="","function"==typeof this._reloadPoiInfo&&this._reloadPoiInfo(),"function"==typeof this._reloadCommentInfo&&this._reloadCommentInfo(),this._reloadPoiInfo=""))},onUnload:function(){this.unbindEvent()},bindEvent:function(){e.eventBus.on("loading",this.loading.bind(this)),e.eventBus.on("confirm",this.confirm.bind(this)),e.eventBus.on("alert",this.alert.bind(this)),e.eventBus.on("showPhoneCall",this.showPhoneCall.bind(this)),e.eventBus.on("reloadPoiInfo",this.reloadPoiInfo.bind(this)),e.eventBus.on("reloadCommentInfo",this.reloadCommentInfo.bind(this))},unbindEvent:function(){e.eventBus.off("loading"),e.eventBus.off("alert"),e.eventBus.off("confirm"),e.eventBus.off("showPhoneCall"),e.eventBus.off("reloadPoiInfo",this.reloadPoiInfo),e.eventBus.off("reloadCommentInfo",this.reloadCommentInfo)},reloadPoiInfo:function(e){this._reloadPoiInfo=e},reloadCommentInfo:function(e){this._reloadCommentInfo=e},setactivePanel:function(e){this.setData({activePanel:e})},onClickPanelHeader:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=e.currentTarget,i=e.currentTarget,n=void 0===i?{}:i,s=n.dataset,r=void 0===s?{}:s,d=r.index;t||(d=this.panelIndex);var l=parseInt(d,10)||0,h="";this.setData({activePanel:l}),0===l?(h="b_rc2gsd4m",this.setData({loadComment:!this.data.loadComment})):1===l&&(h="b_nmrwkyaa",this.setData({loadPoi:!this.data.loadPoi})),t&&o.event({event_type:"click",val_bid:h,val_lab:{poi_id:a(this.poiID,this.poiIDStr)}})},postCommentsNumber:function(e){var t=e.detail.commentsNum;!isNaN(t)&&t>0&&this.setData({commentsNum:t})},_goBack:function(){var t=!1;try{var i=getCurrentPages();if(i.length>1)for(var n=i.length-2;n>-1;--n){var o=i[i.length-1];if(t="index"===o.pageName||-1!==o.__route__.indexOf("pages/index"))break}}catch(e){}t?wx.navigateBack():e.wxAPI.switchTab({url:"/pages/index/index"})}};e.InitPage(i(t(s)),null);
},{isPage:true,isComponent:true,currentFile:'sub-restaurant/restaurant-tabs/restaurant-tabs.js'});require("sub-restaurant/restaurant-tabs/restaurant-tabs.js");