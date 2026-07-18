$gwx0_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_0 || [];
function gz$gwx0_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[7],[3,'isHide']]])
Z([3,'home-ev-cards ev-section athmFlex athmFlexJCB'])
Z([[6],[[7],[3,'swiperList']],[3,'length']])
Z([[6],[[7],[3,'brandList']],[3,'length']])
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_0=true;
var x=['./comp-package/home-ev-cards/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_0_1()
var oB=_v()
_(r,oB)
if(_oz(z,0,e,s,gg)){oB.wxVkey=1
var xC=_n('view')
_rz(z,xC,'class',1,e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,2,e,s,gg)){oD.wxVkey=1
}
var fE=_v()
_(xC,fE)
if(_oz(z,3,e,s,gg)){fE.wxVkey=1
}
oD.wxXCkey=1
fE.wxXCkey=1
_(oB,xC)
}
oB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['comp-package/home-ev-cards/index.wxml'] = [$gwx0_XC_0, './comp-package/home-ev-cards/index.wxml'];else __wxAppCode__['comp-package/home-ev-cards/index.wxml'] = $gwx0_XC_0( './comp-package/home-ev-cards/index.wxml' );
	;__wxRoute = "comp-package/home-ev-cards/index";__wxRouteBegin = true;__wxAppCurrentFile__="comp-package/home-ev-cards/index.js";define("comp-package/home-ev-cards/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/objectSpread2"),t=require("../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../@babel/runtime/helpers/asyncToGenerator"),a=c(require("../../service/location.js")),i=c(require("../../requests/request.js")),n=c(require("../../utils/debounce.js")),s=require("../../service/getSetting.js"),o=c(require("../../service/user.js"));function c(e){return e&&e.__esModule?e:{default:e}}var u="4|127|1837|0|206302|305862";Component({options:{pureDataPattern:/^_/},properties:{refreshNumber:{type:Number,value:0,observer:function(e,t){if(e&&e!==t){if(!this.data.__compReady)return void console.warn("组件未准备完毕");if(!this.data.__compLoaded)return void console.warn("组件数据未加载完毕");if(!this.data.__compShow)return;this.getCompInfo()}}}},data:{__compShow:!1,__compReady:!1,__compLoaded:!1,__observerCard:null,__refreshSwitch:!1,isHide:!1,swiperList:[],current:0,brandList:[],filterList:[{name:"5-8万",path:"/tool-package/pages/filter/index?price=5_8&fueltypedetail=4,5,6&chooseNumber=3"},{name:"SUV",path:"/tool-package/pages/filter/index?levelid=16,17,18,19,20&fueltypedetail=4,5,6&chooseNumber=3"},{name:"纯电动",path:"/tool-package/pages/filter/index?fueltypedetail=4&chooseNumber=1"}]},lifetimes:{ready:function(){this.data.__compReady=!0,this.getCompInfo()},detached:function(){this.data.__observerCard&&this.data.__observerCard.disconnect()}},methods:{swiperChange:function(e){var t=this,r=e.detail.current;this.setData({current:r},(function(){t.seriesWrapperShow()}))},handleSeriesClick:(0,n.default)((function(e){var t=e.currentTarget.dataset,r=t.index,a=t.idx,i=this.data.swiperList[r][a];getApp().AH_STAT.Event.stat("evt","click","autowx_evchannel_recommend_car_click",{position:i.position,seriesid:i.seriesid}),wx.navigateTo({url:"/car-package/pages/series/index?seriesid=".concat(i.seriesid)})}),300),handleInquiryClick:(0,n.default)((function(e){var t=e.currentTarget.dataset,r=t.index,a=t.idx,i=this.data.swiperList[r][a];getApp().AH_STAT.Event.stat("evt","click","auto_link_enter_click",{seriesid:i.seriesid,position:i.position,linkid:u}),getApp().inquiry({linkid:u,seriesid:i.seriesid})}),300),handleBrandMoreClick:(0,n.default)((function(){getApp().AH_STAT.Event.stat("evt","click","autowx_evchannel_brand_more_click"),wx.navigateTo({url:"/pages/evcar/index"})}),300),handleBrandClick:(0,n.default)((function(e){var t=e.currentTarget.dataset.index,r=this.data.brandList[t];getApp().AH_STAT.Event.stat("evt","click","autowx_evchannel_brand_brand_click",{position:t+1,brandid:r.id}),wx.navigateTo({url:"/car-package/pages/brand/index?brandid=".concat(r.id,"&brandname=").concat(encodeURIComponent(r.name))})}),300),handleFilterClick:(0,n.default)((function(e){var t="更多条件",r="/tool-package/pages/filter/index",a=e.currentTarget.dataset.index;if(parseInt(a)<99){var i=this.data.filterList[a];t=i.name,r=i.path}getApp().AH_STAT.Event.stat("evt","click","autowx_evchannel_require_require_click",{name:t}),wx.navigateTo({url:r})}),300),getCompInfo:function(){var e=this;return r(t().mark((function r(){var i,n,s,o;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return e.data.__compLoaded=!1,t.next=3,a.default.getArea();case 3:return i=t.sent,t.next=6,e.getSeries(i.cityid);case 6:return t.next=8,e.getBrands(i.cityid);case 8:if(e.data.__compLoaded=!0,n=e.data,s=n.swiperList,o=n.brandList,0!==s.length&&0!==o.length){t.next=14;break}return console.error("获取数据失败"),e.setData({isHide:!0}),t.abrupt("return");case 14:getApp().AH_STAT.Event.stat("evt","show","autowx_evchannel_recommend_car_show"),getApp().AH_STAT.Event.stat("evt","show","autowx_evchannel_require_require_show"),getApp().AH_STAT.Event.stat("evt","show","autowx_evchannel_brand_brands_show"),e.observerCompShow();case 18:case"end":return t.stop()}}),r)})))()},getSeries:function(a){var n=this;return r(t().mark((function r(){var c,u,d,p,l,h,_;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(c=[],!n.data.swiperList.length){t.next=6;break}if(!n.data.__refreshSwitch){t.next=4;break}return t.abrupt("return");case 4:n.data.__refreshSwitch=!0,u=setTimeout((function(){n.data.__refreshSwitch=!1,clearTimeout(u)}),1e3);case 6:return t.prev=6,t.next=9,(0,s.getSettingsStatus)();case 9:return d=t.sent,p=wx.getStorageSync("com.autohome.wxapp.uuid"),l=o.default.getUser()?o.default.getUser().userid:0,d||(l=0,p="autohome_".concat(p)),h={appkey:getApp().globalData.statAppKey,newenergy:!0,limit:20,userid:l,cityid:a,uuid:p},t.next=16,i.default.getEvCarLikeList({data:h});case 16:if(!(_=t.sent).returncode){t.next=19;break}throw _;case 19:c=_.result.splice(0,9).map((function(t,r){var a=t.minprice?"".concat((t.minprice/1e4).toFixed(2),"万起"):"暂无报价";return e(e({},t),{},{position:r,price:a})})).reduce((function(e,t,r,a){return r%3==0&&e.push(a.slice(r,r+3)),e}),[]),t.next=25;break;case 22:t.prev=22,t.t0=t.catch(6),console.log(t.t0);case 25:if(c.length){t.next=27;break}return t.abrupt("return");case 27:n.data.swiperList=c,n.setData({current:0,swiperList:c},(function(){n.seriesWrapperShow()}));case 29:case"end":return t.stop()}}),r,null,[[6,22]])})))()},getBrands:function(e){var a=this;return r(t().mark((function r(){var n,c,u,d,p,l;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return n=[],t.prev=1,t.next=4,(0,s.getSettingsStatus)();case 4:return c=t.sent,u=wx.getStorageSync("com.autohome.wxapp.uuid"),d=o.default.getUser()?o.default.getUser().userid:0,c||(d=0,u="autohome_".concat(u)),p={appkey:getApp().globalData.statAppKey,cityid:e,userid:d,uuid:u},t.next=11,i.default.getEvCarHotBrand({data:p});case 11:0===(l=t.sent).returncode&&(n=l.result.splice(0,3)),t.next=18;break;case 15:t.prev=15,t.t0=t.catch(1),console.log(t.t0);case 18:if(n.length){t.next=20;break}return t.abrupt("return");case 20:a.data.brandList=n,a.setData({brandList:n});case 22:case"end":return t.stop()}}),r,null,[[1,15]])})))()},seriesWrapperShow:function(){var e=this.data;(e.swiperList[e.current]||[]).map((function(e){getApp().AH_STAT.Event.stat("evt","show","auto_link_enter_show",{seriesid:e.seriesid,position:e.position,linkid:u})}))},observerCompShow:function(){var e=this;this.data.__observerCard&&this.data.__observerCard.disconnect(),this.data.__observerCard=this.createIntersectionObserver(this),this.data.__observerCard.relativeToViewport({top:0,bottom:-80}).observe(".home-ev-cards",(function(t){e.data.__compShow=!1,0!=t.intersectionRatio&&(e.data.__compShow=!0)}))}}});
},{isPage:false,isComponent:true,currentFile:'comp-package/home-ev-cards/index.js'});require("comp-package/home-ev-cards/index.js");