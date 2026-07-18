$gwx14_XC_63=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_63 || [];
function gz$gwx14_XC_63_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_63_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_63_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_63_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_63_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_63_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_63=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_63=true;
var x=['./lancer-async/components/rich-text/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_63_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_63";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_63();	if (__vd_version_info__.delayedGwx) __wxAppCode__['lancer-async/components/rich-text/index.wxml'] = [$gwx14_XC_63, './lancer-async/components/rich-text/index.wxml'];else __wxAppCode__['lancer-async/components/rich-text/index.wxml'] = $gwx14_XC_63( './lancer-async/components/rich-text/index.wxml' );
	;__wxRoute = "lancer-async/components/rich-text/index";__wxRouteBegin = true;__wxAppCurrentFile__="lancer-async/components/rich-text/index.js";define("lancer-async/components/rich-text/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/slicedToArray"),t=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("lancer",{privacyMode:!0});Component({properties:{editorHTML:{type:String,value:"",observer:function(e){var t=this.formatRichText(e);this.setData({htmlSnip:t})}},level:Number,anchor:{type:String,value:""},bgColor:{type:String,value:""},bdWidth:{type:Number,value:""},bdColor:{type:String,value:""},bdRadius:{type:Number,value:""},outerMargin:{type:Number,value:""},innerPadding:{type:Number,value:""},lancer:{type:Object}},methods:{formatSize:function(e){var t=parseInt(e)||0;return"".concat(t/100,"rem")},formatRichText:function(e){var t=e.replace(/<img/gi,'<img style="max-width:100%;height:auto;display:block;margin-top:0;margin-bottom:0;"'),r=/ql-indent-([0-9]{1,})/g,n=/ql-align-([a-z]{1,})/g;return t=(t=(t=t.replace(/class=[\"|'](.*?)[\"|'].*?/g,(function(e,t){var i=t.split(" ");return e="",i.map((function(t){r.test(t)&&(e+=t.replace(r,(function(e,t){return"padding-left: ".concat(3*t,"em;")}))),n.test(t)&&(e+=t.replace(n,(function(e,t){return"text-align: ".concat(t,";")})))})),'style="'.concat(e,'"')}))).replace(/<blockquote/gi,'<blockquote style="border-left: .2em solid #ccc;margin-bottom: 5px;margin-top: 5px;padding-left: 16px;"')).replace(/<pre/gi,'<pre style="background-color: #23241f; color: #f8f8f2; overflow: visible; white-space: pre-wrap;margin-bottom: 5px;margin-top: 5px; padding: 5px 10px; border-radius: 3px; "')},jump2Anchor:function(r){var n=this.createSelectorQuery(),i=".anchor-".concat(this.data.anchor);n.select(i).boundingClientRect(),n.selectViewport().scrollOffset(),n.exec((function(n){var i=e(n,2),a=i[0],o=i[1],c=a&&a.height||0,l=a&&a.top||0,p=o&&o.scrollTop||0;t.pageScrollTo({scrollTop:p+l-c/2-r})}))},listenJump:function(e){var t=e.href,r=e.offsetTop;console.log("href",t,this.data.anchor),t===this.data.anchor&&this.jump2Anchor(r||0)}},attached:function(){var e=this.data.lancer;this.listen=this.listenJump.bind(this),e.event.on("jump2AnchorPoint",this.listen)},detached:function(){this.data.lancer.event.off("jump2AnchorPoint",this.listen)}});
},{isPage:false,isComponent:true,currentFile:'lancer-async/components/rich-text/index.js'});require("lancer-async/components/rich-text/index.js");