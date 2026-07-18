$gwx_XC_123=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_123 || [];
function gz$gwx_XC_123_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_123_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_123_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_123_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onScroll'])
Z([3,'pageScroll evCarScroll'])
Z([[7],[3,'current']])
Z([1,true])
Z([[7],[3,'pageHeight']])
Z([3,'static-box'])
Z(z[5])
Z([[7],[3,'cityId']])
Z([3,'hotBrandTap'])
Z([[7],[3,'hotBrandList']])
Z([[7],[3,'guessList']])
Z([3,'ev'])
Z(z[7])
Z([3,'20'])
Z([3,'list-brand'])
Z([[2,'!'],[[7],[3,'anchorHide']]])
Z([[2,'?:'],[[2,'!='],[[6],[[7],[3,'brandList']],[3,'length']],[1,0]],[[7],[3,'brandList']],[[4],[[5],[[5],[[5],[1,1]],[1,2]],[1,3]]]])
Z([3,'firstletter'])
Z([[2,'=='],[[7],[3,'index']],[1,0]])
Z([3,'brandItemIndex'])
Z([3,'brandItem'])
Z([[2,'?:'],[[2,'!='],[[6],[[7],[3,'brandList']],[3,'length']],[1,0]],[[6],[[7],[3,'item']],[3,'branditems']],[[4],[[5],[[5],[[5],[[5],[[5],[1,1]],[1,2]],[1,3]],[1,4]],[1,5]]]])
Z(z[20])
Z([[6],[[7],[3,'brandItem']],[3,'extend']])
Z([[2,'==='],[[7],[3,'currentName']],[1,'evcar']])
Z(z[3])
Z([[2,'!'],[[6],[[7],[3,'brandList']],[3,'length']]])
Z([[7],[3,'isPC']])
Z([[2,'!'],[[7],[3,'isPC']]])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_123_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_123_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_123=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_123=true;
var x=['./pages/index/ev-car/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_123_1()
var cLAB=_mz(z,'scroll-view',['bindscroll',0,'class',1,'scrollIntoView',1,'scrollY',2,'style',3],[],e,s,gg)
var hMAB=_mz(z,'view',['class',5,'id',1],[],e,s,gg)
var oNAB=_n('ev-car-ranking')
_rz(z,oNAB,'cityId',7,e,s,gg)
_(hMAB,oNAB)
var cOAB=_mz(z,'brand-box',['bind:brandTap',8,'list',1],[],e,s,gg)
_(hMAB,cOAB)
var oPAB=_mz(z,'guess-like',['guesscars',10,'sendtype',1],[],e,s,gg)
_(hMAB,oPAB)
var lQAB=_mz(z,'resources-banner',['cityId',12,'clientType',1],[],e,s,gg)
_(hMAB,lQAB)
_(cLAB,hMAB)
var aRAB=_n('view')
_rz(z,aRAB,'class',14,e,s,gg)
var tSAB=_v()
_(aRAB,tSAB)
if(_oz(z,15,e,s,gg)){tSAB.wxVkey=1
}
var eTAB=_v()
_(aRAB,eTAB)
var bUAB=function(xWAB,oVAB,oXAB,gg){
var cZAB=_v()
_(oXAB,cZAB)
if(_oz(z,18,xWAB,oVAB,gg)){cZAB.wxVkey=1
}
var h1AB=_v()
_(oXAB,h1AB)
var o2AB=function(o4AB,c3AB,l5AB,gg){
var t7AB=_v()
_(l5AB,t7AB)
if(_oz(z,23,o4AB,c3AB,gg)){t7AB.wxVkey=1
}
t7AB.wxXCkey=1
return l5AB
}
h1AB.wxXCkey=2
_2z(z,21,o2AB,xWAB,oVAB,gg,h1AB,'brandItem','brandItemIndex','brandItem')
cZAB.wxXCkey=1
return oXAB
}
eTAB.wxXCkey=2
_2z(z,16,bUAB,e,s,gg,eTAB,'item','index','firstletter')
tSAB.wxXCkey=1
_(cLAB,aRAB)
_(r,cLAB)
var fKAB=_v()
_(r,fKAB)
if(_oz(z,24,e,s,gg)){fKAB.wxVkey=1
var e8AB=_mz(z,'root-portal',['enable',25,'hidden',1],[],e,s,gg)
var b9AB=_v()
_(e8AB,b9AB)
if(_oz(z,27,e,s,gg)){b9AB.wxVkey=1
}
var o0AB=_v()
_(e8AB,o0AB)
if(_oz(z,28,e,s,gg)){o0AB.wxVkey=1
}
b9AB.wxXCkey=1
o0AB.wxXCkey=1
_(fKAB,e8AB)
}
fKAB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_123";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_123();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/index/ev-car/index.wxml'] = [$gwx_XC_123, './pages/index/ev-car/index.wxml'];else __wxAppCode__['pages/index/ev-car/index.wxml'] = $gwx_XC_123( './pages/index/ev-car/index.wxml' );
	;__wxRoute = "pages/index/ev-car/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/index/ev-car/index.js";define("pages/index/ev-car/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/defineProperty"),e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../../@babel/runtime/helpers/asyncToGenerator"),n=p(require("../../../requests/request")),r=p(require("../../../utils/debounce.js")),i=p(require("../../../utils/throttle.js")),o=p(require("../../../utils/cache/cacheutil")),c=p(require("../../../config.js")),s=p(require("../../../service/getSetting.js")),u=require("../../../utils/ImageCommon.js"),l=require("../../../service/handleAdData.js"),d=p(require("../../../service/user.js"));function p(t){return t&&t.__esModule?t:{default:t}}var h,g,v="",f=!1,_=!1,b=!1,x=!1,m=[];function y(t){return!!t.upbhot&&{type:"upbhot",brandid:t.brandid,text:"查提车价"}}Component({properties:{tabsHeight:Number,pageHeight:String,currentName:{type:String,value:"",observer:"getEvCarInfo"},cityId:{type:String,value:"",observer:"changeCity"}},data:{isPC:!1,current:"A",colorCurrent:"A",alphabet:[],touching:!1,_tops:[],_anchorHeight:0,_anchorItemH:0,_anchorItemW:0,_anchorTop:0,showForSale:!1,evFilters:[{type:"price",value:"5_8",text:"5-8万"},{type:"levelid",value:"16,17,18,19,20",text:"SUV"},{type:"endurancemileage",value:"600_10000",text:"600km以上"},{type:"fueltypedetail",value:"4",text:"纯电动"},{type:"mainconfig",value:"105",text:"自动泊车"},{type:"subconfig",value:"167_236,167_441,168_239",text:"座椅加热"},{type:"mainconfig",value:"16500000",text:"360全景影像"},{type:"price",value:2e4,text:"更多条件"}],hotBrandList:[],brandList:[],brandListTop:0,anchorHide:!0,initNum:0},lifetimes:{created:function(){this.__activityList=[]},attached:(g=a(e().mark((function t(){return e().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:case"end":return t.stop()}}),t)}))),function(){return g.apply(this,arguments)}),detached:function(){this.__observerExtend&&void 0!==this.__observerExtend&&this.__observerExtend.disconnect()}},pageLifetimes:{show:(h=a(e().mark((function t(){var a,n,r,i;return e().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:a=this.data,n=a.currentName,r=a.hotBrandList,i=a.brandList,this.__loaded&&"evcar"===n&&(0===r.length&&this.getHotBrand(),0===i.length&&this.getBrandList());case 2:case"end":return t.stop()}}),t,this)}))),function(){return h.apply(this,arguments)})},methods:{changeCity:function(t){var e=this.data,a=e.hotBrandList,n=e.guessList;n&&0!==n.length&&this.getLikesSeries(),0!==a.length&&this.getHotBrand(),this.getActivityByBrands()},getEvCarInfo:function(t){var n=this;return a(e().mark((function a(){var r,o;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(t&&"evcar"===t){e.next=2;break}return e.abrupt("return");case 2:return e.next=4,(0,s.default)();case 4:if(r=e.sent,n.orirntResult=r,!(n.data.hotBrandList.length>0)){e.next=9;break}return e.abrupt("return");case 9:return v="",n.__scrollTo=(0,i.default)(n._scrollTo,100,{}),n.__onScroll=(0,i.default)(n._onScroll,100,{}),e.next=14,n.getHotBrand();case 14:return e.next=16,n.getLikesSeries();case 16:return e.next=18,n.getBrandList();case 18:n.getStaticBoxEle(),(o=wx.createSelectorQuery().in(n)).select(".list-brand").boundingClientRect(),o.exec((function(t){if(t&&t.length){if(!t[0]||!t[0].top)return;n.setData({brandListTop:t[0].top||0})}})),n.__loaded=!0;case 23:case"end":return e.stop()}}),a)})))()},getHotBrand:function(){var t=this;return a(e().mark((function a(){var r,i,o,c;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,r=wx.getStorageSync("com.autohome.wxapp.uuid"),i=d.default.getUser()?d.default.getUser().userid:0,0==t.orirntResult&&(i=0,r="autohome_".concat(r)),e.next=6,n.default.getEvCarHotBrand({data:{uuid:r,cityid:t.data.cityId,appkey:getApp().globalData.statAppKey,userid:i}});case 6:0===(o=e.sent).returncode&&(c=o.result.splice(0,5),t.setData({hotBrandList:c})),e.next=13;break;case 10:e.prev=10,e.t0=e.catch(0),console.log(e.t0);case 13:case"end":return e.stop()}}),a,null,[[0,10]])})))()},getBrandList:function(t){var r=this;return a(e().mark((function t(){var i,c,s,u,l;return e().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return i=r.data.showForSale,c={},t.prev=2,i&&(c.state=1),t.next=6,n.default.getElectricBrandList({data:c});case 6:0===(s=t.sent).returncode&&(u=s.result.filter((function(t){return 0!=t.branditems.length})),l=u.map((function(t){return t.firstletter})),u=u.map((function(t,e){return t.branditems.map((function(t,e){var a=r.__activityList.map((function(t){return t.brandid})).indexOf(t.id);return a>=0&&r.__activityList[a].upbhot&&(t.extend=y(r.__activityList[a])),t})),t})),i?(o.default.put(o.default.evCarForSaleBrandList,u,46800),o.default.put(o.default.evCarForSaleAlphabet,l,46800)):(o.default.put(o.default.evCarBrandList,u,46800),o.default.put(o.default.evCarAlphabet,l,46800)),r.setData({isPC:getApp().globalIsPc(),brandList:u,alphabet:l},a(e().mark((function t(){return e().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,r.getActivityByBrands();case 2:r.contentPosition();case 3:case"end":return t.stop()}}),t)}))))),t.next=13;break;case 10:t.prev=10,t.t0=t.catch(2),console.error(t.t0);case 13:case"end":return t.stop()}}),t,null,[[2,10]])})))()},setCacheData:function(t){var e,a,n,r,i=this;return t&&f?(this.setData({brandList:f,alphabet:b},(function(){i.contentPosition()})),!0):!t&&_?(this.setData({brandList:_,alphabet:x},(function(){i.contentPosition()})),!0):(f=null===(e=wx.getStorageSync(o.default.evCarForSaleBrandList))||void 0===e?void 0:e.data,_=null===(a=wx.getStorageSync(o.default.evCarBrandList))||void 0===a?void 0:a.data,b=null===(n=wx.getStorageSync(o.default.evCarForSaleAlphabet))||void 0===n?void 0:n.data,x=null===(r=wx.getStorageSync(o.default.evCarAlphabet))||void 0===r?void 0:r.data,!1)},changeSwitch:function(t){var e=this,a=t.detail.value,n=a?1:2;this.setData({showForSale:a,current:"A",touching:!1},(function(){getApp().ah_stat().Event.stat("evt","click","auto_selection_newenergy_tselling_car_click",{typeid:n}),e.getBrandList(!0)}))},contentPosition:function(){var t=this,e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:0;if(!(e>3)){var a=this;setTimeout((function(){var n=wx.createSelectorQuery().in(t);n.selectAll(".list-brand__list").boundingClientRect((function(t){var e=t.map((function(t){return t.height})),n=0;(e=e.map((function(t,e){return 0==e&&(n+=a.data.staticBoxHeight),n=n+t+30}))).unshift(a.data.staticBoxHeight),m=e})).exec(),n.select(".anchor-list").boundingClientRect((function(n){n?(a.data._anchorHeight=n.height,a.data._anchorItemH=n.height/a.data.alphabet.length,a.data._anchorItemW=n.width,a.data._anchorTop=n.top):t.contentPosition(e+1)})).exec()}),500)}},getStaticBoxEle:function(){var t=this;wx.createSelectorQuery().in(this).select("#static-box").boundingClientRect((function(e){t.setData({staticBoxHeight:e.height||427})})).exec()},getActivityByBrands:function(){var r=this;return a(e().mark((function a(){var i,o,u,p,h;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(i=r.data.brandList,!(r.__activityList.length&&r.__activityList.length>0)){e.next=3;break}return e.abrupt("return",!1);case 3:return e.prev=3,o=wx.getStorageSync("com.autohome.wxapp.uuid"),u=d.default.getUser()?d.default.getUser().userid:0,e.next=8,(0,s.default)();case 8:return 0==e.sent&&(u=0,o="autohome_".concat(o)),e.next=12,n.default.Getdayhavetopicbrandids({data:{userid:u,appkey:getApp().globalData.statAppKey,uuid:o,cityId:r.data.cityId,client_type:c.default.adClientType,status:l.sweetStatus,place_id:2}});case 12:if(!(p=e.sent).returncode||p.result.length){e.next=15;break}throw p;case 15:h=p.result.map((function(t){return t.brandid})),r.__activityList=p.result,i.map((function(e,a){e.branditems.map((function(e,n){var i=h.indexOf(e.id);if(i>=0){var o="brandList[".concat(a,"].branditems[").concat(n,"].extend"),c=p.result[i];c.upbhot&&r.setData(t({},o,y(c)))}}))})),e.next=23;break;case 20:e.prev=20,e.t0=e.catch(3),console.error(e.t0);case 23:return e.prev=23,setTimeout((function(){r.__observerExtend&&r.__observerExtend.disconnect(),r.__observerExtend=wx.createIntersectionObserver(r,{thresholds:[0],observeAll:!0}),r.__observerExtend.relativeTo(".evCarScroll").observe(".brand__extend",(function(t){if(t.intersectionRatio){var e=t.dataset.item;"upbhot"===e.type&&getApp().ah_stat().Event.stat("evt","show","auto_link_enter_show",{linkid:"4|127|1837|0|206129|305525",brandid:e.brandid})}}))}),500),e.finish(23);case 26:case"end":return e.stop()}}),a,null,[[3,20,23,26]])})))()},onScroll:function(t){this.data.touching||this.__onScroll&&this.__onScroll(t)},_onScroll:function(t){var e=0;try{e=t.detail.scrollTop}catch(t){console.log(t)}this.setData({current:"",anchorHide:e<=m[0]});for(var a=0,n=0;n<=m.length&&(a=n?n-1:n,!(e<m[n]));n++);this.setData({colorCurrent:this.data.alphabet[a]})},intoViewClick:function(t){v&&clearTimeout(v),this.__scrollTo(t),this.intoViewEnd()},intoViewStart:function(t){v&&clearTimeout(v),this.__scrollTo&&this.__scrollTo(t)},_scrollTo:function(t){var e=this.data;this.data.touching=!0;var a=t.changedTouches[0].clientY;if(!(a<=e._anchorTop||a>=e._anchorTop+e._anchorHeight)){var n=Math.floor((a-e._anchorTop)/e._anchorItemH),r=e.alphabet[n];r!=e.current&&this.setData({current:r,colorCurrent:r,touching:!0,anchorHide:!1})}},intoViewEnd:function(){var t=this;v=setTimeout((function(){clearTimeout(v),t.data.touching=!1,t.setData({touching:!1})}),1e3)},hotBrandTap:function(t){var e=t.detail,a=e.id,n=e.name,r=e.logo;getApp().ah_stat().Event.stat("evt","click","selection_brand_series_label_click",{typeid:n}),getApp().ah_stat().Event.stat("evt","click","selection_brand","新能源找车-热门品牌-".concat(n)),wx.navigateTo({url:"/car-package/pages/brand/index?selectPage=evcar&id=".concat(a,"&name=").concat(n,"&logo=").concat(r)})},getLikesSeries:function(){var t=this;return a(e().mark((function a(){var r,i,o,c;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,r=wx.getStorageSync("com.autohome.wxapp.uuid"),i=d.default.getUser()?d.default.getUser().userid:0,0==t.orirntResult&&(i=0,r="autohome_".concat(r)),e.next=6,n.default.getEvCarLikeList({data:{limit:20,uuid:r,cityid:t.data.cityId,newenergy:!0,appkey:getApp().globalData.statAppKey,userid:i}});case 6:o=e.sent,c=o.result.map((function(t){return{id:t.seriesid,name:t.name,pnglogo:u.ImageCommon.ConvartImage(t.seriespnglogo,"160x120_q100_c42_"),minprice:t.minprice}})),t.setData({guessList:c.splice(0,20)}),e.next=14;break;case 11:e.prev=11,e.t0=e.catch(0),console.log(e.t0);case 14:case"end":return e.stop()}}),a,null,[[0,11]])})))()},electricFilterTap:(0,r.default)((function(t){var e=t.currentTarget.dataset.item,a=e.value,n=e.type,r=e.text;if(2e4===parseInt(a))return getApp().ah_stat().Event.stat("evt","click","selection_more","新能源找车-更多"),void wx.navigateTo({url:"/tool-package/pages/filter/index?fueltypedetail=4,5,6&chooseNumber=3"});getApp().ah_stat().Event.stat("evt","click","selection_condition","新能源找车-".concat(r)),"subconfig"!==n||"座椅加热"!==r?"fueltypedetail"===n?wx.navigateTo({url:"/tool-package/pages/filter/index?".concat(n,"=").concat(a,"&chooseNumber=1")}):"price"===n||"levelid"===n?wx.navigateTo({url:"/tool-package/pages/filter/index?".concat(n,"=").concat(a,"&fueltypedetail=4,5,6&chooseNumber=3")}):wx.navigateTo({url:"/tool-package/pages/filter/index?".concat(n,"=").concat(a,"&fueltypedetail=4,5,6&chooseNumber=4")}):wx.navigateTo({url:"/tool-package/pages/filter/index?".concat(n,"=").concat(a,"&fueltypedetail=4,5,6&chooseNumber=5")})}),300),topicItemTap:(0,r.default)((function(t){var e=t.currentTarget.dataset.item,a=e.type,n=e.brandid;if("upbhot"===a)return getApp().ah_stat().Event.stat("evt","click","auto_link_enter_click",{linkid:"4|127|1837|0|206129|305525",brandid:n}),void getApp().inquiry({linkid:"4|127|1837|0|206129|305525",windowType:2,brandid:n})}),350),tapBrandItem:(0,r.default)((function(t){var e=t.currentTarget.dataset,a=e.id,n=e.name,r=e.logo;getApp().ah_stat().Event.stat("evt","click","selection_list","新能源找车-品牌列表-".concat(n)),wx.navigateTo({url:"/car-package/pages/brand/index?selectPage=evcar&id=".concat(a,"&name=").concat(n,"&logo=").concat(r)})}),300)}});
},{isPage:false,isComponent:true,currentFile:'pages/index/ev-car/index.js'});require("pages/index/ev-car/index.js");