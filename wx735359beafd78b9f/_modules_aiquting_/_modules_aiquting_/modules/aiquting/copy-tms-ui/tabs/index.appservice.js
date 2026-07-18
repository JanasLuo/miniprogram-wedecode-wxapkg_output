$gwx1_XC_26=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_26 || [];
function gz$gwx1_XC_26_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_26_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_26_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_26_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'tms-tabs-container '],[[2,'&&'],[[7],[3,'growHeight']],[1,'height-grow']]])
Z([3,'tabs-root'])
Z([3,'sticky-class'])
Z([[2,'!'],[[7],[3,'sticky']]])
Z([[7],[3,'offsetTop']])
Z([3,'onTouchCancel'])
Z([3,'onTouchEnd'])
Z([3,'onTouchMove'])
Z([3,'onTouchStart'])
Z([3,'content-body'])
Z([a,[3,'transform:translateX('],[[7],[3,'translateX']],[3,'px);transition-duration:'],[[7],[3,'duration']],[3,'ms;']])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_26_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_26_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_26=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_26=true;
var x=['./modules/aiquting/copy-tms-ui/tabs/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_26_1()
var oDF=_mz(z,'view',['class',0,'id',1],[],e,s,gg)
var xEF=_mz(z,'tms-sticky',['class',2,'disabled',1,'offsetTop',2],[],e,s,gg)
_(oDF,xEF)
var oFF=_mz(z,'view',['bind:touchcancel',5,'bind:touchend',1,'bind:touchmove',2,'bind:touchstart',3,'class',4,'style',5],[],e,s,gg)
var fGF=_n('slot')
_(oFF,fGF)
_(oDF,oFF)
_(r,oDF)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_26";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_26();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/aiquting/copy-tms-ui/tabs/index.wxml'] = [$gwx1_XC_26, './modules/aiquting/copy-tms-ui/tabs/index.wxml'];else __wxAppCode__['modules/aiquting/copy-tms-ui/tabs/index.wxml'] = $gwx1_XC_26( './modules/aiquting/copy-tms-ui/tabs/index.wxml' );
	;__wxRoute = "modules/aiquting/copy-tms-ui/tabs/index";__wxRouteBegin = true;__wxAppCurrentFile__="modules/aiquting/copy-tms-ui/tabs/index.js";define("modules/aiquting/copy-tms-ui/tabs/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t,e=require("../../../../@babel/runtime/helpers/slicedToArray"),n=require("../../../../@babel/runtime/helpers/toArray"),a=(t=require("../../../../@babel/runtime/regenerator"))&&t.__esModule?t:{default:t},r=require("../../../../@babel/runtime/helpers/asyncToGenerator"),i=require("../../../../@babel/runtime/helpers/toConsumableArray");var o="on-tab-change";Component({properties:{currentIndex:{type:Number,value:0},scrollThreshold:{type:Number,value:4},control:{type:Boolean,value:!1},touchScrollable:{type:Boolean,value:!0},scrollAnimation:{type:Boolean,value:!0},sticky:{type:Boolean,value:!1},offsetTop:{type:Number,value:0},widthShrink:{type:Boolean,value:!1},indicatorStyle:{type:String,value:""},growHeight:{type:Boolean,value:!0}},relations:{"./tab/index":{type:"child",linked:function(t){var e=this.data,n=e.tabs,a=e.innerIndex;t.setData({innerIndex:a,selfIndex:n.length}),this.children.push(t),this.setData({tabs:[].concat(i(n),[{title:t.data.title,index:this.children.length-1}])})},unlinked:function(t){this.children=this.children.filter((function(e){return e!==t})),this.setData({tabs:this.children.map((function(t,e){return{title:t.data.title,index:e}}))})}}},data:{tabs:[],innerIndex:0,translateX:0,titleX:800,indicatorX:0,cellWidth:0,portWidth:0,$deltaX:0,$startX:0,duration:500},created:function(){this.children=[]},attached:function(){this.updateTab()},methods:{onClickTab:function(t){var e=t.currentTarget.dataset.index;this.data.innerIndex!==e&&(this.triggerEvent(o,{index:e,type:"tapTab"}),this.data.control||this.setData({innerIndex:e}))},updateTitleStyle:function(t,e){var n={};n["tabs[".concat(t,"].style")]=e,this.setData(n)},updateTab:function(){var t=this;return r(a.default.mark((function e(){return a.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(!t.timer){e.next=2;break}return e.abrupt("return");case 2:t.timer=setTimeout((function(){t.timer=null,t.updateIndicatorPosition().then((function(){t.updateViewPortPosition()}))}),20);case 3:case"end":return e.stop()}}),e)})))()},updateViewPortPosition:function(){var t=this,e=this.data,n=e.portWidth,a=e.innerIndex,r=e.fromTouch,i=void 0!==r&&r,o=500;e.scrollAnimation||i||(o=0),this.setData({translateX:a*n*-1,duration:o},(function(){i&&t.setData({fromTouch:!1})}))},updateIndicatorPosition:function(){var t=this;return r(a.default.mark((function r(){var i,o,s,u,c,l;return a.default.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return i=t.data,o=i.innerIndex,s=i.scrollThreshold,u=i.tabs,c=i.widthShrink,l=i.scrollAnimation,a.abrupt("return",t.getRect().then((function(a){var r=n(a),i=r[0],d=e(r.slice(1),1)[0],h={},f=i.width;if(h.portWidth=f,c){for(var p=0,b=0;b<u.length;b++){if(!(o>b)){p+=d[b].width/2;break}p+=d[b].width}h.indicatorX=p,p-=f/2,h.titleX=p<=0?.1:p}else{var v=f/(u.length>=s?s:u.length);h.cellWidth=v;var m=o*v+v/2;h.titleX=m-f/2,h.indicatorX=m}return h.duration=l?500:0,new Promise((function(e){t.setData(h,e)}))})));case 2:case"end":return a.stop()}}),r)})))()},getRect:function(){var t=this;return r(a.default.mark((function e(){return a.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.abrupt("return",new Promise((function(e){wx.createSelectorQuery().in(t).select("#scroll-view").boundingClientRect().selectAll(".title-cell-body").boundingClientRect().exec(e)})));case 1:case"end":return e.stop()}}),e)})))()},onTouchStart:function(t){this.data.touchScrollable&&this.setData({$startX:t.touches[0].clientX,duration:0})},onTouchMove:function(t){if(this.data.touchScrollable){var e=this.data,n=e.$startX,a=e.portWidth,r=e.innerIndex,i=e.tabs,o=r*a*-1,s=t.touches[0].clientX,u=o+(s-n);u>50||u+50<(i.length-1)*a*-1||this.setData({$deltaX:s-n,translateX:o+(s-n)})}},onTouchEnd:function(){if(this.data.touchScrollable){var t,e=this.data,n=e.portWidth,a=e.innerIndex,r=e.$deltaX,i=e.tabs;if(Math.abs(r)>n/5)if(!1!==(t=r>0?a>0&&a-1:a+1<i.length&&a+1)&&t!==a)return this.overPage(t);this.setData({$startX:0,translateX:a*n*-1,duration:500})}},overPage:function(t){this.triggerEvent(o,{index:t,type:"swipe"});var e={$startX:0,duration:500,fromTouch:!0};return this.data.control||(e.innerIndex=t),this.setData(e)},onTouchCancel:function(){var t=this.data,e=t.portWidth,n=t.innerIndex;this.setData({$startX:0,translateX:n*e*-1,duration:500})}},observers:{portWidth:function(t){this.children.forEach((function(e){e.setData({rootWidth:t})}))},currentIndex:function(t){var e;this.setData({innerIndex:t}),null===(e=this.children)||void 0===e||e.forEach((function(e){e.setData({innerIndex:t})}))},"innerIndex,tabs":function(){this.updateTab()}},tmsAutoReport:!0,tmsReportEvents:[{name:"onClickTab",type:"bind:tap"},{name:"onTouchStart",type:"bind:touchstart"},{name:"onTouchEnd",type:"bind:touchend"},{name:"onTouchCancel",type:"bind:touchcancel"}],tmsComponentName:"tabs"});
},{isPage:false,isComponent:true,currentFile:'modules/aiquting/copy-tms-ui/tabs/index.js'});require("modules/aiquting/copy-tms-ui/tabs/index.js");