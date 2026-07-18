$gwx46_XC_24=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx46_XC_24 || [];
function gz$gwx46_XC_24_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx46_XC_24_1)return __WXML_GLOBAL__.ops_cached.$gwx46_XC_24_1
__WXML_GLOBAL__.ops_cached.$gwx46_XC_24_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'position: relative;'],[[7],[3,'customStyle']],[3,';'],[[7],[3,'painterStyle']]])
Z([[2,'!'],[[7],[3,'use2D']]])
Z([[7],[3,'use2D']])
})(__WXML_GLOBAL__.ops_cached.$gwx46_XC_24_1);return __WXML_GLOBAL__.ops_cached.$gwx46_XC_24_1
}
__WXML_GLOBAL__.ops_set.$gwx46_XC_24=z;
__WXML_GLOBAL__.ops_init.$gwx46_XC_24=true;
var x=['./pepper/components/painter/painter.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx46_XC_24_1()
var lMM=_n('view')
_rz(z,lMM,'style',0,e,s,gg)
var aNM=_v()
_(lMM,aNM)
if(_oz(z,1,e,s,gg)){aNM.wxVkey=1
}
var tOM=_v()
_(lMM,tOM)
if(_oz(z,2,e,s,gg)){tOM.wxVkey=1
}
aNM.wxXCkey=1
tOM.wxXCkey=1
_(r,lMM)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx46_XC_24";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx46_XC_24();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pepper/components/painter/painter.wxml'] = [$gwx46_XC_24, './pepper/components/painter/painter.wxml'];else __wxAppCode__['pepper/components/painter/painter.wxml'] = $gwx46_XC_24( './pepper/components/painter/painter.wxml' );
	;__wxRoute = "pepper/components/painter/painter";__wxRouteBegin = true;__wxAppCurrentFile__="pepper/components/painter/painter.js";define("pepper/components/painter/painter.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../@babel/runtime/helpers/slicedToArray"),r=require("../../../@babel/runtime/helpers/createForOfIteratorHelper"),n=require("../../../@babel/runtime/helpers/regeneratorRuntime"),i=require("../../../@babel/runtime/helpers/asyncToGenerator"),o=e(require("./lib/pen")),a=e(require("./lib/downloader")),s=e(require("./lib/wx-canvas")),c=require("../../utils/pepperGetApp"),u=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("pepper",{privacyMode:!0}),h=require("./lib/calc"),l=require("./lib/util"),p=new a.default,d=null;function f(e,r,n){String.prototype.toPx=function(i,o){if("0"===this)return 0;var a=/-?[0-9]+(\.[0-9]+)?(rpx|px|%|$)/,s=function(t){var n=new RegExp(a).exec(t);if(!t||!n)return console.error("The size: ".concat(t," is illegal")),0;var i=n[2],s=parseFloat(t),c=0;return i&&"rpx"!==i?"px"===i?c=Math.round(s*(r||1)):"%"===i&&(c=Math.round(s*o/100)):c=Math.round(s*(e||.5)*(r||1)),c},c=/^calc\((.+)\)$/.exec(this);if(c&&c[1]){var u=c[1].replace(/([^\s\(\+\-\*\/]+)\.(left|right|bottom|top|width|height)/g,(function(e){var r=e.split("."),i=t(r,2),o=i[0],a=i[1];return n.viewRect[o][a]})).replace(new RegExp(a,"g"),s);return h(u)}return s(this)}}Component({canvasWidthInPx:0,canvasHeightInPx:0,canvasNode:null,paintCount:0,currentPalette:{},movingCache:{},outterDisabled:!1,isDisabled:!1,needClear:!1,errorView:null,properties:{use2D:{type:Boolean},customStyle:{type:String},customActionStyle:{type:Object},palette:{type:Object,observer:function(e,t){this.isNeedRefresh(e,t)&&(this.paintCount=0,this.startPaint())}},scaleRatio:{type:Number,value:1},widthPixels:{type:Number,value:0},dirty:{type:Boolean,value:!1},LRU:{type:Boolean,value:!0}},data:{picURL:"",showCanvas:!0,painterStyle:""},attached:function(){this.penCache={viewRect:{},textLines:{}}},methods:{isEmpty:function(e){for(var t in e)return!1;return!0},isNeedRefresh:function(e,t){return!(!e||this.isEmpty(e)||this.data.dirty&&l.equal(e,t))},touchedView:{},findedIndex:-1,startX:0,startY:0,startH:0,startW:0,isScale:!1,startTimeStamp:0,hasMove:!1,initScreenK:function(){if(d||(d=(0,c.getPepperApp)()),!(d&&d.systemInfo&&d.systemInfo.screenWidth))try{d.systemInfo=u.getSystemInfoSync()}catch(e){return void console.error("Painter get system info failed, ".concat(JSON.stringify(e)))}this.screenK=.5,d&&d.systemInfo&&d.systemInfo.screenWidth&&(this.screenK=d.systemInfo.screenWidth/750),f(this.screenK,this.properties.scaleRatio,this.penCache)},startPaint:function(){var e=this;this.initScreenK(),this.downloadImages(this.properties.palette).then(function(){var t=i(n().mark((function t(r){var i,a,s,c;return n().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(r.views=r.views.filter((function(e){return!e.isDownFail})),i=r.width,a=r.height,i&&a){t.next=5;break}return console.error("You should set width and height correctly for painter, width: ".concat(i,", height: ").concat(a)),t.abrupt("return");case 5:if(s=!1,i.toPx()!==e.canvasWidthInPx&&(e.canvasWidthInPx=i.toPx(),s=e.properties.use2D),e.properties.widthPixels&&(f(e.screenK,e.properties.widthPixels/e.canvasWidthInPx,e.penCache),e.canvasWidthInPx=e.properties.widthPixels),e.canvasHeightInPx!==a.toPx()&&(e.canvasHeightInPx=a.toPx(),s=s||e.properties.use2D),e.setData({photoStyle:"width:".concat(e.canvasWidthInPx,"px;height:").concat(e.canvasHeightInPx,"px;")}),e.photoContext){t.next=14;break}return t.next=13,e.getCanvasContext(e.properties.use2D,"photo");case 13:e.photoContext=t.sent;case 14:s&&(c=d.systemInfo.pixelRatio,e.photoContext.width=e.canvasWidthInPx*c,e.photoContext.height=e.canvasHeightInPx*c,e.photoContext.scale(c,c)),new o.default(e.photoContext,r,e.penCache).paint((function(){e.saveImgToLocal()})),f(e.screenK,e.properties.scaleRatio,e.penCache);case 17:case"end":return t.stop()}}),t)})));return function(e){return t.apply(this,arguments)}}()).catch((function(t){e.renderError(t)}))},downloadImages:function(e){var t=this;return new Promise((function(n,i){var o=0,a=0,s=JSON.parse(JSON.stringify(e));if(s.background&&(o++,p.download(s.background,t.properties.LRU).then((function(e){s.background=e,a++,o===a&&n(s)}),(function(){a++,o===a&&n(s)}))),s.views){var c,h=r(s.views);try{var l=function(){var e=c.value;e&&"image"===e.type&&e.url&&(o++,p.download(e.url,t.properties.LRU,void 0===e.isCache||e.isCache).then((function(r){e.originUrl=e.url,e.url=r,u.getImageInfo({src:r,success:function(r){if(e.sWidth=r.width,e.sHeight=r.height,!r.width||r.width<=0){e.isDownFail=!0,p.removeCacheKey(e.originUrl);var n="getImageInfo ".concat(e.originUrl," width info error");e.url="",e.isRequired&&(t.errorView=e,i(n))}},fail:function(r){e.isDownFail=!0;var n="getImageInfo ".concat(e.originUrl," failed, ").concat(JSON.stringify(r));e.url="",e.isRequired&&(t.errorView=e,i(n)),console.error(n)},complete:function(){a++,o===a&&n(s)}})}),(function(r){if(a++,e.url="",e.isDownFail=!0,e.isRequired)return t.errorView=e,i(r||new Error("".concat(e.url," img download failed")));o===a&&n(s)})))};for(h.s();!(c=h.n()).done;)l()}catch(e){h.e(e)}finally{h.f()}}0===o&&n(s)}))},saveImgToLocal:function(){var e=this,t=e.comp;setTimeout((function(){u.canvasToTempFilePath({canvasId:"photo",canvas:e.properties.use2D?e.canvasNode:null,destWidth:e.canvasWidthInPx*(d.systemInfo.pixelRatio/2),destHeight:e.canvasHeightInPx*(d.systemInfo.pixelRatio/2),fileType:"jpg",success:function(t){e.getImageInfo(t.tempFilePath)},fail:function(t){console.error("canvasToTempFilePath failed, ".concat(JSON.stringify(t))),e.renderError(t)}},t)}),300)},getCanvasContext:function(e,t){var r=this;return new Promise((function(n){if(e){u.createSelectorQuery().in(r).select("#".concat(t)).fields({node:!0,size:!0}).exec((function(e){r.canvasNode=e[0].node;var i=r.canvasNode.getContext("2d"),o=new s.default("2d",i,t,!0,r.canvasNode);n(o)}))}else{var i=r.comp,o=u.createCanvasContext(t,i);n(new s.default("mina",o,t,!0))}}))},getImageInfo:function(e){var t=this;u.getImageInfo({src:e,success:function(r){if(t.paintCount>5){var n="The result is always fault, even we tried ".concat(5," times");return console.error(n),void t.renderError(n)}Math.abs((r.width*t.canvasHeightInPx-t.canvasWidthInPx*r.height)/(r.height*t.canvasHeightInPx))<.01?(t.triggerEvent("imgOK",{path:e}),t.comp&&t.comp.triggerEvent&&t.comp.triggerEvent("imgOK",{path:e})):t.startPaint(),t.paintCount++},fail:function(e){console.error("getImageInfo failed, ".concat(JSON.stringify(e))),t.renderError(e)}})},renderError:function(e){var t,r=this.errorView;if(r&&(p.removeCacheKey(r.originUrl),"qr"===r.id&&"image"===r.type)){var n=this.properties.palette.views.findIndex((function(e){return e.id===r.id}));-1!==n&&(this.properties.palette.views[n]=((t=r).type="qrcode",t.isDownFail=!1,t.css.background="#fff",t))}this.triggerEvent("imgErr",{error:e,errorView:r}),this.comp&&this.comp.triggerEvent&&this.comp.triggerEvent("imgErr",{error:e,errorView:r}),this.errorView=null}}});
},{isPage:false,isComponent:true,currentFile:'pepper/components/painter/painter.js'});require("pepper/components/painter/painter.js");