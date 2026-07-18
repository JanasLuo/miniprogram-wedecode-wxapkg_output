$gwx_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_3 || [];
function gz$gwx_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onScroll'])
Z([3,'true'])
Z([[7],[3,'scrollTop']])
Z(z[1])
Z([[7],[3,'isScroll']])
Z([[2,'&&'],[[7],[3,'tabData']],[[2,'>'],[[6],[[7],[3,'tabData']],[3,'length']],[1,0]]])
Z([[7],[3,'agencyId']])
Z([[7],[3,'appid']])
Z([3,'cls-comm-feed'])
Z([[2,'?:'],[[7],[3,'showListPage']],[[7],[3,'feedData']],[[7],[3,'mixFeedData']]])
Z([[7],[3,'sortBarFixed']])
Z([3,'comm-feed'])
Z([[2,'?:'],[[7],[3,'showListPage']],[[7],[3,'isEnd']],[[7],[3,'mixIsEnd']]])
Z([[2,'?:'],[[7],[3,'showListPage']],[[7],[3,'showNoMore']],[1,'']])
Z([[7],[3,'sub']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_3=true;
var x=['./components/jddxFeed/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_3_1()
var t1=_mz(z,'view',['bindscroll',0,'enableBackToTop',1,'scrollTop',1,'scrollWithAnimation',2,'scrollY',3],[],e,s,gg)
var e2=_v()
_(t1,e2)
if(_oz(z,5,e,s,gg)){e2.wxVkey=1
}
var b3=_mz(z,'comm-feed',['agencyId',6,'appid',1,'class',2,'feedData',3,'feedFixed',4,'id',5,'isEnd',6,'showNoMore',7,'sub',8],[],e,s,gg)
_(t1,b3)
e2.wxXCkey=1
_(r,t1)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/jddxFeed/index.wxml'] = [$gwx_XC_3, './components/jddxFeed/index.wxml'];else __wxAppCode__['components/jddxFeed/index.wxml'] = $gwx_XC_3( './components/jddxFeed/index.wxml' );
	;__wxRoute = "components/jddxFeed/index";__wxRouteBegin = true;__wxAppCurrentFile__="components/jddxFeed/index.js";define("components/jddxFeed/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../utils/http"),e=wx.getSystemInfoSync().windowHeight,a=getApp();Component({behaviors:["wx://component-export"],export:function(){return this},properties:{mixSence:{type:String,value:""},searchSence:{type:String,value:""},agencyId:{type:String,value:""},sub:{type:String,value:""},appid:{type:String,value:""},showTitle:{type:Boolean,value:!0},showSearch:{type:Boolean,value:!0}},sortBarTop:46,sortBarHeight:24,data:{isScroll:!0,scrollTop:0,mixLocked:!1,tabData:[],currentTab:0,jddx_sc_skuGroupId:"",tabSwitchStatus:!1,feedFixed:!1,mixLastId:"",mixIsEnd:0,mixFeedData:[],locked:!1,showNoMore:0,totalCount:-1,isEnd:0,lastId:"",feedData:[],feedPage:1,wordKey:"",showListPage:!1,historySearchList:[],hotWordList:[],sorts:[{name:"综合排序",key:"1"},{name:"销量",key:"2"},{name:"价格",key:"3"}],sortsFilter:[{name:"筛选",key:"filter"}],currentSortIndex:0,sellUp:!1,priceUp:!1,isShowSortPanel:!1,sortBarFixed:!1,sortPanelTop:0,sortOpts:{mode:0,minPrice:null,maxPrice:null,minCommission:null,maxCommission:null}},attached:function(){var t=this;this.getMixFeedData(),a.eventBus.$on("_evt_page_scroll",(function(e){t.onScroll()}))},methods:{getMathRandom:function(t){for(var e=["0","1","2","3","4","5","6","7","8","9","A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z"],a="",s=0;s<t;s++)a+=e[parseInt((61*Math.random()).toString())];return a},getSearchFeedData:function(e){var a=this,s={};if(0==e)s={rid:this.getMathRandom(13),applyCode:this.properties.searchSence,inputValue:this.data.wordKey};else{switch(s={rid:this.getMathRandom(13),applyCode:this.properties.searchSence,inputValue:this.data.wordKey},2==e&&(s.lastId=this.data.lastId),this.data.sortOpts.mode.toString()){case"0":break;case"1":s.isCoupon=1;break;case"2":s.owner="g"}switch(this.data.currentSortIndex){case 0:break;case 1:s.sortName="inOrderCount30Days",s.sort="desc";break;case 2:s.sortName="price",s.sort=this.data.priceUp?"asc":"desc"}}return 1==e?this.setData({showNoMore:0,isEnd:0,totalCount:-1}):0==e&&this.setData({showNoMore:0,isEnd:0,totalCount:-1,sortOpts:{mode:0,minPrice:null,maxPrice:null,minCommission:null,maxCommission:null}}),(0,t.requestFromMS)("/gw/generic/base/h5/m/recommendSearch",s).then((function(t){if(t&&t.resultData){a.locked=!1;var s=t.resultData,o=s.resultCode,i=s.resultData,r=s.resultMapData,n=s.lastId,d=s.isEnd,c=s.totalCount;"0000"==o&&i&&r?0==e||1==e?a.setData({scrollTop:0,feedData:i,lastId:n,isEnd:d,totalCount:c}):a.setData({feedData:a.data.feedData.concat(i),lastId:n,isEnd:d,totalCount:c}):0==e||1==e?a.setData({feedData:[],showNoMore:1}):a.setData({isEnd:d})}}))},getMixFeedData:function(){var e=this,a={jddx_sc_skuGroupId:this.data.jddx_sc_skuGroupId,isJrApp:!1,pageCode:""};return(0,t.requestFromMS)("/gw/generic/base/h5/m/recommendGetWay",{pageSize:10,recommendId:this.properties.mixSence,rid:this.getMathRandom(13),source:"h5",sourceMap:a,lastId:this.data.mixLastId,isTranserCpsLink:"1"}).then((function(t){if(t&&t.resultData){e.mixLocked=!1;var a=t.resultData,s=a.resultCode,o=a.resultData,i=a.resultMapData,r=a.lastId,n=a.isEnd;if("0000"==s&&o&&i){var d=i.feedShowList.filter((function(t){return t.channelName&&t.skugroupId}));e.data.tabSwitchStatus?e.setData({tabData:d,mixFeedData:o,mixIsEnd:n,mixLastId:r,tabSwitchStatus:!1}):e.setData({mixIsEnd:n,tabData:d,mixFeedData:e.data.mixFeedData.concat(o),mixLastId:r})}}}))},tabClickHandler:function(t){var e=t.currentTarget.dataset.index,a=t.currentTarget.dataset.skugroupid;this.data.currentTab!=e&&(this.mixLocked=!0,this.setData({scrollTop:0,feedFixed:!1,currentTab:e,jddx_sc_skuGroupId:a,mixLastId:"",tabSwitchStatus:!0}),this.mixLocked=!1,this.getMixFeedData())},onScrollSearchFeed:function(){var t=this,a=wx.createSelectorQuery().in(this);a.select("#sort-bar").boundingClientRect((function(e){e&&(((null==e?void 0:e.top)||0)<0?t.setData({sortBarFixed:!0,isShowSortPanel:!1}):t.setData({sortBarFixed:!1,isShowSortPanel:!1}),t.setData({feedFixed:!1}))})).exec(),wx.createSelectorQuery().in(this).select("#comm-feed").boundingClientRect((function(a){a&&a.bottom<=e+100&&!t.data.isEnd&&!t.locked&&(t.locked=!0,t.getSearchFeedData(2))})).exec()},onScrollMixFeed:function(){var t=this,a=wx.createSelectorQuery().in(this),s=0,o=!1;a.select("#__wrapper-feed").boundingClientRect((function(e){e&&(s=(null==e?void 0:e.top)||0,o=s<0,t.setData({feedFixed:o}))})).exec(),wx.createSelectorQuery().in(this).select("#comm-feed").boundingClientRect((function(a){a&&a.bottom<=e+100&&!t.data.mixIsEnd&&!t.mixLocked&&(t.mixLocked=!0,t.getMixFeedData())})).exec()},onScroll:function(){this.onScrollMixFeed()},backTopHandler:function(){this.setData({scrollTop:0,feedFixed:!1,sortBarFixed:!1})}}});
},{isPage:false,isComponent:true,currentFile:'components/jddxFeed/index.js'});require("components/jddxFeed/index.js");