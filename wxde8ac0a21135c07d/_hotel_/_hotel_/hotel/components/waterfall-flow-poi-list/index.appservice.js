$gwx35_XC_71=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx35_XC_71 || [];
function gz$gwx35_XC_71_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx35_XC_71_1)return __WXML_GLOBAL__.ops_cached.$gwx35_XC_71_1
__WXML_GLOBAL__.ops_cached.$gwx35_XC_71_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'recommend-poi-list'])
Z(z[0])
Z([3,'poi-items-left'])
Z([3,'waterfall-left'])
Z([3,'index'])
Z([3,'poi'])
Z([[7],[3,'leftPoiList']])
Z(z[4])
Z([3,'reportMV'])
Z([[8],'bottom',[[2,'-'],[[7],[3,'bottomHeight']]]])
Z([[9],[[8],'index',[[7],[3,'index']]],[[8],'isLeft',[1,true]]])
Z([[2,'?:'],[[7],[3,'hasAdsCollection']],[[2,'+'],[[2,'*'],[1,2],[[7],[3,'index']]],[1,2]],[[2,'+'],[[2,'*'],[1,2],[[7],[3,'index']]],[1,1]]])
Z([[2,'?:'],[[2,'==='],[[7],[3,'envVersion']],[1,'release']],[1,'product'],[1,'beta']])
Z([a,[3,'openid\x3d'],[[7],[3,'openId']]])
Z([[2,'?:'],[[2,'&&'],[[6],[[7],[3,'poi']],[3,'adsInfo']],[[6],[[6],[[7],[3,'poi']],[3,'adsInfo']],[3,'feedback']]],[[6],[[6],[[7],[3,'poi']],[3,'adsInfo']],[3,'feedback']],[1,'']])
Z([3,'pages/poi/pages/index/index'])
Z([1,'meituan'])
Z([[2,'==='],[[6],[[7],[3,'poi']],[3,'showType']],[1,'hotel']])
Z([3,'clickGoToPoi'])
Z([3,'clickShowPriceDetail'])
Z([[2,'?:'],[[7],[3,'hasAdsCollection']],[[2,'+'],[[2,'*'],[1,2],[[7],[3,'index']]],[1,1]],[[2,'*'],[1,2],[[7],[3,'index']]]])
Z([[7],[3,'poi']])
Z([[2,'==='],[[6],[[7],[3,'poi']],[3,'type']],[1,5]])
Z([3,'clickGoToUgc'])
Z(z[21])
Z(z[4])
Z(z[5])
Z([[7],[3,'rightPoiList']])
Z(z[4])
Z(z[8])
Z(z[9])
Z([[8],'index',[[7],[3,'index']]])
Z([[2,'?:'],[[7],[3,'hasAdsCollection']],[[2,'+'],[[2,'*'],[1,2],[[7],[3,'index']]],[1,1]],[[2,'+'],[[2,'*'],[1,2],[[7],[3,'index']]],[1,2]]])
Z(z[12])
Z([a,z[13][1],z[13][2]])
Z(z[14])
Z(z[15])
Z(z[16])
Z(z[17])
Z(z[18])
Z(z[19])
Z([[2,'?:'],[[7],[3,'hasAdsCollection']],[[2,'*'],[1,2],[[7],[3,'index']]],[[2,'+'],[[2,'*'],[1,2],[[7],[3,'index']]],[1,1]]])
Z(z[21])
Z(z[22])
Z(z[23])
Z(z[21])
Z([[2,'&&'],[[6],[[7],[3,'poiList']],[3,'length']],[[2,'!'],[[7],[3,'isPoiRecommendHasMore']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx35_XC_71_1);return __WXML_GLOBAL__.ops_cached.$gwx35_XC_71_1
}
__WXML_GLOBAL__.ops_set.$gwx35_XC_71=z;
__WXML_GLOBAL__.ops_init.$gwx35_XC_71=true;
var x=['./hotel/components/waterfall-flow-poi-list/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx35_XC_71_1()
var cXY=_n('view')
var oZY=_mz(z,'view',['class',0,'id',1],[],e,s,gg)
var c1Y=_mz(z,'view',['class',2,'id',1],[],e,s,gg)
var o2Y=_n('slot')
_(c1Y,o2Y)
var l3Y=_v()
_(c1Y,l3Y)
var a4Y=function(e6Y,t5Y,b7Y,gg){
var x9Y=_mz(z,'view-mv',['bind:reportMV',8,'margins',1,'mvData',2],[],e6Y,t5Y,gg)
var fAZ=_mz(z,'midas',['adidx',11,'env',1,'extra',2,'feedback',3,'jumpLink',4,'serverType',5],[],e6Y,t5Y,gg)
var cBZ=_v()
_(fAZ,cBZ)
if(_oz(z,17,e6Y,t5Y,gg)){cBZ.wxVkey=1
var hCZ=_mz(z,'poi',['bind:clickGoToPoi',18,'bind:clickShowPriceDetail',1,'index',2,'poi',3],[],e6Y,t5Y,gg)
_(cBZ,hCZ)
}
cBZ.wxXCkey=1
cBZ.wxXCkey=3
_(x9Y,fAZ)
var o0Y=_v()
_(x9Y,o0Y)
if(_oz(z,22,e6Y,t5Y,gg)){o0Y.wxVkey=1
var oDZ=_mz(z,'travel-guide',['bind:tapTravelGuideItem',23,'travelGuideInfo',1],[],e6Y,t5Y,gg)
_(o0Y,oDZ)
}
o0Y.wxXCkey=1
o0Y.wxXCkey=3
_(b7Y,x9Y)
return b7Y
}
l3Y.wxXCkey=4
_2z(z,6,a4Y,e,s,gg,l3Y,'poi','index','index')
_(oZY,c1Y)
var cEZ=_v()
_(oZY,cEZ)
var oFZ=function(aHZ,lGZ,tIZ,gg){
var bKZ=_mz(z,'view-mv',['bind:reportMV',29,'margins',1,'mvData',2],[],aHZ,lGZ,gg)
var xMZ=_mz(z,'midas',['adidx',32,'env',1,'extra',2,'feedback',3,'jumpLink',4,'serverType',5],[],aHZ,lGZ,gg)
var oNZ=_v()
_(xMZ,oNZ)
if(_oz(z,38,aHZ,lGZ,gg)){oNZ.wxVkey=1
var fOZ=_mz(z,'poi',['bind:clickGoToPoi',39,'bind:clickShowPriceDetail',1,'index',2,'poi',3],[],aHZ,lGZ,gg)
_(oNZ,fOZ)
}
oNZ.wxXCkey=1
oNZ.wxXCkey=3
_(bKZ,xMZ)
var oLZ=_v()
_(bKZ,oLZ)
if(_oz(z,43,aHZ,lGZ,gg)){oLZ.wxVkey=1
var cPZ=_mz(z,'travel-guide',['bind:tapTravelGuideItem',44,'travelGuideInfo',1],[],aHZ,lGZ,gg)
_(oLZ,cPZ)
}
oLZ.wxXCkey=1
oLZ.wxXCkey=3
_(tIZ,bKZ)
return tIZ
}
cEZ.wxXCkey=4
_2z(z,27,oFZ,e,s,gg,cEZ,'poi','index','index')
_(cXY,oZY)
var hYY=_v()
_(cXY,hYY)
if(_oz(z,46,e,s,gg)){hYY.wxVkey=1
}
hYY.wxXCkey=1
_(r,cXY)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx35_XC_71";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx35_XC_71();	if (__vd_version_info__.delayedGwx) __wxAppCode__['hotel/components/waterfall-flow-poi-list/index.wxml'] = [$gwx35_XC_71, './hotel/components/waterfall-flow-poi-list/index.wxml'];else __wxAppCode__['hotel/components/waterfall-flow-poi-list/index.wxml'] = $gwx35_XC_71( './hotel/components/waterfall-flow-poi-list/index.wxml' );
	;__wxRoute = "hotel/components/waterfall-flow-poi-list/index";__wxRouteBegin = true;__wxAppCurrentFile__="hotel/components/waterfall-flow-poi-list/index.js";define("hotel/components/waterfall-flow-poi-list/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t,r,n,i=require("../../../@babel/runtime/helpers/regeneratorRuntime"),o=(require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("hotel",{privacyMode:!0}),require("../../npm/regenerator-runtime/runtime.js"),require("../../npm/@nibfe/hotel-mini-programs-nifty/dist/nifty.esm-bundler.js")),a=require("../../npm/@nibfe/hotel-mini-programs-sdk/dist/sdk.esm-bundler.js");function s(e,t){var r=Object.keys(e);if(Object.getOwnPropertySymbols){var n=Object.getOwnPropertySymbols(e);t&&(n=n.filter((function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable}))),r.push.apply(r,n)}return r}function c(e){for(var t=1;t<arguments.length;t++){var r=null!=arguments[t]?arguments[t]:{};t%2?s(Object(r),!0).forEach((function(t){u(e,t,r[t])})):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(r)):s(Object(r)).forEach((function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(r,t))}))}return e}function u(e,t,r){return t in e?Object.defineProperty(e,t,{value:r,enumerable:!0,configurable:!0,writable:!0}):e[t]=r,e}function l(e,t,r,n,i,o,a){try{var s=e[o](a),c=s.value}catch(e){return void r(e)}s.done?t(c):Promise.resolve(c).then(n,i)}function f(e){return function(){var t=this,r=arguments;return new Promise((function(n,i){var o=e.apply(t,r);function a(e){l(o,n,i,a,s,"next",e)}function s(e){l(o,n,i,a,s,"throw",e)}a(void 0)}))}}Component({properties:{isPoiRecommendHasMore:{type:Boolean,defualt:!1},poiList:{type:Array,observer:function(e){e&&e.length&&this.setPoiList(e)}},bottomHeight:{type:Number,default:0},hasAdsCollection:{type:Boolean,default:!1}},data:{leftPoiList:[],rightPoiList:[],openId:null===(e=(0,a.getLoginGlobalData)())||void 0===e?void 0:e.openId,envVersion:"WX"===o.Nifty.Core.env.getEnv().appEnv?null===(t=o.Nifty.Core.wx)||void 0===t||null===(r=t.getAccountInfoSync())||void 0===r||null===(n=r.miniProgram)||void 0===n?void 0:n.envVersion:"",supportRevertInWxml:"swan"!==o.Nifty.Core.env.getEnv().miniAppEnv},ready:function(){this.leftHeight=0,this.rightHeight=0},methods:{setPoiList:function(e){var t=this;return f(i().mark((function r(){var n,o,a,s,u,l,h,g,p,d;return i().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:if(n=[],o=[],a=2,!(e.length<=a)){r.next=5;break}return t.renderPoiList(e),r.abrupt("return");case 5:s=t.state||{},u=s.leftPoiList,l=void 0===u?[]:u,h=s.rightPoiList,g=void 0===h?[]:h,p=l.length+g.length,d=t.data.hasAdsCollection?1:0,e.slice(0,e.length-a).forEach((function(e,t){t%2===d?n.push(c({},e,{recommendIndex:p+t})):o.push(c({},e,{recommendIndex:p+t}))})),t.setData({leftPoiList:t.data.leftPoiList.concat(n),rightPoiList:t.data.rightPoiList.concat(o)},f(i().mark((function r(){return i().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return r.next=2,t.setWaterfallLeftHeight();case 2:return r.next=4,t.setWaterfallRightHeight();case 4:return r.next=6,t.setWaterfallFlowPoiHeight();case 6:t.renderPoiList(e.slice(e.length-a));case 7:case"end":return r.stop()}}),r)}))));case 10:case"end":return r.stop()}}),r)})))()},setWaterfallLeftHeight:function(){var e=this;return f(i().mark((function t(){var r;return i().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,o.Nifty.Core.helper.getSelectQueryBySelector(e,"#waterfall-left",20);case 2:return r=t.sent,e.leftHeight=r&&r.height||0,t.abrupt("return",e.leftHeight);case 5:case"end":return t.stop()}}),t)})))()},setWaterfallRightHeight:function(){var e=this;return f(i().mark((function t(){var r;return i().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,o.Nifty.Core.helper.getSelectQueryBySelector(e,"#waterfall-right",20);case 2:return r=t.sent,e.rightHeight=r&&r.height||0,t.abrupt("return",e.rightHeight);case 5:case"end":return t.stop()}}),t)})))()},renderPoiList:function(e){var t=this;return f(i().mark((function r(){var n,o,a,s,u;return i().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:if(n=e.shift(),o=t.data,a=o.leftPoiList,s=o.rightPoiList,u=a.length+s.length,n){r.next=8;break}return r.next=6,t.setWaterfallFlowPoiHeight();case 6:return t.triggerEvent("waterfallFlowPoiLoadingComplete"),r.abrupt("return");case 8:t.leftHeight<=t.rightHeight?t.setData({leftPoiList:a.concat(c({},n,{recommendIndex:u}))},f(i().mark((function r(){return i().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return r.next=2,t.setWaterfallLeftHeight();case 2:t.renderPoiList(e);case 3:case"end":return r.stop()}}),r)})))):t.setData({rightPoiList:s.concat(c({},n,{recommendIndex:u}))},f(i().mark((function r(){return i().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return r.next=2,t.setWaterfallRightHeight();case 2:t.renderPoiList(e);case 3:case"end":return r.stop()}}),r)}))));case 9:case"end":return r.stop()}}),r)})))()},setWaterfallFlowPoiHeight:function(){var e=this;return f(i().mark((function t(){var r,n,a,s,c;return i().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,o.Nifty.Core.helper.getSelectQueryBySelector(e,"#recommend-poi-list",20);case 2:if(t.t0=t.sent,t.t0){t.next=5;break}t.t0={};case 5:r=t.t0,n=r.height,a=void 0===n?0:n,s=r.top,c=void 0===s?0:s,e.triggerEvent("setWaterfallFlowPoiHeight",{height:a,top:c});case 11:case"end":return t.stop()}}),t)})))()},clickGoToPoi:function(e){this.triggerEvent("clickGoToPoi",e.detail)},clickShowPriceDetail:function(e){this.triggerEvent("clickShowDetail",c({},e.detail))},reportMV:function(e){var t=e.detail,r=t.isLeft,n=t.index;r?this.triggerEvent("reportPoiMV",this.data.leftPoiList[n]):this.triggerEvent("reportPoiMV",this.data.rightPoiList[n])},clickGoToUgc:function(e){this.triggerEvent("clickGoToUgc",e.detail)}}});
},{isPage:false,isComponent:true,currentFile:'hotel/components/waterfall-flow-poi-list/index.js'});require("hotel/components/waterfall-flow-poi-list/index.js");