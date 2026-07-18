$gwx_XC_73=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_73 || [];
function gz$gwx_XC_73_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_73_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_73_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_73_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'list']],[3,'length']])
Z([3,'resource resource-default'])
Z([3,'bannerBox'])
Z([[2,'>'],[[6],[[7],[3,'list']],[3,'length']],[1,1]])
Z([[2,'==='],[[6],[[7],[3,'list']],[3,'length']],[1,1]])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_73_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_73_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_73=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_73=true;
var x=['./component/resources-banner/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_73_1()
var c9Q=_v()
_(r,c9Q)
if(_oz(z,0,e,s,gg)){c9Q.wxVkey=1
var o0Q=_mz(z,'view',['class',1,'id',1],[],e,s,gg)
var lAR=_v()
_(o0Q,lAR)
if(_oz(z,3,e,s,gg)){lAR.wxVkey=1
}
var aBR=_v()
_(o0Q,aBR)
if(_oz(z,4,e,s,gg)){aBR.wxVkey=1
}
lAR.wxXCkey=1
aBR.wxXCkey=1
_(c9Q,o0Q)
}
c9Q.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_73";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_73();	if (__vd_version_info__.delayedGwx) __wxAppCode__['component/resources-banner/index.wxml'] = [$gwx_XC_73, './component/resources-banner/index.wxml'];else __wxAppCode__['component/resources-banner/index.wxml'] = $gwx_XC_73( './component/resources-banner/index.wxml' );
	;__wxRoute = "component/resources-banner/index";__wxRouteBegin = true;__wxAppCurrentFile__="component/resources-banner/index.js";define("component/resources-banner/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/toConsumableArray"),t=require("../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../@babel/runtime/helpers/asyncToGenerator"),a=o(require("../../service/location.js")),n=o(require("../../utils/debounce.js")),i=o(require("../../utils/util.js")),s=require("../../service/handleAdData.js");function o(e){return e&&e.__esModule?e:{default:e}}Component({properties:{city:{type:Boolean,value:!0},keyWord:String,psId:{type:Number,value:0},placeId:{type:Number,value:0},clientType:{type:Number,value:0},takeCount:{type:Number,value:3},cityId:{type:Number,value:0,observer:function(e,t){if(this.data.city&&e){if(e===this.data.currentCityId)return;this.data.currentCityId=e,this.getBaseSweet()}}},brandId:{type:Number,value:0},seriesId:{type:Number,value:0},specId:{type:Number,value:0}},data:{currentCityId:0,list:[],current:0,bannerShow:!1,autoPlay:!1},lifetimes:{attached:function(e){var t=this;this.data.city||a.default.getArea().then((function(e){t.getBaseSweet(e.cityid)}))},detached:function(){this.__renderAutoPlay&&clearTimeout(this.__renderAutoPlay),this.__observeById&&this.__observeById.disconnect()}},pageLifetimes:{show:function(e){this.__pageHide&&this.setData({autoPlay:!0})},hide:function(e){this.data.autoPlay&&(this.__pageHide=!0,this.setData({autoPlay:!1}))}},methods:{swiperChange:function(e){var t=e.detail.current,r=this.data,a=r.clientType,n=r.placeId,i=r.list;if(i.length){var s=i[t];if(this.setData({current:t}),s.isBusiness)return s.pvurls&&s.pvurls.length&&getApp().businesReport(s.pvurls),void getApp().AH_STAT.Event.stat("evt","show",s.ShowPoint);a&&s.ShowPoint&&getApp().AH_STAT.Event.stat("evt","show",s.ShowPoint,s.SweetName),n&&s.show&&getApp().AH_STAT.Event.stat("evt","show",s.show,s.adName)}},clickItem:(0,n.default)((function(e){var t=this.data.placeId,r=e.currentTarget.dataset.item;return r.isBusiness?(r.clickurls&&r.clickurls.length&&getApp().businesReport(r.clickurls,"click"),getApp().AH_STAT.Event.stat("evt","click",r.reportPoint),void i.default.sweetJumpToNext(r)):t?(r.click&&getApp().AH_STAT.Event.stat("evt","click",r.click,r.adName),void(0,s.operationItem)(r)):(r.reportPoint&&getApp().AH_STAT.Event.stat("evt","click",r.reportPoint,r.SweetName),void i.default.sweetJumpToNext(r))}),300),getBaseSweet:function(){var e=arguments,a=this;return r(t().mark((function r(){var n,i,o,c,u,d;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(n=e.length>0&&void 0!==e[0]?e[0]:0,i=a.data,o=i.psId,c=i.keyWord,u=[],!o){t.next=8;break}return t.next=6,(0,s.getAdByBusiness)({psids:o,keyWord:c||""});case 6:d=t.sent,u=d[o]?[d[o]]:[];case 8:a.data.placeId&&a.getSweetByPlaceId(n,u),a.data.clientType&&a.getSweetByClientType(n,u);case 10:case"end":return t.stop()}}),r)})))()},getSweetByClientType:function(a,n){var i=this;return r(t().mark((function r(){var o,c,u,d,l,p;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return o=i.data,c=o.cityId,u=o.clientType,d={cityid:c||a,province:"".concat((c||a).toString().substring(0,3),"000"),clientType:u},t.next=4,(0,s.getPlainSweetByManager)(d);case 4:l=t.sent,i.triggerEvent(l.length?"load":"error"),p=JSON.parse(JSON.stringify(l));try{n.length&&(l.length>2?p.splice(2,0,n[0]):p=[].concat(e(l),e(n)))}catch(e){}i.setData({list:p,current:0},(function(){setTimeout((function(){i.observerBannerShow()}),600)}));case 9:case"end":return t.stop()}}),r)})))()},getSweetByPlaceId:function(a,n){var i=this;return r(t().mark((function r(){var o,c,u,d,l,p,h,v,y,g;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return o=i.data,c=o.placeId,u=o.takeCount,d=o.cityId,l=o.brandId,p=o.seriesId,h=o.specId,v={place_id:c,take_count:u},(d||a)&&(v.city_id=d||a,v.city_id=-1===v.city_id?0:v.city_id),l&&(v.brand_id=l),p&&(v.series_id=p),h&&(v.spec_id=h),t.next=8,(0,s.getAdByManager)(v);case 8:y=t.sent,i.triggerEvent(y.length?"load":"error"),g=JSON.parse(JSON.stringify(y));try{n.length&&(y.length>2?g.splice(2,0,n[0]):g=[].concat(e(y),e(n)))}catch(e){}i.setData({list:g,current:0},(function(){setTimeout((function(){i.observerBannerShow()}),600)}));case 13:case"end":return t.stop()}}),r)})))()},observerBannerShow:function(){var e=this;this.data.list.length&&(this.__observeById=this.createIntersectionObserver({thresholds:[0]}),this.__observeById.relativeToViewport({top:-64,bottom:-64}).observe("#bannerBox",(function(t){e.data.bannerShow=!e.data.bannerShow,e.renderBannerAuto()})))},renderBannerAuto:function(){var e=this;this.__renderAutoPlay&&clearTimeout(this.__renderAutoPlay),this.__renderAutoPlay=setTimeout((function(){e.data.bannerShow&&e.swiperChange({detail:{current:e.data.current}}),e.setData({autoPlay:e.data.bannerShow})}),500)}}});
},{isPage:false,isComponent:true,currentFile:'component/resources-banner/index.js'});require("component/resources-banner/index.js");