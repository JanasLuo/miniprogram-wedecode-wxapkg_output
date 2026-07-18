$gwx69_XC_58=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx69_XC_58 || [];
function gz$gwx69_XC_58_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx69_XC_58_1)return __WXML_GLOBAL__.ops_cached.$gwx69_XC_58_1
__WXML_GLOBAL__.ops_cached.$gwx69_XC_58_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[7],[3,'hidden']]])
Z([3,'onError'])
Z([3,'onSuccess'])
Z([[7],[3,'floatStyle']])
Z([[7],[3,'hotWordsConfig']])
Z([[7],[3,'midWordStyle']])
Z([[7],[3,'searchBarStyle']])
})(__WXML_GLOBAL__.ops_cached.$gwx69_XC_58_1);return __WXML_GLOBAL__.ops_cached.$gwx69_XC_58_1
}
__WXML_GLOBAL__.ops_set.$gwx69_XC_58=z;
__WXML_GLOBAL__.ops_init.$gwx69_XC_58=true;
var x=['./pages/marketing/glb/components/jdc-search-hot-words/skin1/skin1.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx69_XC_58_1()
var cBS=_v()
_(r,cBS)
if(_oz(z,0,e,s,gg)){cBS.wxVkey=1
var hCS=_mz(z,'hot-words',['bind:onError',1,'bind:onSuccess',1,'floatStyle',2,'hotWordsConfig',3,'midWordStyle',4,'searchBarStyle',5],[],e,s,gg)
_(cBS,hCS)
}
cBS.wxXCkey=1
cBS.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx69_XC_58";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx69_XC_58();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/glb/components/jdc-search-hot-words/skin1/skin1.wxml'] = [$gwx69_XC_58, './pages/marketing/glb/components/jdc-search-hot-words/skin1/skin1.wxml'];else __wxAppCode__['pages/marketing/glb/components/jdc-search-hot-words/skin1/skin1.wxml'] = $gwx69_XC_58( './pages/marketing/glb/components/jdc-search-hot-words/skin1/skin1.wxml' );
	;__wxRoute = "pages/marketing/glb/components/jdc-search-hot-words/skin1/skin1";__wxRouteBegin = true;__wxAppCurrentFile__="pages/marketing/glb/components/jdc-search-hot-words/skin1/skin1.js";define("pages/marketing/glb/components/jdc-search-hot-words/skin1/skin1.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var o=Object.assign||function(o){for(var t=1;t<arguments.length;t++){var r=arguments[t];for(var e in r)Object.prototype.hasOwnProperty.call(r,e)&&(o[e]=r[e])}return o},t=require("../../../../../../bases/component.js"),r=function(o){return o&&o.__esModule?o:{default:o}}(require("../behavior.js"));new t.JDComponent({behaviors:[r.default],properties:{list:{type:Object,value:{}}},data:{hidden:!0,hotWordsConfig:{sourceType:"wx_exter_glb_search"},searchBarStyle:{},floatStyle:{},midWordStyle:{}},ready:function(){var t=this.data.list,r=t.customId,e=t.styleType,l=t.inputColor,n=t.btnColor,s=t.btnBgColor,a=t.inputBgColor,i=t.iconUrl,c=t.btnBgColorFloat,g=t.inputBgColorFloat,d=t.closeUrl,u=t.titleColor,b=t.tagColor,f=t.tagBgColor;console.log("1111111>>>>>hot-words",this.data.list,e),this.setData({hotWordsConfig:o({},this.data.hotWordsConfig,{customId:r||"10001",locStyle:e}),searchBarStyle:{inputColor:l||"#FFFFFF",btnColor:n||"#000000",btnBgColor:s||"rgba(255,255,255,0.9)",inputBgColor:a||"gba(255,255,255,0.5)",iconUrl:i||"https://img12.360buyimg.com/img/jfs/t1/195015/34/35453/609/64b7acdbF49405cfc/314b705e696a2cfc.png"},floatStyle:{inputColor:l||"#FFFFFF",btnColor:n||"#f0f",btnBgColor:c||"#DEDEDE",inputBgColor:g||"rgba(28,28,28,0.8)",iconUrl:i||"https://img12.360buyimg.com/img/jfs/t1/195015/34/35453/609/64b7acdbF49405cfc/314b705e696a2cfc.png",closeUrl:d||"https://img20.360buyimg.com/img/jfs/t1/183282/15/34913/506/64b7adecFda581dfd/4996760c232d2d57.png"},midWordStyle:{titleColor:u||"#FFFFFF",tagColor:b||"#000000",tagBgColor:f||"#FFD2D2"},hidden:!1});var h={floorId:this.data.list.floorId,name:this.data.list.name,status:0,message:""};this._emitComponentEvent(h)},methods:{onSuccess:function(o){console.log("1111111>>>>>hot-words>>>>onSuccess",o)},onError:function(o){console.log("1111111>>>>>hot-words>>>>onError",o)}}});
},{isPage:false,isComponent:true,currentFile:'pages/marketing/glb/components/jdc-search-hot-words/skin1/skin1.js'});require("pages/marketing/glb/components/jdc-search-hot-words/skin1/skin1.js");