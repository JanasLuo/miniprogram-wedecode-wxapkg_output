$gwx14_XC_25=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_25 || [];
function gz$gwx14_XC_25_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_25_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_25_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_25_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showLeftBtn']])
Z([[2,'&&'],[[7],[3,'fixed']],[[2,'!'],[[7],[3,'isCustom']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_25_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_25_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_25=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_25=true;
var x=['./lancer-async/components/fixed-navigation-bar/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_25_1()
var oTJ=_n('view')
var cUJ=_v()
_(oTJ,cUJ)
if(_oz(z,0,e,s,gg)){cUJ.wxVkey=1
}
var oVJ=_v()
_(oTJ,oVJ)
if(_oz(z,1,e,s,gg)){oVJ.wxVkey=1
}
cUJ.wxXCkey=1
oVJ.wxXCkey=1
_(r,oTJ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_25";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_25();	if (__vd_version_info__.delayedGwx) __wxAppCode__['lancer-async/components/fixed-navigation-bar/index.wxml'] = [$gwx14_XC_25, './lancer-async/components/fixed-navigation-bar/index.wxml'];else __wxAppCode__['lancer-async/components/fixed-navigation-bar/index.wxml'] = $gwx14_XC_25( './lancer-async/components/fixed-navigation-bar/index.wxml' );
	;__wxRoute = "lancer-async/components/fixed-navigation-bar/index";__wxRouteBegin = true;__wxAppCurrentFile__="lancer-async/components/fixed-navigation-bar/index.js";define("lancer-async/components/fixed-navigation-bar/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../@babel/runtime/helpers/Arrayincludes");var t=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("lancer",{privacyMode:!0});Component({properties:{title:String,fixed:Boolean,isCustom:Boolean,zIndex:Number,bgColor:String,titleColorGradient:Boolean,initialTitleColor:String,titleColor:String,showLeftBtn:Boolean,leftBtnColorGradient:String,initialLeftBtnColor:String,leftBtnColor:String,leftBtnPath:String,lancer:Object},data:{marginRight:0,statusBarHeight:20,navBarHeight:44,totalHeight:64,navStyle:{background:"transparent",titleColor:"",leftBtnColor:""}},attached:function(){var e=this;this.opacity=0;var i=this.data,a=i.lancer,n=i.isCustom;this.setTitleListen=function(t){e.setData({title:t})},a.event.on("navigation-bar:update_title",this.setTitleListen),this.pageScrollListen=function(t){e.timer||(e.timer=setTimeout((function(){clearTimeout(e.timer),e.timer=null}),20),e.navOpacityChange(t))},n&&a.event.on("PAGE_SCROLL",this.pageScrollListen),t.getSystemInfo({success:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},i=t.system||"",n=t.statusBarHeight;void 0===n&&(n=20);var o=i.includes("iOS"),r=o?44:48,l=n+r;e.setData({statusBarHeight:n,navBarHeight:r,totalHeight:l},(function(){a.event.emit("navigation-bar:update_height",l)}))}})},detached:function(){var t=this.data.lancer;t.event.off("navigation-bar:update_title",this.setTitleListen),t.event.off("PAGE_SCROLL",this.pageScrollListen)},ready:function(){},methods:{goBack:function(){getCurrentPages().length>1?t.navigateBack():t.reLaunch({url:this.data.leftBtnPath})},navOpacityChange:function(t){var e=this.data,i=e.totalHeight,a=void 0===i?64:i,n=e.bgColor,o=e.leftBtnColor,r=e.titleColor,l=e.leftBtnColorGradient,s=e.titleColorGradient;t>a&&1===this.opacity||(t<10?this.opacity>0&&(this.opacity=0,this.setData({navStyle:{background:"transparent",titleColor:"",leftBtnColor:""}})):(this.opacity=t>a?1:t/a,this.setData({navStyle:{background:n&&this.hexToRgba(n,this.opacity)||"transparent",titleColor:s?this.hexToRgba(r,this.opacity):r,leftBtnColor:l?this.hexToRgba(o,this.opacity):o}})))},hexToRgba:function(t,e){var i=t.toLowerCase(),a=t;if(/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(i)){if(4===i.length){for(var n="#",o=1;o<4;o++)n+=i.slice(o,o+1),n+=i.slice(o,o+1);i=n}for(var r=[],l=1;l<7;l+=2)r.push(parseInt("0x"+i.slice(l,l+2)));a="rgba(".concat(r[0],",").concat(r[1],",").concat(r[2],",").concat(e,")")}return a}}});
},{isPage:false,isComponent:true,currentFile:'lancer-async/components/fixed-navigation-bar/index.js'});require("lancer-async/components/fixed-navigation-bar/index.js");