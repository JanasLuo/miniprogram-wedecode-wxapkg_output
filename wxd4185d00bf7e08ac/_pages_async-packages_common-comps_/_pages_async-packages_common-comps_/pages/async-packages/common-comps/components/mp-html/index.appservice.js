$gwx30_XC_26=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx30_XC_26 || [];
function gz$gwx30_XC_26_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_XC_26_1)return __WXML_GLOBAL__.ops_cached.$gwx30_XC_26_1
__WXML_GLOBAL__.ops_cached.$gwx30_XC_26_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'_root '],[[2,'?:'],[[7],[3,'selectable']],[1,'_select'],[1,'']]])
Z([[7],[3,'containerStyle']])
Z([[2,'!'],[[6],[[7],[3,'nodes']],[1,0]]])
Z([3,'_add'])
Z([[7],[3,'nodes']])
Z([3,'_root'])
Z([[4],[[5],[[5],[[5],[[5],[[5],[[7],[3,'lazyLoad']]],[[7],[3,'loadingImg']]],[[7],[3,'errorImg']]],[[7],[3,'showImgMenu']]],[[7],[3,'selectable']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx30_XC_26_1);return __WXML_GLOBAL__.ops_cached.$gwx30_XC_26_1
}
__WXML_GLOBAL__.ops_set.$gwx30_XC_26=z;
__WXML_GLOBAL__.ops_init.$gwx30_XC_26=true;
var x=['./pages/async-packages/common-comps/components/mp-html/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx30_XC_26_1()
var hWF=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var oXF=_v()
_(hWF,oXF)
if(_oz(z,2,e,s,gg)){oXF.wxVkey=1
var cYF=_n('slot')
_(oXF,cYF)
}
var oZF=_mz(z,'node',['catchadd',3,'childs',1,'id',2,'opts',3],[],e,s,gg)
_(hWF,oZF)
oXF.wxXCkey=1
_(r,hWF)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx30_XC_26";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx30_XC_26();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/async-packages/common-comps/components/mp-html/index.wxml'] = [$gwx30_XC_26, './pages/async-packages/common-comps/components/mp-html/index.wxml'];else __wxAppCode__['pages/async-packages/common-comps/components/mp-html/index.wxml'] = $gwx30_XC_26( './pages/async-packages/common-comps/components/mp-html/index.wxml' );
	;__wxRoute = "pages/async-packages/common-comps/components/mp-html/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/async-packages/common-comps/components/mp-html/index.js";define("pages/async-packages/common-comps/components/mp-html/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";
/*!
  * mp-html v2.4.2
  * https://github.com/jin-yufeng/mp-html
  *
  * Released under the MIT license
  * Author: Jin Yufeng
  */
var e=require("./parser"),t=[];Component({data:{nodes:[]},properties:{containerStyle:String,content:{type:String,value:"",observer:function(e){this.setContent(e)}},copyLink:{type:Boolean,value:!0},domain:String,errorImg:String,lazyLoad:Boolean,loadingImg:String,pauseVideo:{type:Boolean,value:!0},previewImg:{type:Boolean,value:!0},scrollTable:Boolean,selectable:null,setTitle:{type:Boolean,value:!0},showImgMenu:{type:Boolean,value:!0},tagStyle:Object,useAnchor:null},created:function(){this.plugins=[];for(var e=t.length;e--;)this.plugins.push(new t[e](this))},detached:function(){this._hook("onDetached")},methods:{in:function(e,t,n){e&&t&&n&&(this._in={page:e,selector:t,scrollTop:n})},navigateTo:function(e,t){var n=this;return new Promise((function(i,o){if(n.data.useAnchor){var a=wx.createSelectorQuery().in(n._in?n._in.page:n).select((n._in?n._in.selector:"._root")+(e?"".concat(">>>","#").concat(e):"")).boundingClientRect();n._in?a.select(n._in.selector).scrollOffset().select(n._in.selector).boundingClientRect():a.selectViewport().scrollOffset(),a.exec((function(e){if(e[0]){var a=e[1].scrollTop+e[0].top-(e[2]?e[2].top:0)+(t||parseInt(n.data.useAnchor)||0);n._in?n._in.page.setData(function(e,t,n){return t in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}({},n._in.scrollTop,a)):wx.pageScrollTo({scrollTop:a,duration:300}),i()}else o(Error("Label not found"))}))}else o(Error("Anchor is disabled"))}))},getText:function(e){var t="";return function e(n){for(var i=0;i<n.length;i++){var o=n[i];if("text"===o.type)t+=o.text.replace(/&amp;/g,"&");else if("br"===o.name)t+="\n";else{var a="p"===o.name||"div"===o.name||"tr"===o.name||"li"===o.name||"h"===o.name[0]&&o.name[1]>"0"&&o.name[1]<"7";a&&t&&"\n"!==t[t.length-1]&&(t+="\n"),o.children&&e(o.children),a&&"\n"!==t[t.length-1]?t+="\n":"td"!==o.name&&"th"!==o.name||(t+="\t")}}}(e||this.data.nodes),t},getRect:function(){var e=this;return new Promise((function(t,n){wx.createSelectorQuery().in(e).select("._root").boundingClientRect().exec((function(e){return e[0]?t(e[0]):n(Error("Root label not found"))}))}))},pauseMedia:function(){for(var e=(this._videos||[]).length;e--;)this._videos[e].pause()},setPlaybackRate:function(e){this.playbackRate=e;for(var t=(this._videos||[]).length;t--;)this._videos[t].playbackRate(e)},setContent:function(t,n){var i=this;this.imgList&&n||(this.imgList=[]),this._videos=[];var o={},a=new e(this).parse(t);if(n)for(var r=this.data.nodes.length,s=a.length;s--;)o["nodes[".concat(r+s,"]")]=a[s];else o.nodes=a;if(this.setData(o,(function(){i._hook("onLoad"),i.triggerEvent("load")})),this.data.lazyLoad||this.imgList._unloadimgs<this.imgList.length/2){var l=0,c=function e(t){t&&t.height||(t={}),t.height===l?i.triggerEvent("ready",t):(l=t.height,setTimeout((function(){i.getRect().then(e).catch(e)}),350))};this.getRect().then(c).catch(c)}else this.imgList._unloadimgs||this.getRect().then((function(e){i.triggerEvent("ready",e)})).catch((function(){i.triggerEvent("ready",{})}))},_hook:function(e){for(var n=t.length;n--;)this.plugins[n][e]&&this.plugins[n][e]()},_add:function(e){e.detail.root=this}}});
},{isPage:false,isComponent:true,currentFile:'pages/async-packages/common-comps/components/mp-html/index.js'});require("pages/async-packages/common-comps/components/mp-html/index.js");