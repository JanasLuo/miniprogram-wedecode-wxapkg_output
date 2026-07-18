$gwx_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_2 || [];
function gz$gwx_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'mask']])
Z([3,'onMaskClick'])
Z([3,'wux-backdrop'])
Z([3,'onEnter'])
Z([[7],[3,'classNames']])
Z([[7],[3,'popoverVisible']])
Z([[6],[[7],[3,'classes']],[3,'inner']])
Z([[7],[3,'title']])
Z([3,'title'])
Z([[7],[3,'content']])
Z([3,'content'])
Z([3,'onClick'])
Z([[6],[[7],[3,'classes']],[3,'element']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_2=true;
var x=['./WUX/popover/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_2_1()
var oH=_v()
_(r,oH)
if(_oz(z,0,e,s,gg)){oH.wxVkey=1
var cI=_mz(z,'wux-backdrop',['bind:click',1,'id',1],[],e,s,gg)
_(oH,cI)
}
var oJ=_mz(z,'wux-animation-group',['bind:enter',3,'classNames',1,'in',2],[],e,s,gg)
var lK=_n('view')
_rz(z,lK,'class',6,e,s,gg)
var aL=_v()
_(lK,aL)
if(_oz(z,7,e,s,gg)){aL.wxVkey=1
}
else{aL.wxVkey=2
var eN=_n('slot')
_rz(z,eN,'name',8,e,s,gg)
_(aL,eN)
}
var tM=_v()
_(lK,tM)
if(_oz(z,9,e,s,gg)){tM.wxVkey=1
}
else{tM.wxVkey=2
var bO=_n('slot')
_rz(z,bO,'name',10,e,s,gg)
_(tM,bO)
}
aL.wxXCkey=1
tM.wxXCkey=1
_(oJ,lK)
_(r,oJ)
var oP=_mz(z,'view',['catchtap',11,'class',1],[],e,s,gg)
var xQ=_n('slot')
_(oP,xQ)
_(r,oP)
oH.wxXCkey=1
oH.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['WUX/popover/index.wxml'] = [$gwx_XC_2, './WUX/popover/index.wxml'];else __wxAppCode__['WUX/popover/index.wxml'] = $gwx_XC_2( './WUX/popover/index.wxml' );
	;__wxRoute = "WUX/popover/index";__wxRouteBegin = true;__wxAppCurrentFile__="WUX/popover/index.js";define("WUX/popover/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=r(require("../helpers/baseComponent")),e=r(require("../helpers/classNames")),o=r(require("../helpers/styleToCssString")),l=require("../index");function r(t){return t&&t.__esModule?t:{default:t}}function i(t,e,o){return e in t?Object.defineProperty(t,e,{value:o,enumerable:!0,configurable:!0,writable:!0}):t[e]=o,t}function n(t,e){return function(t){if(Array.isArray(t))return t}(t)||function(t,e){var o=[],l=!0,r=!1,i=void 0;try{for(var n,a=t[Symbol.iterator]();!(l=(n=a.next()).done)&&(o.push(n.value),!e||o.length!==e);l=!0);}catch(t){r=!0,i=t}finally{try{l||null==a.return||a.return()}finally{if(r)throw i}}return o}(t,e)||function(){throw new TypeError("Invalid attempt to destructure non-iterable instance")}()}(0,t.default)({properties:{prefixCls:{type:String,value:"wux-popover"},classNames:{type:null,value:"wux-animate--fadeIn"},theme:{type:String,value:"light"},title:{type:String,value:""},content:{type:String,value:""},placement:{type:String,value:"top"},trigger:{type:String,value:"click"},bodyStyle:{type:[String,Object],value:"",observer:function(t){this.setData({extStyle:(0,o.default)(t)})}},defaultVisible:{type:Boolean,value:!1},visible:{type:Boolean,value:!1,observer:function(t){this.data.controlled&&this.updated(t)}},controlled:{type:Boolean,value:!1},mask:{type:Boolean,value:!1},maskClosable:{type:Boolean,value:!0}},data:{extStyle:"",popoverStyle:"",popoverVisible:!1},computed:{classes:["prefixCls, theme, placement",function(t,o,l){var r;return{wrap:(0,e.default)(t,(i(r={},"".concat(t,"--theme-").concat(o),o),i(r,"".concat(t,"--placement-").concat(l),l),r)),content:"".concat(t,"__content"),arrow:"".concat(t,"__arrow"),inner:"".concat(t,"__inner"),title:"".concat(t,"__title"),innerContent:"".concat(t,"__inner-content"),element:"".concat(t,"__element")}}]},methods:{updated:function(t){this.data.popoverVisible!==t&&(this.setData({popoverVisible:t}),this.setBackdropVisible(t))},getPopoverStyle:function(){var t=this,e=this.data,l=e.prefixCls,r=e.placement,i=wx.createSelectorQuery().in(this);i.select(".".concat(l,"__element")).boundingClientRect(),i.selectViewport().scrollOffset(),i.select(".".concat(l)).boundingClientRect(),i.exec((function(e){if(!e.filter((function(t){return!t})).length){var l=function(t,e){var o=n(0<arguments.length&&void 0!==t?t:rects,3),l=o[0],r=o[1],i=o[2];switch(1<arguments.length&&void 0!==e?e:"top"){case"topLeft":return{top:r.scrollTop+l.top-i.height-4,left:r.scrollLeft+l.left};case"top":return{top:r.scrollTop+l.top-i.height-4,left:r.scrollLeft+l.left+(l.width-i.width)/2};case"topRight":return{top:r.scrollTop+l.top-i.height-4,left:r.scrollLeft+l.left+l.width-i.width};case"rightTop":return{top:r.scrollTop+l.top,left:r.scrollLeft+l.left+l.width+4};case"right":return{top:r.scrollTop+l.top+(l.height-i.height)/2,left:r.scrollLeft+l.left+l.width+4};case"rightBottom":return{top:r.scrollTop+l.top+l.height-i.height,left:r.scrollLeft+l.left+l.width+4};case"bottomRight":return{top:r.scrollTop+l.top+l.height+4,left:r.scrollLeft+l.left+l.width-i.width};case"bottom":return{top:r.scrollTop+l.top+l.height+4,left:r.scrollLeft+l.left+(l.width-i.width)/2};case"bottomLeft":return{top:r.scrollTop+l.top+l.height+4,left:r.scrollLeft+l.left};case"leftBottom":return{top:r.scrollTop+l.top+l.height-i.height,left:r.scrollLeft+l.left-i.width-4};case"left":return{top:r.scrollTop+l.top+(l.height-i.height)/2,left:r.scrollLeft+l.left-i.width-4};case"leftTop":return{top:r.scrollTop+l.top,left:r.scrollLeft+l.left-i.width-4};default:return{left:0,top:0}}}(e,r),i=(0,o.default)(l);t.setData({popoverStyle:i})}}))},onEnter:function(){this.getPopoverStyle()},onChange:function(){var t=this.data,e=!t.popoverVisible;t.controlled||this.updated(e),this.triggerEvent("change",{visible:e})},onClick:function(){"click"===this.data.trigger&&this.onChange()},setBackdropVisible:function(t){this.data.mask&&this.$wuxBackdrop&&this.$wuxBackdrop[t?"retain":"release"]()},onMaskClick:function(){var t=this.data,e=t.maskClosable,o=t.popoverVisible;e&&o&&this.onChange()}},ready:function(){var t=this.data,e=t.defaultVisible,o=t.visible,r=t.controlled?o:e;this.data.mask&&(this.$wuxBackdrop=(0,l.$wuxBackdrop)("#wux-backdrop",this)),this.updated(r)}});
},{isPage:false,isComponent:true,currentFile:'WUX/popover/index.js'});require("WUX/popover/index.js");