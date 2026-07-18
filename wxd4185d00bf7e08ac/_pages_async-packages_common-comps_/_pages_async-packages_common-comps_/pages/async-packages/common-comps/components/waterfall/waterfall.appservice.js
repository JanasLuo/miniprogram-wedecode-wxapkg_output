$gwx30_XC_42=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx30_XC_42 || [];
function gz$gwx30_XC_42_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_XC_42_1)return __WXML_GLOBAL__.ops_cached.$gwx30_XC_42_1
__WXML_GLOBAL__.ops_cached.$gwx30_XC_42_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx30_XC_42_1);return __WXML_GLOBAL__.ops_cached.$gwx30_XC_42_1
}
__WXML_GLOBAL__.ops_set.$gwx30_XC_42=z;
__WXML_GLOBAL__.ops_init.$gwx30_XC_42=true;
var x=['./pages/async-packages/common-comps/components/waterfall/waterfall.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx30_XC_42_1()
var hSJ=_n('slot')
_(r,hSJ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx30_XC_42";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx30_XC_42();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/async-packages/common-comps/components/waterfall/waterfall.wxml'] = [$gwx30_XC_42, './pages/async-packages/common-comps/components/waterfall/waterfall.wxml'];else __wxAppCode__['pages/async-packages/common-comps/components/waterfall/waterfall.wxml'] = $gwx30_XC_42( './pages/async-packages/common-comps/components/waterfall/waterfall.wxml' );
	;__wxRoute = "pages/async-packages/common-comps/components/waterfall/waterfall";__wxRouteBegin = true;__wxAppCurrentFile__="pages/async-packages/common-comps/components/waterfall/waterfall.js";define("pages/async-packages/common-comps/components/waterfall/waterfall.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../../../@babel/runtime/helpers/asyncToGenerator"),r=require("../../../../../@babel/runtime/helpers/slicedToArray"),n=require("../../../../../@babel/runtime/helpers/defineProperty"),i=require("../../../../../utils/util.js"),a=require("./utils.js");Component({relations:n({},"./waterfall-item",{type:"child"}),properties:{keepOrder:{type:Boolean,value:!1},columns:{type:Number,optionalTypes:[String],value:2},gap:{type:String,optionalTypes:[Number],value:"16rpx"},effect:{type:String,value:""},effectDuration:{type:Number,optionalTypes:[String],value:"0.4, 0.7"}},data:{parentHeight:0},lifetimes:{attached:function(){var e=(0,i.usePromise)(),t=r(e,2),n=t[0],a=t[1];this.selector=".waterfall-list",this.prevColumnHeights=[],this.readyPromiseResolver=a,this.onReady=function(){return n}},ready:function(){this.readyPromiseResolver(),this.triggerEvent("ready",{})}},methods:{render:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:0;return this.layout(e)},getGap:function(){return(0,a.formatGap)(this.properties.gap,0)},getColumns:function(){var e=parseInt(this.properties.columns,10);return Number.isNaN(e)||e<=0?2:e},getColumnWidth:function(e){var t=this.getGap(),r=this.getColumns(),n=r>1?(r-1)*t.column:0,i=r>1?(e-n)/r:e;return Math.floor(i)},getChildrenNodes:function(){var e=this.getRelationNodes("./waterfall-item");return Array.isArray(e)?e:[]},getChildrenRects:function(e){if(!Array.isArray(e))return Promise.resolve([]);var t={width:0,height:0},r=e.map((function(e){return e.getSlotRect().catch((function(){return t}))}));return Promise.all(r)},layout:function(){var n=arguments,o=this;return t(e().mark((function t(){var u,s,l,h,p,c,f,g,m,d,y,v,C,b,H,w;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return 0===(u=n.length>0&&void 0!==n[0]?n[0]:0)&&(o.prevColumnHeights=[]),s=(0,i.usePromise)(),l=r(s,2),h=l[0],p=l[1],c=o.properties,f=c.effect,g=c.effectDuration,e.next=6,(0,a.getNodeRect)(o.selector,o);case 6:return m=e.sent,d=o.getColumnWidth(m.width),y=o.getChildrenNodes().slice(u),e.next=11,o.getChildrenRects(y);case 11:return v=e.sent,C=o.getLayouts(y,v,d),b=C.childrenLayouts,H=C.columnHeights,w=C.parentHeight,o.prevColumnHeights=H,o.setData({parentHeight:w},p),b.forEach((function(e,t){var r=y[t];return r.layout(e).then((function(){return r.effect(f,g)}))})),e.abrupt("return",h);case 18:case"end":return e.stop()}}),t)})))()},getLayouts:function(e,t,r){if(!Array.isArray(e))return{childrenLayouts:[],columnHeights:[],parentHeight:0};for(var n=e.length,i=this.getGap(),a=this.getColumns(),o=[],u=this.prevColumnHeights||[],s=u.length>0,l=0;l<n;l++){var h=t[l].height,p=void 0===h?0:h;if(p){var c=Math.floor(l/a),f=!s&&c<1,g=f?l:u.indexOf(Math.min.apply(null,u));this.properties.keepOrder&&(g=f?l:l-c*a);var m=Math.floor(g*(r+i.column)),d=f?0:u[g],y=d+p+i.row;u[g]=y,o[l]={width:r,top:d,left:m}}}return{childrenLayouts:o,columnHeights:u,parentHeight:Math.max.apply(null,u)-i.row}}}});
},{isPage:false,isComponent:true,currentFile:'pages/async-packages/common-comps/components/waterfall/waterfall.js'});require("pages/async-packages/common-comps/components/waterfall/waterfall.js");