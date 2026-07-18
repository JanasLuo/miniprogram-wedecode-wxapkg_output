$gwx54_XC_41=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx54_XC_41 || [];
function gz$gwx54_XC_41_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx54_XC_41_1)return __WXML_GLOBAL__.ops_cached.$gwx54_XC_41_1
__WXML_GLOBAL__.ops_cached.$gwx54_XC_41_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$ready']])
Z([a,[[7],[3,'__tagId']],[3,'-114']])
Z([[7],[3,'_d0']])
Z([[7],[3,'_d2']])
Z([1,true])
Z([3,'_e0'])
Z([3,'_e1'])
Z([3,'_e2'])
Z([[7],[3,'_d1']])
})(__WXML_GLOBAL__.ops_cached.$gwx54_XC_41_1);return __WXML_GLOBAL__.ops_cached.$gwx54_XC_41_1
}
__WXML_GLOBAL__.ops_set.$gwx54_XC_41=z;
__WXML_GLOBAL__.ops_init.$gwx54_XC_41=true;
var x=['./food2/pages/channel/home/components/PoiCard/PoiDealCard/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx54_XC_41_1()
var lMM=_v()
_(r,lMM)
if(_oz(z,0,e,s,gg)){lMM.wxVkey=1
var aNM=_mz(z,'c-875d57',['__tagId',1,'data',1,'filterTag',2,'inPoiList',3,'onDealClick',4,'onDealImgClick',5,'onPoiClick',6,'rootTag',7],[],e,s,gg)
_(lMM,aNM)
}
lMM.wxXCkey=1
lMM.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx54_XC_41";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx54_XC_41();	if (__vd_version_info__.delayedGwx) __wxAppCode__['food2/pages/channel/home/components/PoiCard/PoiDealCard/index.wxml'] = [$gwx54_XC_41, './food2/pages/channel/home/components/PoiCard/PoiDealCard/index.wxml'];else __wxAppCode__['food2/pages/channel/home/components/PoiCard/PoiDealCard/index.wxml'] = $gwx54_XC_41( './food2/pages/channel/home/components/PoiCard/PoiDealCard/index.wxml' );
	;__wxRoute = "food2/pages/channel/home/components/PoiCard/PoiDealCard/index";__wxRouteBegin = true;__wxAppCurrentFile__="food2/pages/channel/home/components/PoiCard/PoiDealCard/index.js";define("food2/pages/channel/home/components/PoiCard/PoiDealCard/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../../../@babel/runtime/helpers/objectSpread2"),i=require("../../../../../npm/@max/jsx2mp-runtime_1.0.11"),l=require("../../../utils/openUrl"),o=require("../../../constant/index"),n=require("../../../store/hooks"),a=require("../../../utils/lx"),t=require("../../../utils/report"),r=require("../../../pages/Home/contextHook"),d=require("../../../../../npm/_meishi/channel-utils_1.0.15/lib/wechat-miniprogram/index.js");function u(u){var s,v=u.data,c=u.rootTag,m=u.filterTag,p=v.data,g=v.type,T=(0,n.useOperateStateCB)(),_=(0,n.useFilterStateCB)(),f=(0,n.usePoiStateCB)(),h=T("baseParams"),I=T("activeTab"),C=_("currentFilter"),P=_("selectedFilterTag")[null==I?void 0:I.index],b=C[null==I?void 0:I.index],D=f("blockinfo"),x=(0,r.useHomeProp)(),q=(null==p?void 0:p.dealId)||"",B=(null===(s=null==p?void 0:p.poiOfDealInfo)||void 0===s?void 0:s.poiId)||"",k=(0,i.useRef)(0),y=(0,i.useCallback)((function(){var i,l,o=k.current,n=v.absolute_index,a=p.smartTags,r=(0,t.getPoiReportData)(v,b,P,I,h,D,x),d="";d="poiDealCard"===g&&2===(null===(i=null==v?void 0:v.data)||void 0===i?void 0:i.styleType)?"poiGoodDealCard":g;var u=null===(l=null==a?void 0:a.filter((function(e){return!!(null==e?void 0:e.icon)})))||void 0===l?void 0:l.map((function(e){return null==e?void 0:e.icon}));return e(e({},r),{},{click_card_position:o,absolute_index:n,feed_card_type:d,picture_urls_list:u})}),[I,D,h,v,p,g,b,x,P]),O=function(){var e=(0,d.getDealPage)(q,B,{nibBizConsistency:null==p?void 0:p.nibBizConsistency});(0,l.homeOpenUrl)(e,o.NAVIGATE_TARGETS.poiDealList),(0,a.mcReport)(a.BID_POI_MC,y())},M=function(){var e;k.current=2,e=(0,d.getPoiPageUrl2)(B,{nibBizConsistency:null==p?void 0:p.nibBizConsistency}),(0,l.homeOpenUrl)(e,o.NAVIGATE_TARGETS.poi),(0,a.mcReport)(a.BID_POI_MC,y())},U=function(){k.current=5,O()},A=function(){k.current=3,O()},R=null==p?void 0:p.poiOfDealInfo,S=(0,i.useMemo)((function(){var e,i,l,o,n,a,t;return{poiOfDealInfo:{distance:null!==(e=null==R?void 0:R.distance)&&void 0!==e?e:"",name:null!==(i=null==R?void 0:R.name)&&void 0!==i?i:"",relationTag:null!==(l=null==R?void 0:R.relationTag)&&void 0!==l?l:{},chainTag:null!==(o=null==R?void 0:R.chainTag)&&void 0!==o?o:{},iUrl:null!==(n=null==R?void 0:R.iUrl)&&void 0!==n?n:"",poiId:null!==(a=null==R?void 0:R.poiId)&&void 0!==a?a:""},dealCardPromotionTag:null==p?void 0:p.dealCardPromotionTag,title:null==p?void 0:p.title,dealId:q,retailPrice:null==p?void 0:p.retailPrice,finalPrice:null==p?void 0:p.finalPrice,batchDealNumber:null==p?void 0:p.batchDealNumber,headImage:null===(t=null==p?void 0:p.headImages)||void 0===t?void 0:t[0],smartTags:null==p?void 0:p.smartTags,reportMessage:null==p?void 0:p.reportMessage,mustdis:null==p?void 0:p.mustdis,headImageTag:null==p?void 0:p.headImageTag,secKillDeal:null==p?void 0:p.secKillDeal}}),[q,null==p?void 0:p.secKillDeal,null==p?void 0:p.batchDealNumber,null==p?void 0:p.dealCardPromotionTag,null==p?void 0:p.finalPrice,null==p?void 0:p.headImageTag,null==p?void 0:p.headImages,null==p?void 0:p.mustdis,null==p?void 0:p.reportMessage,null==p?void 0:p.retailPrice,null==p?void 0:p.smartTags,null==p?void 0:p.title,null==R?void 0:R.chainTag,null==R?void 0:R.distance,null==R?void 0:R.iUrl,null==R?void 0:R.name,null==R?void 0:R.poiId,null==R?void 0:R.relationTag]);this._updateChildProps("114",{onDealClick:U,onDealImgClick:A,onPoiClick:M,data:S,inPoiList:!0,rootTag:c,filterTag:m}),this._updateData({_d0:S,_d1:c,_d2:m}),this._updateMethods({_e0:U,_e1:A,_e2:M})}var s;s=(0,i.memo)(u),Component((0,i.createComponent)(s,{events:["_e0","_e1","_e2"]}));
},{isPage:false,isComponent:true,currentFile:'food2/pages/channel/home/components/PoiCard/PoiDealCard/index.js'});require("food2/pages/channel/home/components/PoiCard/PoiDealCard/index.js");