$gwx80_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx80_XC_8 || [];
function gz$gwx80_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx80_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx80_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx80_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'nodes']])
})(__WXML_GLOBAL__.ops_cached.$gwx80_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx80_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx80_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx80_XC_8=true;
var x=['./search/components/component-styled-text/styled-text.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx80_XC_8_1()
var tMH=_v()
_(r,tMH)
if(_oz(z,0,e,s,gg)){tMH.wxVkey=1
}
tMH.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx80_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx80_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['search/components/component-styled-text/styled-text.wxml'] = [$gwx80_XC_8, './search/components/component-styled-text/styled-text.wxml'];else __wxAppCode__['search/components/component-styled-text/styled-text.wxml'] = $gwx80_XC_8( './search/components/component-styled-text/styled-text.wxml' );
	;__wxRoute = "search/components/component-styled-text/styled-text";__wxRouteBegin = true;__wxAppCurrentFile__="search/components/component-styled-text/styled-text.js";define("search/components/component-styled-text/styled-text.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("search",{privacyMode:!1}),e=function(t){return t&&t.__esModule?t:{default:t}};Object.defineProperty(exports,"__esModule",{value:!0});var r=e(require("../../utils/html-parser")),n=require("../../utils/constant"),i=require("../../utils/index"),a=e(require("../../behaviors/behavior-os"));Component({behaviors:[a.default],options:{styleIsolation:"apply-shared"},properties:{text:{type:String,observer:function(t){var e=this.transformRichText(t);this.setData({nodes:e})}},maxLength:{type:Number,value:9999},mode:{type:String,value:"default"},lines:{type:Number,value:0},lineHeight:{type:String,value:""}},data:{nodes:[],style:""},lifetimes:{attached:function(){this.data.lines>0&&this.setData({style:this.data.style+"display: -webkit-box;-webkit-box-orient: vertical;-webkit-line-clamp: ".concat(this.data.lines,";overflow: hidden;word-break: break-all;")}),this.data.lineHeight&&this.setData({style:this.data.style+"line-height:".concat(this.data.lineHeight,";")})}},methods:{transformRichText:function(t){var e=this,n=0,a="",s=this;return(0,r.default)(t,{start:function(t,r){a+="<"+(0,i.convertTag)(t);for(var n="",s=0;s<r.length;s++){0===s&&(a+=' style="');var o=r[s].name;"size"===o&&(o="font-size",r[s].escaped=e.transformFontSize(r[s].escaped)),"color"===o&&(r[s].escaped=(0,i.formatColor)(r[s].escaped)),"src"===o?n+=o+'="'+r[s].escaped+'"':a+=o+":"+r[s].escaped+";",s===r.length-1&&(a+='"'+n)}a+=">"},end:function(t){a+="</"+(0,i.convertTag)(t)+">"},chars:function(t){var e=s.returnDataByOs(),r=e.maxLength,i=e.mode,o=s.getStrLen(t,i);n<r&&n+o>=r?(a+=s.getSubstring(t,r-n,i),n+=o):n>=r||(a+=t,n+=o)},comment:function(t){a+="\x3c!--"+t+"--\x3e"}}),a},transformFontSize:function(t){var e=this;return t.replace(/(dp|pt)/,"px").replace(/\d+(\.\d+)?/,(function(t){return e.rpx2px(t*n.FONT_SIZE_RATIO)}))},getByteLength:function(t){for(var e=0,r=0;r<t.length;r++){var n=t.charCodeAt(r);e+=n>255?2:n>63&&n<91?1.5:1}return e},getStrLen:function(t,e){return"byte"===e?this.getByteLength(t):t.length},getSubstring:function(t,e,r){if("byte"===r){for(var n="",i=0,a=0;a<t.length;a++){var s=t.charCodeAt(a);if(!((i+=s>255?2:s>63&&s<91?1.5:1)<=e))break;n+=t[a]}return n+(this.getByteLength(t)===e?"":"...")}return t.substring(0,e)+"..."},rpx2px:function(e){return this.windowWidth=this.windowWidth||t.getSystemInfoSync().windowWidth,e*(this.windowWidth/n.WINDOW_BASE_WIDTH)},returnDataByOs:function(){return!this.data.iOS.major||this.data.iOS.major<14?{maxLength:999,mode:"default"}:this.data}}});
},{isPage:false,isComponent:true,currentFile:'search/components/component-styled-text/styled-text.js'});require("search/components/component-styled-text/styled-text.js");