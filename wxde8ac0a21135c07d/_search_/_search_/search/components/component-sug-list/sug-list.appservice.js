$gwx80_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx80_XC_11 || [];
function gz$gwx80_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx80_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx80_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx80_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'sugWordList'])
Z([3,'sug-result-list-wrapper'])
Z([3,'true'])
Z([a,[3,'max-height: '],[[2,'+'],[[7],[3,'scrollViewHeight']],[1,'rpx']],[3,';']])
Z([[7],[3,'sugWordList']])
Z([3,'index'])
Z([a,[3,'tag'],[[7],[3,'index']]])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'item']],[3,'sug_template']],[1,'aladdin']],[[2,'==='],[[6],[[7],[3,'item']],[3,'_type']],[1,'aladdinHotel']]])
Z([3,'onDynamicItemTap'])
Z(z[6][2])
Z([[7],[3,'inputValue']])
Z([[7],[3,'item']])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'sug_template']],[1,'channel_ticket_transportation']])
Z([3,'suggest-item'])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'_type']],[1,'channel_ticket_air']])
Z(z[8])
Z(z[6][2])
Z(z[10])
Z(z[11])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'_type']],[1,'channel_ticket_bus']])
Z(z[8])
Z(z[6][2])
Z(z[10])
Z(z[11])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'_type']],[1,'channel_ticket_train']])
Z(z[8])
Z(z[6][2])
Z(z[10])
Z(z[11])
Z([3,'onSugItemTap'])
Z(z[13])
Z(z[6][2])
Z(z[11])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'_type']],[1,'direct']])
Z([3,'top-row'])
Z([3,'top-row-left'])
Z([3,'sug-search-icon'])
Z([3,'30'])
Z([[6],[[7],[3,'item']],[3,'iconUrl']])
Z(z[37])
Z([1,34])
Z([3,'byte'])
Z([[6],[[7],[3,'item']],[3,'sug_keyword']])
Z([[6],[[7],[3,'item']],[3,'sug_display']])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'_type']],[1,'poi']])
Z(z[35])
Z(z[36])
Z(z[37])
Z(z[38])
Z(z[37])
Z(z[40])
Z(z[41])
Z(z[42])
Z([3,'bottom-row'])
Z([1,40])
Z(z[41])
Z([[6],[[7],[3,'item']],[3,'subTitle']])
Z(z[43])
Z([3,'top-row-left fill'])
Z(z[36])
Z(z[37])
Z(z[38])
Z(z[37])
Z(z[40])
Z(z[41])
Z(z[42])
})(__WXML_GLOBAL__.ops_cached.$gwx80_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx80_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx80_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx80_XC_11=true;
var x=['./search/components/component-sug-list/sug-list.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx80_XC_11_1()
var lCI=_v()
_(r,lCI)
if(_oz(z,0,e,s,gg)){lCI.wxVkey=1
var aDI=_mz(z,'scroll-view',['class',1,'scrollY',1,'style',2],[],e,s,gg)
var tEI=_v()
_(aDI,tEI)
var eFI=function(oHI,bGI,xII,gg){
var fKI=_n('view')
_rz(z,fKI,'id',6,oHI,bGI,gg)
var cLI=_v()
_(fKI,cLI)
if(_oz(z,7,oHI,bGI,gg)){cLI.wxVkey=1
var hMI=_mz(z,'hotel',['bind:onDynamicItemTap',8,'index',1,'inputValue',2,'item',3],[],oHI,bGI,gg)
_(cLI,hMI)
}
else if(_oz(z,12,oHI,bGI,gg)){cLI.wxVkey=2
var oNI=_n('view')
_rz(z,oNI,'class',13,oHI,bGI,gg)
var cOI=_v()
_(oNI,cOI)
if(_oz(z,14,oHI,bGI,gg)){cOI.wxVkey=1
var oPI=_mz(z,'plan',['bind:onDynamicItemTap',15,'index',1,'inputValue',2,'item',3],[],oHI,bGI,gg)
_(cOI,oPI)
}
else if(_oz(z,19,oHI,bGI,gg)){cOI.wxVkey=2
var lQI=_mz(z,'bus',['bind:onDynamicItemTap',20,'index',1,'inputValue',2,'item',3],[],oHI,bGI,gg)
_(cOI,lQI)
}
else if(_oz(z,24,oHI,bGI,gg)){cOI.wxVkey=3
var aRI=_mz(z,'train',['bind:onDynamicItemTap',25,'index',1,'inputValue',2,'item',3],[],oHI,bGI,gg)
_(cOI,aRI)
}
cOI.wxXCkey=1
cOI.wxXCkey=3
cOI.wxXCkey=3
cOI.wxXCkey=3
_(cLI,oNI)
}
else{cLI.wxVkey=3
var tSI=_mz(z,'view',['bindtap',29,'class',1,'data-index',2,'data-item',3],[],oHI,bGI,gg)
var eTI=_v()
_(tSI,eTI)
if(_oz(z,33,oHI,bGI,gg)){eTI.wxVkey=1
var bUI=_n('view')
_rz(z,bUI,'class',34,oHI,bGI,gg)
var oVI=_n('view')
_rz(z,oVI,'class',35,oHI,bGI,gg)
var xWI=_mz(z,'component-img',['class',36,'height',1,'src',2,'width',3],[],oHI,bGI,gg)
_(oVI,xWI)
var oXI=_mz(z,'styled-text',['maxLength',40,'mode',1,'text',2],[],oHI,bGI,gg)
_(oVI,oXI)
_(bUI,oVI)
var fYI=_n('styled-text')
_rz(z,fYI,'text',43,oHI,bGI,gg)
_(bUI,fYI)
_(eTI,bUI)
}
else if(_oz(z,44,oHI,bGI,gg)){eTI.wxVkey=2
var cZI=_n('view')
_rz(z,cZI,'class',45,oHI,bGI,gg)
var h1I=_mz(z,'component-img',['class',46,'height',1,'src',2,'width',3],[],oHI,bGI,gg)
_(cZI,h1I)
var o2I=_mz(z,'styled-text',['maxLength',50,'mode',1,'text',2],[],oHI,bGI,gg)
_(cZI,o2I)
_(eTI,cZI)
var c3I=_n('view')
_rz(z,c3I,'class',53,oHI,bGI,gg)
var o4I=_mz(z,'styled-text',['maxLength',54,'mode',1,'text',2],[],oHI,bGI,gg)
_(c3I,o4I)
var l5I=_n('styled-text')
_rz(z,l5I,'text',57,oHI,bGI,gg)
_(c3I,l5I)
_(eTI,c3I)
}
else{eTI.wxVkey=3
var a6I=_n('view')
_rz(z,a6I,'class',58,oHI,bGI,gg)
var t7I=_mz(z,'component-img',['class',59,'height',1,'src',2,'width',3],[],oHI,bGI,gg)
_(a6I,t7I)
var e8I=_mz(z,'styled-text',['maxLength',63,'mode',1,'text',2],[],oHI,bGI,gg)
_(a6I,e8I)
_(eTI,a6I)
}
eTI.wxXCkey=1
eTI.wxXCkey=3
eTI.wxXCkey=3
eTI.wxXCkey=3
_(cLI,tSI)
}
cLI.wxXCkey=1
cLI.wxXCkey=3
cLI.wxXCkey=3
cLI.wxXCkey=3
_(xII,fKI)
return xII
}
tEI.wxXCkey=4
_2z(z,4,eFI,e,s,gg,tEI,'item','index','index')
_(lCI,aDI)
}
lCI.wxXCkey=1
lCI.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx80_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx80_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['search/components/component-sug-list/sug-list.wxml'] = [$gwx80_XC_11, './search/components/component-sug-list/sug-list.wxml'];else __wxAppCode__['search/components/component-sug-list/sug-list.wxml'] = $gwx80_XC_11( './search/components/component-sug-list/sug-list.wxml' );
	;__wxRoute = "search/components/component-sug-list/sug-list";__wxRouteBegin = true;__wxAppCurrentFile__="search/components/component-sug-list/sug-list.js";define("search/components/component-sug-list/sug-list.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/defineProperty");require("../../../@babel/runtime/helpers/Arrayincludes");var t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../../@babel/runtime/helpers/objectSpread2"),i=require("../../../@babel/runtime/helpers/slicedToArray"),r=require("../../../@babel/runtime/helpers/asyncToGenerator"),n=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("search",{privacyMode:!1}),s=function(e){return e&&e.__esModule?e:{default:e}};Object.defineProperty(exports,"__esModule",{value:!0});var o=s(require("../../../npm/@analytics/wechat-sdk/lib/index.js")),u=require("../../utils/index"),c=require("../../utils/preload.js"),d=require("../../../npm/@wmfe/metrics-wxapp/dist/cjs/index.js"),l=require("../../utils/constant"),p=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js"),h=s(require("../../utils/wx")),g=require("../../utils/login"),f=l.BURIED_POINT_KEY.beforeSearch.cid,m=getApp();(0,d.component)({properties:{placeholder:{type:String},inputValue:{type:String,observer:function(e,t){this.requestSuggest(t)}},options:{type:Object},source:{type:Number},routeType:{type:String,value:"navigateTo"}},data:{sugWordList:[],scrollViewHeight:1200},lifetimes:{created:function(){this.sugItemReportQueue=[],this.pageShowTs=0,this.jumpTs=0},attached:function(){this.setData({scrollViewHeight:this.calculateScrollHeight()||1200})},detached:function(){var e=Date.now();e-this.pageShowTs>500&&e-this.jumpTs>500&&this.reportSugListMV(),this.observers&&this.observers.forEach((function(e){e&&e.disconnect()})),this.canBeViewedObserver&&this.canBeViewedObserver.disconnect()}},pageLifetimes:{show:function(){this.pageShowTs=Date.now()}},methods:{calculateScrollHeight:function(){var e=m.globalData.sysInfo,t=e.screenHeight,a=e.screenWidth,i=m.getMenuRect(m.globalData.sysInfo||n.getSystemInfoSync()).top;return Math.floor(750/a*(t-i)-61)},getWifiInfo:function(){return new Promise((function(e){n.startWifi({success:function(){n.getConnectedWifi({success:function(t){e(t)},fail:function(t){console.log("getwifiinfo-getConnectedWifi fail",t),e({SSID:"",BSSID:"",frequency:"",signalStrength:""})}})},fail:function(t){console.log("getwifiinfo-startWifi fail",t),e({SSID:"",BSSID:"",frequency:"",signalStrength:""})}})}))},requestSuggest:function(e){var n=this;Promise.all([(0,u.getCitiesInfo)(),(0,g.getAuthInfo)(),m.getSysInfo(),this.getWifiInfo()]).then(function(){var s=r(t().mark((function r(s){var o,u,c,d,h,g,f,m,_;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:o=i(s,4),u=o[0],c=o[1],d=o[2],h=o[3],g=u.localCityInfo,f=void 0===g?{}:g,m=u.offsiteCityInfo,_=void 0===m?{}:m,(0,p.request)("https://apimobile.meituan.com/group/v1/deal/search/suggest/".concat(_.id||1),a(a({},l.requestOptions),{},{data:Object.assign({uuid:c.uuid||"",userId:c.userId||-1,token:c.token||"",openId:c.openId||"",input:n.data.inputValue,version_name:"11.14.200",cateId:n.data.options.cateId,locateCityId:_.id||1,client:d.os||"iPad"===d.model?"ipad":"android",position:"".concat(f.lat||-1,",").concat(f.lng||-1),entrance:"1","wifi-name":h&&h.SSID||"","wifi-strength":h&&h.signalStrength||"","wifi-cur":h&&h.frequency||"","wifi-mac":h&&h.BSSID||"",utm_content:c.uuid||"",utm_term:"0",utm_medium:d.os||"iPad"===d.model?"ipad":"android",appType:"wx_xiaochengxu",source:"1",language:(d.language,"zh-Hans")},c.privacyStatus)})).then((function(t){if(t&&t.data&&t.data.data){var a=t.data.data.filter((function(e){return["channel","channel_ticket_transportation","aladdin"].concat(["default"],["waimai","waimai_spu"],["shangou","shangou_spu"],["shopping","normal","cinema","hotel","food","mall","education","travel","entertainment","married","children","domestic","beauty","ktv","overseas","fitness","easylife","flower","car","medicine","OverseaHotel"]).includes(e.sug_template)})),i=[];a.forEach((function(e){e._id64&&(e._id=e._id64),n.isExposableItem(e)&&i.push(e)}));var r=n.data.sugWordList.filter((function(e){return e.observed}));r.forEach((function(t,a){t.inputVal=e,t.itemIndex=a})),n.sugItemReportQueue=n.sugItemReportQueue.concat(r),n.metricsSetData({sugWordList:i},(function(){n.observers=[],i.forEach((function(e,t){n.observers[t]=n.createIntersectionObserver().relativeToViewport(),n.observers[t].observe("#tag".concat(t),(function(t){e.observed=e.observed||t.intersectionRatio>0}))}))}),{key:l.METRICS_KEY.BEFORE_SEARCH.sug_list})}else n.setData({sugWordList:[]})})).catch((function(e){n.setData({sugWordList:[]}),console.error("requestSugList error==>",e)}));case 3:case"end":return t.stop()}}),r)})));return function(e){return s.apply(this,arguments)}}()).catch((function(e){console.error("collectingInfo error==>",e)}))},isExposableItem:function(e){if(["channel","channel_ticket_transportation"].includes(e.sug_template)){var t=e&&e._statTag&&e._statTag.cateid||e&&e.exData&&e.exData.cateid||"";return l.ZHIDA_CATE_ID.includes(t)}return!0},onSugItemTap:function(e){this.handleSugItemJump(e),this.reportSugItemMc(e),this.reportSugListMV()},onDynamicItemTap:function(e){this.reportSugItemMc(e),this.reportSugListMV()},reportSugItemMc:function(t){"tap"!==t.type&&(t=t.detail);var a=t.currentTarget.dataset,i=a.item,r=a.index,n=i.hisIcon,s=i._id,c=i.sug_template,d=i._type,p=i._statTag,h=i.keyword,g=i._channelJump,f=i.iconUrl,m=i._jumpNeed,_=i.isWmPoi,S=i.exData||{},I=S.cateid,y=S.wm_poiid,E=i._jumpNeed||{},T=E.cates,v=void 0===T?"":T,b=E.showType,w=void 0===b?"":b,A=this.data.options.entrance,D={keyword:this.data.inputValue||this.data.placeholder||"",searchkey:h||l.DEFAULT_VALUES.searchkey,entrance:A||1,source:this.data.source||8,cate_id:v&&parseInt(v)||l.DEFAULT_VALUES.cateId,index:r,type:d||"default",id:s||l.DEFAULT_VALUES.id,title:h,abtest:e({},l.AB_CONSTANT.SEARCH_PAGE_SUGGESTED_WORDS_MC,"new"),trace:p||{}},L=l.BURIED_POINT_KEY.beforeSearch.cid,U={};U[L]={bid:l.BURIED_POINT_KEY.beforeSearch.sugListItemMC,keyword:this.data.inputValue||this.data.placeholder||"",searchkey:h||l.DEFAULT_VALUES.searchkey,entrance:A||1,source:this.data.source||8,cate_id:v&&parseInt(v)||l.DEFAULT_VALUES.cateId,index:r,type:d||"default",id:s||l.DEFAULT_VALUES.id,title:h,abtest:e({},l.AB_CONSTANT.SEARCH_PAGE_SUGGESTED_WORDS_MC,"new"),trace:p||{}},o.default.setTagWithCtx((0,u.getPageCtx)(),"group",U),o.default.moduleClick(l.BURIED_POINT_KEY.beforeSearch.sugListItemMC,D,{cid:L}),(0,u.setHistorySearchList)({query:h||this.data.inputValue,icon:n||f,poiid:s,showtype:c||w,cate:v&&parseInt(v)||-1,sug_template:c,type:p.type,_type:d,tag:p,cateid:I,channelJump:g||{},_jumpNeed:m||{},wmid:_?y:""})},handleSugItemJump:function(e){var t=this;"tap"!==e.type&&(e=e.detail);var a=e.currentTarget.dataset.item,i=a._id,r=a.sug_template,n=a._type,s=a.keyword,o=a._channelJump,d=a._iUrl,p=a._jumpNeed,g=(a.exData||{}).wm_poiid,f=a._jumpNeed||{},_=f.cates,S=void 0===_?"":_,I=f.showType,y=void 0===I?"":I,E="/".concat(l.PAGES.result,"?q=").concat(s,"&search_source=").concat(this.data.source,"&page_source=sug"),T={searchType:l.PERF_REPORT_CUSTOM_KEY.NAVIGATE.on_sug_list_item_tap};if("guide"===n){m.globalData.SEARCH_INPUTVALUE=this.data.inputValue;var v=h.default[this.data.routeType],b=o&&o.iUrl||p&&p.iUrl,w=b&&!/^imeituan:/.test(b)?b:E;v&&v({url:w},T)}else"poi"===n?(0,u.getPoiPageUrl)({id:i,showtype:r||y,cate:S&&parseInt(S)||-1,sug_template:r||"",wmid:g||"",iUrl:d||""}).then((function(e){var a=e.url;e.wmNative;m.globalData.SEARCH_INPUTVALUE=t.data.inputValue;var i=h.default[t.data.routeType];i&&i({url:a},T)})).catch((function(e){console.error("getPoiPageUrl error==>",e)})):(this.data.source=2,(0,c.toSearchAndFetchData)({APP:m,routeType:this.data.routeType,path:E,options:this.data.options,keyword:s},T))},reportSugListMV:function(){var e=this.data.sugWordList.filter((function(e){return e.observed}));e.forEach((function(e,t){e.itemIndex=t})),this.sugItemReportQueue=this.sugItemReportQueue.concat(e),this.jumpTs=Date.now(),this.handleLeaveSugList()},handleLeaveSugList:function(){var t=this,a=this.data.options.entrance;(this.sugItemReportQueue||[]).forEach((function(i){var r=i.keyword,n=i._id,s=i._jumpNeed,u=(void 0===s?{cates:""}:s).cates,c=i.sug_template,d=i._type,p=i._statTag,h=i.inputVal,g=i.itemIndex,m={bid:l.BURIED_POINT_KEY.beforeSearch.sugListItemMV,keyword:h||t.data.inputValue||t.data.placeholder||"",searchkey:r||l.DEFAULT_VALUES.searchkey,entrance:a||1,source:t.data.source||8,cate_id:u&&parseInt(u)||l.DEFAULT_VALUES.cateId,index:g,type:d||c||"default",id:n||l.DEFAULT_VALUES.id,title:r,abtest:e({},l.AB_CONSTANT.SEARCH_PAGE_SUGGESTED_WORDS_MV,"new"),trace:p};o.default.moduleViewList(l.BURIED_POINT_KEY.beforeSearch.sugListItemMV,m,{cid:f})})),this.sugItemReportQueue=[]}}});
},{isPage:false,isComponent:true,currentFile:'search/components/component-sug-list/sug-list.js'});require("search/components/component-sug-list/sug-list.js");