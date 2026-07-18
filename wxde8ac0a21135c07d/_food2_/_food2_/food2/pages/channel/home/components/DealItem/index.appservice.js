$gwx54_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx54_XC_12 || [];
function gz$gwx54_XC_12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx54_XC_12_1)return __WXML_GLOBAL__.ops_cached.$gwx54_XC_12_1
__WXML_GLOBAL__.ops_cached.$gwx54_XC_12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$ready']])
Z([a,[[7],[3,'__tagId']],[3,'-112']])
Z([[7],[3,'_d0']])
Z([1,false])
Z([3,'_e0'])
Z(z[4])
Z([3,'_e1'])
})(__WXML_GLOBAL__.ops_cached.$gwx54_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx54_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx54_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx54_XC_12=true;
var x=['./food2/pages/channel/home/components/DealItem/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx54_XC_12_1()
var tCD=_v()
_(r,tCD)
if(_oz(z,0,e,s,gg)){tCD.wxVkey=1
var eDD=_mz(z,'c-5396a4',['__tagId',1,'data',1,'inPoiList',2,'onDealClick',3,'onDealImgClick',4,'onPoiClick',5],[],e,s,gg)
_(tCD,eDD)
}
tCD.wxXCkey=1
tCD.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx54_XC_12";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx54_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['food2/pages/channel/home/components/DealItem/index.wxml'] = [$gwx54_XC_12, './food2/pages/channel/home/components/DealItem/index.wxml'];else __wxAppCode__['food2/pages/channel/home/components/DealItem/index.wxml'] = $gwx54_XC_12( './food2/pages/channel/home/components/DealItem/index.wxml' );
	;__wxRoute = "food2/pages/channel/home/components/DealItem/index";__wxRouteBegin = true;__wxAppCurrentFile__="food2/pages/channel/home/components/DealItem/index.js";define("food2/pages/channel/home/components/DealItem/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../../@babel/runtime/helpers/objectSpread2"),i=require("../../../../../../@babel/runtime/helpers/slicedToArray"),l=require("../../../../npm/_babel/runtime_7.18.3/helpers/interopRequireDefault.js"),r=require("../../../../npm/@max/jsx2mp-runtime_1.0.11"),a=require("../../utils/render"),t=require("../../store/hooks"),n=require("../../utils/openUrl"),o=require("../../constant/index"),u=require("../../../../npm/_meishi/channel-utils_1.0.15/lib/wechat-miniprogram/index.js"),d=require("../../utils/lx"),s=require("../../utils/report"),v=require("../../pages/Home/contextHook"),c=l(require("../../utils/mix/adsrequest/index.weapp")),m=require("../../utils/ad");function p(l){var a=(null==l?void 0:l.item)||{},p=a.data,_=a.data_idx,g=(0,t.usePoiState)({key:"dealClickNum"}),f=i(g,2),h=f[0],T=f[1],I=p||{},b=I.dealTitle,C=I.price,D=I.value,P=I.dealFrontImg,q=I.smartTagWithColor,x=I.poiInfo,k=I.dealCardPromotionTag,U=I.batchDealNumber,A=I.dealId,N=I.mustdis,O=I.dealJumpUrl,R=I.reportMessage,S=I.secKillDeal,M=null==q?void 0:q.filter((function(e){var i;return!!(null===(i=null==e?void 0:e.text)||void 0===i?void 0:i.content)||!!(null==e?void 0:e.icon)})),j=(0,r.useMemo)((function(){var e,i,l,r,a,t;return{poiOfDealInfo:{distance:null!==(e=null==x?void 0:x.distance)&&void 0!==e?e:"",name:null!==(i=null==x?void 0:x.poiName)&&void 0!==i?i:"",relationTag:null!==(l=null==x?void 0:x.relationTag)&&void 0!==l?l:{},chainTag:null!==(r=null==x?void 0:x.chainTag)&&void 0!==r?r:{},iUrl:null!==(a=null==x?void 0:x.iUrl)&&void 0!==a?a:"",poiId:null!==(t=null==x?void 0:x.poiId)&&void 0!==t?t:""},dealCardPromotionTag:k,title:b,dealId:A,retailPrice:null!=D?D:C,finalPrice:C,batchDealNumber:U,headImage:P,smartTags:M,reportMessage:R,mustdis:N,secKillDeal:S}}),[U,k,P,A,b,null==x?void 0:x.chainTag,null==x?void 0:x.distance,null==x?void 0:x.iUrl,null==x?void 0:x.poiName,null==x?void 0:x.relationTag,C,M,D,null==x?void 0:x.poiId,N,R,S]),B=j.poiOfDealInfo.poiId,E=(0,t.useOperateStateCB)(),y=(0,t.useFilterStateCB)(),F=(0,t.usePoiStateCB)(),G=E("baseParams"),w=E("activeTab"),H=y("currentFilter"),L=y("selectedFilterTag")[null==w?void 0:w.index],K=H[null==w?void 0:w.index],V=F("blockinfo"),J=(0,v.useHomeProp)(),W=(0,r.useCallback)((function(){var i,l=j.smartTags,r=p.absolute_index,a=(0,s.getPoiReportData)(p,K,L,w,G,V,J),t=null===(i=null==l?void 0:l.filter((function(e){return!!(null==e?void 0:e.icon)})))||void 0===i?void 0:i.map((function(e){return null==e?void 0:e.icon}));return e(e({},a),{},{click_card_position:2,absolute_index:r,feed_card_type:"poiDealCard",picture_urls_list:t})}),[w,V,G,p,K,J,L,j]),z=function(){var e=(0,u.getPoiPageUrl2)(B);(0,n.homeOpenUrl)(e,o.NAVIGATE_TARGETS.poi),(0,d.mcReport)(d.BID_POI_MC,W())};if(!p||0===Object.keys(p).length)return null;var Q=function(){return function(e){if(e){var i=(0,u.getDealPage)(A,B);(0,n.homeOpenUrl)(i,o.NAVIGATE_TARGETS.deal).then((function(){T.setDealClickNum(h+1)}));var r=null==R?void 0:R.adsClickUrl;if(r){var a=(0,m.getNewAdUrl)(r,_);(0,c.default)(a)}var t=(0,s.getDealListReportParam)(null==l?void 0:l.item,K,L,w);(0,d.mcReport)(d.BID_DEAL_MC,t)}}(O)};this._updateChildProps("112",{data:j,onDealClick:Q,onDealImgClick:Q,onPoiClick:z,inPoiList:!1}),this._updateData({_d0:j}),this._updateMethods({_e0:Q,_e1:z})}var _;_=(0,a.render)(p,"DealItem",(function(e,i){var l,r,a,t;return(null===(r=null===(l=null==e?void 0:e.item)||void 0===l?void 0:l.data)||void 0===r?void 0:r.dealId)===(null===(t=null===(a=null==i?void 0:i.item)||void 0===a?void 0:a.data)||void 0===t?void 0:t.dealId)})),Component((0,r.createComponent)(_,{events:["_e0","_e1"]}));
},{isPage:false,isComponent:true,currentFile:'food2/pages/channel/home/components/DealItem/index.js'});require("food2/pages/channel/home/components/DealItem/index.js");