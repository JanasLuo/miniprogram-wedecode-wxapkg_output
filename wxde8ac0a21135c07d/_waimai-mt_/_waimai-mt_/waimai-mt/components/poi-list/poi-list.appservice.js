$gwx65_XC_27=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx65_XC_27 || [];
function gz$gwx65_XC_27_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx65_XC_27_1)return __WXML_GLOBAL__.ops_cached.$gwx65_XC_27_1
__WXML_GLOBAL__.ops_cached.$gwx65_XC_27_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'poilist']])
Z([3,'index'])
Z([3,'onClickPoilistItem'])
Z([3,'poi-nav'])
Z([[6],[[7],[3,'item']],[3,'poi_id_str']])
Z([[7],[3,'index']])
Z([[7],[3,'item']])
Z([[7],[3,'poiTemplateStyle']])
Z([a,[[6],[[7],[3,'item']],[3,'url']],[3,'\x26cat_id\x3d'],[[2,'||'],[[7],[3,'catId']],[1,0]]])
Z([[2,'&&'],[[7],[3,'usePouch']],[[2,'!'],[[2,'!'],[[7],[3,'pouchPluginConfig']]]]])
Z([[2,'+'],[[7],[3,'index']],[1,1]])
Z([3,'onReceivePouchEvent'])
Z([[2,'?:'],[[2,'&&'],[[2,'==='],[[7],[3,'clickExtra']],[1,'b_C4g8m']],[[2,'==='],[[6],[[6],[[7],[3,'item']],[3,'products']],[3,'length']],[1,0]]],[1,'b_ZesFe'],[[7],[3,'clickExtra']]])
Z(z[6])
Z(z[6])
Z(z[7])
Z([3,'wm_wxapp_channel_page_poi_list'])
Z([[7],[3,'appVersion']])
Z([[7],[3,'adExtra']])
Z([1,true])
Z([[2,'?:'],[[2,'&&'],[[2,'==='],[[7],[3,'impressionExtra']],[1,'b_ETlLH']],[[2,'==='],[[6],[[6],[[7],[3,'item']],[3,'products']],[3,'length']],[1,0]]],[1,'b_GcYmX'],[[7],[3,'impressionExtra']]])
Z([[7],[3,'pouchPluginConfig']])
Z(z[5])
Z(z[18])
Z([3,'onProductScroll'])
Z([3,'onClickPoiDishItem'])
Z([3,'reportDishView'])
Z([3,'reportProductView'])
Z([[7],[3,'businessType']])
Z([[7],[3,'newCartKeys']])
Z([[2,'?:'],[[2,'==='],[[7],[3,'env']],[1,'qa']],[1,'beta'],[1,'product']])
Z(z[5])
Z([[2,'?:'],[[7],[3,'isDishTemplate']],[1,1],[1,0]])
Z(z[6])
Z(z[7])
Z([[7],[3,'sortType']])
Z([3,'reportPoiView'])
Z(z[6])
Z(z[7])
Z([[2,'?:'],[[2,'==='],[[7],[3,'businessType']],[1,2]],[1,'search-poi-list'],[1,'poi-list']])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'ad_type']],[[2,'!='],[[6],[[7],[3,'item']],[3,'ad_type']],[1,0]]])
Z([[2,'?:'],[[2,'==='],[[6],[[7],[3,'item']],[3,'ad_type']],[1,17]],[1,15],[1,1]])
Z(z[10])
Z([a,[3,'event_id\x3d'],z[12]])
Z(z[30])
Z(z[18])
Z([[6],[[7],[3,'item']],[3,'_chargeInfoWithFeExtra']])
Z([a,z[43][1],z[20]])
Z(z[19])
Z([3,'meituan_waimai'])
Z(z[18])
Z(z[24])
Z(z[25])
Z(z[26])
Z(z[27])
Z(z[28])
Z(z[29])
Z(z[30])
Z(z[5])
Z(z[32])
Z(z[6])
Z(z[7])
Z(z[35])
Z(z[24])
Z(z[25])
Z(z[26])
Z(z[27])
Z(z[28])
Z(z[29])
Z(z[5])
Z(z[32])
Z(z[6])
Z(z[7])
Z(z[35])
})(__WXML_GLOBAL__.ops_cached.$gwx65_XC_27_1);return __WXML_GLOBAL__.ops_cached.$gwx65_XC_27_1
}
__WXML_GLOBAL__.ops_set.$gwx65_XC_27=z;
__WXML_GLOBAL__.ops_init.$gwx65_XC_27=true;
var x=['./waimai-mt/components/poi-list/poi-list.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx65_XC_27_1()
var oJP=_v()
_(r,oJP)
var fKP=function(hMP,cLP,oNP,gg){
var oPP=_mz(z,'wm-navigator',['bind:navtap',2,'class',1,'data-id',2,'data-index',3,'data-poi',4,'data-poi-template-style',5,'url',6],[],hMP,cLP,gg)
var lQP=_v()
_(oPP,lQP)
if(_oz(z,9,hMP,cLP,gg)){lQP.wxVkey=1
var aRP=_mz(z,'pouch-container',['adidx',10,'bind:onReceivePouchEvent',1,'clickExtra',2,'data',3,'data-poi',4,'data-poi-template-style',5,'dynBundleId',6,'dynBundleVer',7,'extra',8,'imperssionPageShowOnce',9,'impressionExtra',10,'pouchPluginConfig',11,'refreshId',12],[],hMP,cLP,gg)
var tSP=_mz(z,'poi-item',['adExtra',23,'bind:onProductScroll',1,'bind:poiDishItemClick',2,'bind:reportDishView',3,'bind:reportProductView',4,'businessType',5,'cartKeys',6,'env',7,'index',8,'isDishTemplate',9,'item',10,'poiTemplateStyle',11,'sortType',12],[],hMP,cLP,gg)
_(aRP,tSP)
_(lQP,aRP)
}
else{lQP.wxVkey=2
var eTP=_mz(z,'midas-simple',['bind:impressionend',36,'data-poi',1,'data-poi-template-style',2,'groupName',3],[],hMP,cLP,gg)
var bUP=_v()
_(eTP,bUP)
if(_oz(z,40,hMP,cLP,gg)){bUP.wxVkey=1
var oVP=_mz(z,'midas',['adMonitorType',41,'adidx',1,'clickExtra',2,'env',3,'extra',4,'feedback',5,'impressionExtra',6,'sendAdMonitor',7,'serverType',8],[],hMP,cLP,gg)
var xWP=_mz(z,'poi-item',['adExtra',50,'bind:onProductScroll',1,'bind:poiDishItemClick',2,'bind:reportDishView',3,'bind:reportProductView',4,'businessType',5,'cartKeys',6,'env',7,'index',8,'isDishTemplate',9,'item',10,'poiTemplateStyle',11,'sortType',12],[],hMP,cLP,gg)
_(oVP,xWP)
_(bUP,oVP)
}
else{bUP.wxVkey=2
var oXP=_mz(z,'poi-item',['bind:onProductScroll',63,'bind:poiDishItemClick',1,'bind:reportDishView',2,'bind:reportProductView',3,'businessType',4,'cartKeys',5,'index',6,'isDishTemplate',7,'item',8,'poiTemplateStyle',9,'sortType',10],[],hMP,cLP,gg)
_(bUP,oXP)
}
bUP.wxXCkey=1
bUP.wxXCkey=3
bUP.wxXCkey=3
_(lQP,eTP)
}
lQP.wxXCkey=1
lQP.wxXCkey=3
lQP.wxXCkey=3
_(oNP,oPP)
return oNP
}
oJP.wxXCkey=4
_2z(z,0,fKP,e,s,gg,oJP,'item','index','index')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx65_XC_27";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx65_XC_27();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-mt/components/poi-list/poi-list.wxml'] = [$gwx65_XC_27, './waimai-mt/components/poi-list/poi-list.wxml'];else __wxAppCode__['waimai-mt/components/poi-list/poi-list.wxml'] = $gwx65_XC_27( './waimai-mt/components/poi-list/poi-list.wxml' );
	;__wxRoute = "waimai-mt/components/poi-list/poi-list";__wxRouteBegin = true;__wxAppCurrentFile__="waimai-mt/components/poi-list/poi-list.js";define("waimai-mt/components/poi-list/poi-list.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../mt-app-adaptor.js"),e=t.Component,i=(t.wx,t.getApp),r=require("../../utils/router.js"),n=require("../../constants.js");e({properties:{sortType:{type:Number},poilist:{type:Array},poiTemplateStyle:{type:Number,value:0,observer:function(t){this.setMidasData(t)}},cartKeys:{type:Object,value:null,observer:function(t){this.setData({newCartKeys:t})}},lch:{type:Number},env:{type:String},uuid:{type:String},referer:{type:String},catId:{type:String},isDishTemplate:{type:Boolean},businessType:{type:Number},pouchPluginConfig:{type:Object},usePouch:{type:Boolean}},data:{newCartKeys:[],impressionExtra:"",clickExtra:"",appVersion:n.VERSION},ready:function(){this.setMidasData(this.data.poiTemplateStyle)},methods:{onProductScroll:function(t){this.triggerEvent("onProductScroll",t)},reportProductView:function(t){var e=t.detail;this.triggerEvent("reportProductView",e)},onClickPoiProduct:function(t){this.triggerEvent("onClickPoiProduct",t)},setMidasData:function(t){var e=this.data,r=e.uuid,o=e.lch,a=i().store.getState().wx.model,s=["wm_ctype="+n.NAME];r&&s.push("wm_did="+r),s.push("lch="+(o||"wx")),s.push("wm_dtype="+a),this.setData({impressionExtra:this.getImpressionExtra(t),clickExtra:this.getClickExtra(t),adExtra:s.join("&")})},getClickExtra:function(t){var e=this.data.referer,i="";return"index"===e?i="b_habt1":"channel-page"===e&&(i="b_ZesFe",1===t&&(i="b_C4g8m")),i},getImpressionExtra:function(t){var e=this.data.referer,i="";return"index"===e?i="b_6I0WA":"channel-page"===e&&(i="b_GcYmX",1===t&&(i="b_ETlLH")),i},reportPoiView:function(t){this.triggerEvent("reportPoiView",t)},onClickPoilistItem:function(t){r.resNavLog.start(),this.triggerEvent("poiListItemClick",t)},reportDishView:function(t){this.triggerEvent("reportDishView",t.detail)},onClickPoiDishItem:function(t){this.triggerEvent("poiDishItemClick",t.detail)},onReceivePouchEvent:function(t){t.detail&&t.detail.eventName&&"handleView"===t.detail.eventName&&this.triggerEvent("reportPoiView",t)}}});
},{isPage:false,isComponent:true,currentFile:'waimai-mt/components/poi-list/poi-list.js'});require("waimai-mt/components/poi-list/poi-list.js");