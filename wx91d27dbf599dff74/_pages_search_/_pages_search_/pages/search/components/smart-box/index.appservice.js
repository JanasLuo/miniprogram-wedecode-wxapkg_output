$gwx29_XC_18=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29_XC_18 || [];
function gz$gwx29_XC_18_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_XC_18_1)return __WXML_GLOBAL__.ops_cached.$gwx29_XC_18_1
__WXML_GLOBAL__.ops_cached.$gwx29_XC_18_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'smartbox '],[[2,'?:'],[[7],[3,'openSilverHair']],[1,'smartbox-silverhair'],[1,'']],[3,' '],[[2,'?:'],[[2,'&&'],[[2,'&&'],[[7],[3,'isTopicGray']],[[7],[3,'isActive']]],[[2,'!'],[[7],[3,'hadKeyWord']]]],[1,'smartbox-new'],[1,'']]])
Z([[2,'!'],[[7],[3,'isActive']]])
Z([[2,'?:'],[[2,'>'],[[7],[3,'navHeight']],[1,0]],[[2,'?:'],[[2,'&&'],[[7],[3,'isTopicGray']],[[7],[3,'isActive']]],[[2,'+'],[[2,'+'],[1,'top:'],[[2,'+'],[[7],[3,'navHeight']],[1,8]]],[1,'px;']],[[2,'+'],[[2,'+'],[1,'top:'],[[7],[3,'navHeight']]],[1,'px;']]],[1,'']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'keyword']]],[[7],[3,'isTopicGray']]])
Z([3,'bubble'])
Z([[7],[3,'navHeight']])
Z([[7],[3,'smartTopicList']])
Z([[7],[3,'topicCid3']])
Z([[2,'!'],[[7],[3,'keyword']]])
Z([3,'smart-panel'])
Z([[2,'&&'],[[7],[3,'historyWords']],[[6],[[7],[3,'historyWords']],[3,'length']]])
Z([[7],[3,'historyWords']])
Z([3,'text'])
Z([[2,'||'],[[2,'&&'],[[2,'=='],[[7],[3,'foldIndex']],[[7],[3,'index']]],[[7],[3,'isFold']]],[[2,'&&'],[[2,'&&'],[[2,'>'],[[7],[3,'foldIndex']],[[2,'-'],[1,1]]],[[2,'=='],[[2,'+'],[[7],[3,'index']],[1,1]],[[6],[[7],[3,'historyWords']],[3,'length']]]],[[2,'!'],[[7],[3,'isFold']]]]])
Z([[2,'!='],[[7],[3,'scene']],[1,1]])
Z([[7],[3,'searchFind']])
Z([[2,'!'],[[7],[3,'hideRank']]])
Z([[7],[3,'smartBottomObj']])
})(__WXML_GLOBAL__.ops_cached.$gwx29_XC_18_1);return __WXML_GLOBAL__.ops_cached.$gwx29_XC_18_1
}
__WXML_GLOBAL__.ops_set.$gwx29_XC_18=z;
__WXML_GLOBAL__.ops_init.$gwx29_XC_18=true;
var x=['./pages/search/components/smart-box/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx29_XC_18_1()
var oPJ=_mz(z,'view',['class',0,'hidden',1,'style',1],[],e,s,gg)
var fQJ=_v()
_(oPJ,fQJ)
if(_oz(z,3,e,s,gg)){fQJ.wxVkey=1
var hSJ=_mz(z,'smart-topic',['bind:search',4,'navHeight',1,'smartTopicList',2,'topicCid3',3],[],e,s,gg)
_(fQJ,hSJ)
}
var cRJ=_v()
_(oPJ,cRJ)
if(_oz(z,8,e,s,gg)){cRJ.wxVkey=1
var oTJ=_n('view')
_rz(z,oTJ,'class',9,e,s,gg)
var cUJ=_v()
_(oTJ,cUJ)
if(_oz(z,10,e,s,gg)){cUJ.wxVkey=1
var aXJ=_v()
_(cUJ,aXJ)
var tYJ=function(b1J,eZJ,o2J,gg){
var o4J=_v()
_(o2J,o4J)
if(_oz(z,13,b1J,eZJ,gg)){o4J.wxVkey=1
}
o4J.wxXCkey=1
return o2J
}
aXJ.wxXCkey=2
_2z(z,11,tYJ,e,s,gg,aXJ,'item','index','text')
}
var oVJ=_v()
_(oTJ,oVJ)
if(_oz(z,14,e,s,gg)){oVJ.wxVkey=1
var f5J=_n('search-find')
_rz(z,f5J,'props',15,e,s,gg)
_(oVJ,f5J)
}
var lWJ=_v()
_(oTJ,lWJ)
if(_oz(z,16,e,s,gg)){lWJ.wxVkey=1
var c6J=_n('SmartBottom')
_rz(z,c6J,'props',17,e,s,gg)
_(lWJ,c6J)
}
cUJ.wxXCkey=1
oVJ.wxXCkey=1
oVJ.wxXCkey=3
lWJ.wxXCkey=1
lWJ.wxXCkey=3
_(cRJ,oTJ)
}
var h7J=_n('slot')
_(oPJ,h7J)
fQJ.wxXCkey=1
fQJ.wxXCkey=3
cRJ.wxXCkey=1
cRJ.wxXCkey=3
_(r,oPJ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29_XC_18";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx29_XC_18();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/search/components/smart-box/index.wxml'] = [$gwx29_XC_18, './pages/search/components/smart-box/index.wxml'];else __wxAppCode__['pages/search/components/smart-box/index.wxml'] = $gwx29_XC_18( './pages/search/components/smart-box/index.wxml' );
	;__wxRoute = "pages/search/components/smart-box/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/search/components/smart-box/index.js";define("pages/search/components/smart-box/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var o in e)Object.prototype.hasOwnProperty.call(e,o)&&(t[o]=e[o]);return t.default=e,t}var t=require("../../../../common/wqvue/indexv1.2"),o=e(require("../../../../common/localStorage.js")),r=require("../../model/smartbox.js"),i=require("../../constants/sf.js"),s=require("../../constants/ptag"),a=require("../../common/js/base"),n=require("../../common/js/utils"),d=require("../../list/managers/report.manager"),c=e(require("../../../../common/user_info")),h=require("../../constants/constant.js"),u=(require("../../common/js/runtime.js"),375),l=!1,p=!1,_=void 0,g={props:{scene:{type:String,value:""},isO2o:{type:Boolean,value:!1},keyword:{type:String,value:""},isActive:{type:Boolean,value:!1},navHeight:{type:Number,value:0},hadKeyWord:{type:Boolean,value:!1},isTopicGray:{type:Boolean,value:!1},openSilverHair:{type:Boolean,value:!1}},data:{newHotRankExposed:!1,newOftenBuyExposed:!1,newAiHotRankExposed:!1,historyWords:null,foldIndex:-1,foldLine:2,isFold:!0,historyWordsVisible:!1,showHotWords:!0,isLessI7ScreenHeight:!1,nearByprops:{bussinessKey:"searchMiddlePage",lat:"",lng:""},showNearBy:!1,_addingCart:!1,topicCid3:"",searchFind:{openSilverHair:!1,list:[],eyeStatus:"open",onClick:function(e){console.log("~~~~~~~~~~~`",e,_),e&&_.onNewHot(e)},onMore:function(){console.log("more",_),"open"===_.searchFind.eyeStatus&&((0,d.reportClick)("W_jdgwxcx_searchresult_SmartboxHotSearchChange",{},{eparam:{SubPage:"Smartbox"},pageId:"W_jdgwxcx_searchresult"}),_._getNewHotWords(!0))},onHiden:function(e){console.log("hiden",e,_),_.searchFind.eyeStatus=e,o.set("search_tags_hotpanel","open"===e,{expire:"365d"}),_.showHotWords=!_.showHotWords,(0,d.reportClick)("W_jdgwxcx_searchresult_SmartboxHotSearchHide",{},{eparam:{SubPage:"Smartbox",buttonstate:_.showHotWords?"0":"1"},pageId:"W_jdgwxcx_searchresult"})}},smartTopicList:[],smartBottomObj:{data:[],onShow:function(){try{_.exposeNewRankGoods()}catch(e){console.log(e)}},switchRank:function(e){try{_.exposeNewRankGoods(e)}catch(e){console.log(e)}},onToggleRank:function(e){var t=e.isShow,o=e.type;if((0,d.reportClick)("W_jdgwxcx_searchresult_NewHideListButton",{},{eparam:{button_state:t?"0":"1"},pageId:"W_jdgwxcx_searchresult"}),t)try{_.exposeNewRankGoods(o)}catch(e){console.log(e)}else _.newHotRankExposed=!1,_.newOftenBuyExposed=!1,_.newAiHotRankExposed=!1},hotRank:{onToDetail:function(e,t){var o=e||{},r=o.skuId,s=o.catName,a=o.type,n=o.catId,c=o.wareName;2==a?s&&_.$emit("search",{key:s,entrance:1100,hotWare:r,sf:i.SF_SEARCH_RANK}):4==a&&s&&_.$emit("search",{key:s,entrance:1102,hotWare:r,sf:i.SF_SEARCH_RANK});var h=4==a?"0":"1",u={SubPage:"Smartbox",cid3:n,clerk:c,skuid:r,jump_type:4==a?"1":"0",skutype:h,floorid:t};(0,d.reportClick)("W_jdgwxcx_searchresult_NewHotList",{},{eparam:u,pageId:"W_jdgwxcx_searchresult_views"})}},oftenBuy:{onToDetail:function(e,t){var o=e||{},r=o.skuId,i=o.operType,s=o.recomInfo,a=o.jumpUrl,n=(t||{}).touchStoneExPid,c="1"==i?"1":"3"==i?"2":"4"==i?"3":"",h={ubb_feed_v2:{event_type:1,recom_info:s,ext_info:{sceneId:362}},skuid:r,touchstone_expids:n||"",skutag_type:c};(0,d.reportClick)("W_jdgwxcx_searchresult_NewOftenBuy",{},{eparam:h,pageId:"W_jdgwxcx_searchresult_views"}),a&&_.$goto(a)},onMore:function(e){var t=e.jumpUrl;(0,d.reportClick)("W_jdgwxcx_searchresult_NewOftenBuyMore",{},{pageId:"W_jdgwxcx_searchresult_views"}),t&&_.$goto(t)}},aiHotRank:{onToDetail:function(e,t){var o=e.hotWordsId,r=e.productId,s=e.iconWordsJd,a=e.keywordJd;a&&_.$emit("search",{key:a,entrance:1104,customId:o,advertId:r,sf:i.SF_SEARCH_RANK});try{var n={showword:s,realword:a,aihotspot_id:o,positionid:String(t+1),type:"ai"};(0,d.reportClick)("W_jdgwxcx_searchresult_AiHotspotList",{},{eparam:n,pageId:"W_jdgwxcx_searchresult_views"})}catch(e){console.log(e)}}}}},watch:{keyword:{handler:function(e,t){var o=this;e||(this._getHistoryWords(),this.searchFind.list&&!(this.searchFind.list.length<=0)&&this.smartBottomObj&&this.smartBottomObj.data&&0!==this.smartBottomObj.data.length||setTimeout(function(){o.getFloorFn()},400),this._exposure())},immediate:!0},isActive:function(e){e?this._exposure():(this.isFold=!0,this.historyWordsVisible=!1,l=!1,this.newAiHotRankExposed=!1,this.newHotRankExposed=!1,this.newOftenBuyExposed=!1)},openSilverHair:function(e){this.searchFind.openSilverHair=e}},methods:{_topicExposure:function(){this.smartTopicList.length&&this.smartTopicList.forEach(function(e,t){var o={page_type:"Smartbox",keyWord:e.tagText,positionid:t+1};(0,d.reportExposure)("W_jdgwxcx_searchresult_TopicExpo",{},{eparam:o,pageId:"W_jdgwxcx_searchresult"})})},setNearByGoodStoreInfo:function(){var e=c.getAddress();this.nearByprops.lat=e.latitude,this.nearByprops.lng=e.longitude,this.showNearBy=!0},bubble:function(e){this.$emit(e.type,e.detail)},_exposure:function(){this.keyword||!this.isActive||l||(this._historyExposure(),this.smartTopicList&&this.smartTopicList.length&&this._topicExposure(),l=!0)},onClearHistory:function(){var e=this;(0,d.reportClick)("W_jdgwxcx_searchresult_SmartboxClearLastSearch",{},{eparam:{SubPage:"Smartbox"},pageId:"W_jdgwxcx_searchresult"}),(0,d.reportClick)("CLICK_SMARTBOX_HISTORY_CLEAR",{},{}),(0,r.clearHistoryWords)().then(function(){e._getHistoryWords()})},onHistory:function(e){var t=e.currentTarget.dataset,o=t.key,a=t.type,n=t.ico,c=t.desc,h=t.index;(0,r.setHistoryWords)(o,a,n,c),"0"==a?this.$xgoto(["//so.m.jd.com/shop/index.html"],{_m2wq_searchfrom:301,key:o,as:0,sf:i.SF_HISTORY,ptag:s.CLICK_SMARTBOX_HISTORY},"navigateTo"):"1"==a?this.$emit("search",{key:o,filter:{filt_type:"product_ext,b11v1;"},projectId:-10,as:0,sf:i.SF_HISTORY,ptag:s.CLICK_SMARTBOX_HISTORY}):"2"==a?this.$emit("search",{key:o,filter:{filt_type:"ico,L"+n+"M"+n+";"},projectId:-10,as:0,sf:i.SF_HISTORY,ptag:s.CLICK_SMARTBOX_HISTORY}):this.$emit("search",{key:o,projectId:-10,as:0,sf:i.SF_HISTORY,ptag:s.CLICK_SMARTBOX_HISTORY}),(0,d.reportClick)("CLICK_SMARTBOX_HISTORY",{hist_wd:o},{eparam:o}),(0,d.reportClick)("W_jdgwxcx_searchresult_SmartboxLastSearch",{},{eparam:{SubPage:"Smartbox",keyWord:o,positionid:h+1},pageId:"W_jdgwxcx_searchresult"})},toggleHistoryFold:function(){(0,d.reportClick)(this.isFold?"CLICK_SMARTBOX_HISTORY_UNFOLD":"CLICK_SMARTBOX_HISTORY_FOLD"),(0,d.reportClick)("W_jdgwxcx_searchresult_SmartboxUnfold",{},{eparam:{SubPage:"Smartbox",buttonstate:this.isFold?"0":"1"},pageId:"W_jdgwxcx_searchresult"}),this.isFold=!this.isFold},_getHistoryWords:function(){var e=this;(0,r.getHistoryWords)().then(function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[];e.historyWords=t,e.foldIndex=-Date.now(),e.$nextTick(function(){if(e.isActive){var t=e.createSelectorQuery();t.selectAll("#history-tags .tag").boundingClientRect(),t.exec(function(t){if(t){var o=t[0]||[],r=0,i=0,s=o.findIndex(function(e){return e.top!=i&&(i=e.top,r++),r>2}),a=2;if(--s>-1){var n=o[s];if(n.right+42>u){var c=o[--s];n.top!=c.top&&(a=c.right+42>u?2:1)}(0,d.reportExposure)("EXPOSE_SMARTBOX_HISTORY_UNFOLD")}e.foldLine=a,e.foldIndex=s,e.historyWordsVisible=!0}}),e._historyExposure()}})})},_historyExposure:function(){if(this.isActive&&this.historyWords&&0!=this.historyWords.length){var e=[];this.historyWords.forEach(function(t,o){e.push({SubPage:"Smartbox",positionid:o+1,keyWord:t.text})}),e.length>0&&(0,d.reportExposure)("W_jdgwxcx_searchresult_SmartboxHistoryexpo",{},{eparam:e,pageId:"W_jdgwxcx_searchresult"})}},onNewHot:function(e){var t=e.key,o=e.url,n=e.index,c=e.type,h=void 0===c?"":c,u=e.productId,l=void 0===u?"":u,p=e.hotWordsId,_=void 0===p?"":p,g=e.text,x=Number(n);if((0,d.reportClick)("W_jdgwxcx_searchresult_SmartboxSearchKey",{},{eparam:{SubPage:"Smartbox",keyWord:g,realword:t,positionid:x+1,type:h,activity_url:o,aihotspot_id:_},pageId:"W_jdgwxcx_searchresult"}),o){var f=o.match(/^https?:\/\/wq.jd.com\/wxapp(\/pages\/.*)$/);f&&f[1]?(0,a.xgoto)({xcx:f[1]}):(0,a.xgoto)({h5:o})}else(0,r.setHistoryWords)(t),this.$emit("search",{key:t,as:0,sf:i.SF_HOT_WORD,ptag:s.CLICK_SMARTBOX_HOT.replace("xxx",x+1),customId:_,advertId:l,entrance:"1104"})},_getNewHotWords:function(e){var t=this,o=this.isLessI7ScreenHeight?20:30;p=e,(0,r.getHotWords)(o,e?"1":"").then(function(e){if(t.isActive&&t.$emit("hot-word-ready"),e&&0==e.code){var o=e.data||[];o=o.map(function(e,t){return{key:e.text,text:e.show||e.text,url:e.url,icon:(0,n.getImg)(e.icon,30,30),icon_width:15,type:e.config||"bi",tagStyle:e.tagStyle,index:t,productId:e.productId,hotWordsId:e.hotWordsId,keywordJd:e.keywordJd}}),t.setData({"searchFind.list":o}),t._hotwordWidExposure(o,!t.hideRank)}})},getTagLen:function(e){var t=[{reg:/[\u4e00-\u9fa5]/,name:"中文",width:24},{reg:/[0-9]/,name:"数字",width:12},{reg:/[A-Za-z]/,name:"英文",width:12},{reg:/[-_,]/,name:"符号",width:12}],o=0,r=!0,i=!1,s=void 0;try{for(var a,n=e[Symbol.iterator]();!(r=(a=n.next()).done);r=!0)for(var d=a.value,c=0;c<t.length;c++){var h=t[c];h.reg.test(d)&&(o+=h.width)}}catch(e){i=!0,s=e}finally{try{!r&&n.return&&n.return()}finally{if(i)throw s}}return o+=48},_hotwordWidExposure:function(e,t){for(var o=t?2:this.isLessI7ScreenHeight?3:5,r=e,i=0,s=[],a=[],n=0;n<r.length;n++){var c=r[n];if(i+=this.getTagLen(c.text),c.icon&&(i+=40),!((i+=24)<=730*o))break;"dark"===c.type||(s.push(c.text+"&"+c.type),a.push({SubPage:"Smartbox",positionid:n+1,keyWord:c.text,realword:c.key,type:c.type,aihotspot_id:c.hotWordsId||""}))}(0,d.reportExposure)("W_jdgwxcx_searchresult_HotWordexpo",{},{eparam:a,pageId:"W_jdgwxcx_searchresult"}),(0,d.reportExposure)("EXPOSE_SMARTBOX_HOT",{hotwords:s.join("@"),pageid:p?1:0})},dealSearchFind:function(e,t){var r=this;if(e.data&&e.data.hotWords&&e.data.hotWords.data&&e.data.hotWords.data.length>0){var i=e.data.hotWords.data;i=(i||[]).map(function(e,t){return{key:e.text,text:e.show||e.text,url:e.url,icon:(0,n.getImg)(e.icon,30,30),icon_width:15,type:e.config||"bi",tagStyle:e.tagStyle,index:t,productId:e.productId,hotWordsId:e.hotWordsId,keywordJd:e.keywordJd}}),o.get("search_tags_hotpanel",!0).then(function(e){r.searchFind.eyeStatus=e?"open":"close"}),console.log("~~~~~~~searchFind~~~~~~~~~~~~",i),this.searchFind.list=i,this.$nextTick(function(){r._hotwordWidExposure(i,t)})}},dealNewRankData:function(e){if(e.subFloors&&e.subFloors.length>0){var t=[],o=this.smartBottomObj||{},r=o.oftenBuy,i=o.hotRank,s=o.aiHotRank;e.subFloors.map(function(e,o){if("aiHotStyle"==e.styleId){var a=e.data||{},d=a&&a.selectedIcon,c=a&&a.unselectedIcon,u=a&&a.bdList||[];d&&c&&u&&u.length&&t.push({selectedIcon:d,unselectedIcon:c,list:u,type:h.AI_HOT_RANK,onToDetail:s.onToDetail})}if("hotGuideStyle"==e.styleId){var l=e.data||{},p=l.wareInfo||[];p.length&&p.length>0&&l.rankTitle&&(p=p.map(function(e){e.imageUrl=(0,n.getImg)(e.imageUrl);try{var t=(0,n.formatPrice)(e.jdPrice);e.jdPrice=t[0]?t[0]+(t[1]?"."+t[1]:""):""}catch(t){e.jdPrice="",console.log(t)}return e}),t.push({title:l.rankTitle,list:p,type:h.HOT_RANK,onToDetail:i.onToDetail}))}if("newFrequentlyPurchasedStyle"==e.styleId){var _=e.data&&e.data.oftenBuy||{},g=_.wareInfo||[];if(g.length&&g.length>=5&&_.title){var x=g.filter(function(e){return 1==e.operType})||[];g=g.slice(0,5).map(function(e,t){e.jumpUrl="/pages/gold/item/pages/detail/index?sku="+e.skuId;try{var o=(0,n.formatPrice)(e.jdPrice);e.jdPrice=o[0]?o[0]+(o[1]?"."+o[1]:""):""}catch(t){e.jdPrice="",console.log(t)}return e}),t.push({title:_.title,list:g,type:h.OFTEN_BUY,touchStoneExPid:_.touchStoneExPid,onToDetail:r.onToDetail,onMore:r.onMore,jumpUrl:_.jumpUrl,jumpText:x.length>5?_.jumpText:""})}}}),this.smartBottomObj.data=t}},exposeNewRankGoods:function(e){var t=(this.smartBottomObj||{}).data,o=void 0===t?[]:t,r=e||o[0]&&o[0].type;if(r){if(r===h.AI_HOT_RANK&&!this.newAiHotRankExposed){var i=(o.filter(function(e){return e.type===h.AI_HOT_RANK})[0]||{}).list.map(function(e,t){var o=e.hotWordsId;return{showword:e.iconWordsJd,realword:e.keywordJd,aihotspot_id:o,positionid:t+1,type:"ai"}});(0,d.reportExposure)("W_jdgwxcx_searchresult_AiHotspotListExpo",{},{eparam:i,pageId:"W_jdgwxcx_searchresult_views"}),this.newAiHotRankExposed=!0}if(r===h.HOT_RANK&&!this.newHotRankExposed){var s=o.filter(function(e){return e.type===h.HOT_RANK})[0]||{},a=s.list&&s.list.map(function(e,t){var o={},r=4==e.type?"0":"1",i=4==e.type?"1":"0";return o.page_id="W_jdgwxcx_searchresult_views",o.floorid=t+1,o.skutype=r,o.jump_type=i,o.skuid=e.skuId,o.cid3=e.catName,o.clerk=e.wareName,o});(0,d.reportExposure)("W_jdgwxcx_searchresult_NewHotListExpo",{},{eparam:a,pageId:"W_jdgwxcx_searchresult_views"}),this.newHotRankExposed=!0}if(r===h.OFTEN_BUY&&!this.newOftenBuyExposed){var n=o.filter(function(e){return e.type===h.OFTEN_BUY})[0]||{},c=n.list&&n.list.map(function(e){var t=e.operType,o="1"==t?"1":"3"==t?"2":"4"==t?"3":"";return{ubb_feed_v2:{event_type:2,recom_info:e.recomInfo,ext_info:{sceneId:362}},touchstone_expids:n.touchStoneExPid,skuid:e.skuId,skutag_type:o}});(0,d.reportExposure)("W_jdgwxcx_searchresult_NewOftenBuyExpo",{},{eparam:c,pageId:"W_jdgwxcx_searchresult_views"}),this.newOftenBuyExposed=!0}}},getFloorFn:function(){var e=this;(0,r.getFloor)().then(function(t){if(t&&0==t.code){if(t.data&&t.data.floors&&Array.isArray(t.data.floors)&&t.data.floors.map(function(t){"searchDiscoveryStyle"==t.styleId?e.dealSearchFind(t,!e.hideRank):"newRecommendedListStyle"!=t.styleId||e.openSilverHair||e.dealNewRankData(t)}),!e.openSilverHair&&t.data&&t.data.middleHeadVo&&t.data.middleHeadVo.hotTags&&t.data.middleHeadVo.hotTags.length){var o=t.data.middleHeadVo;e.smartTopicList=o.hotTags,e.topicCid3=o.relatedCat||"",e.smartTopicList.length&&e.$emit("isMidTopicGray",o),setTimeout(function(){e._topicExposure()},200)}}}).catch(function(){})}},computed:{hideRank:function(){return!!this.isO2o},isO2oActive:function(){return!!this.isO2o&&(this.setNearByGoodStoreInfo(),!0)}},created:function(){var e=this;_=this;n.ENV.isXcx?this.createSelectorQuery().selectViewport().boundingClientRect(function(t){t&&(u=t.width,e.isLessI7ScreenHeight=t.height<603)}).exec():this.isLessI7ScreenHeight=window.screen.height<603,o.get("search_tags_hotpanel",!0).then(function(t){e.showHotWords=!!t}).catch(function(){e.showHotWords=!0})},detached:function(){}};new t.WqComponent(g,"smart-box");
},{isPage:false,isComponent:true,currentFile:'pages/search/components/smart-box/index.js'});require("pages/search/components/smart-box/index.js");