$gwx14_XC_55=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_55 || [];
function gz$gwx14_XC_55_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_55_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_55_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_55_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showLeftBtn']])
Z([[7],[3,'fixed']])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_55_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_55_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_55=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_55=true;
var x=['./lancer-async/components/navigation-bar/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_55_1()
var cSS=_v()
_(r,cSS)
if(_oz(z,0,e,s,gg)){cSS.wxVkey=1
}
var oTS=_v()
_(r,oTS)
if(_oz(z,1,e,s,gg)){oTS.wxVkey=1
}
cSS.wxXCkey=1
oTS.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_55";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_55();	if (__vd_version_info__.delayedGwx) __wxAppCode__['lancer-async/components/navigation-bar/index.wxml'] = [$gwx14_XC_55, './lancer-async/components/navigation-bar/index.wxml'];else __wxAppCode__['lancer-async/components/navigation-bar/index.wxml'] = $gwx14_XC_55( './lancer-async/components/navigation-bar/index.wxml' );
	;__wxRoute = "lancer-async/components/navigation-bar/index";__wxRouteBegin = true;__wxAppCurrentFile__="lancer-async/components/navigation-bar/index.js";define("lancer-async/components/navigation-bar/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../@babel/runtime/helpers/Arrayincludes");var t=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("lancer",{privacyMode:!0});Component({properties:{title:String,fixed:Boolean,zIndex:Number,fontWeight:Number,bgColor:String,bgGradientColor:String,titleColor:String,titleSize:Number,showLeftBtn:Boolean,leftBtnColor:String,leftBtnPath:String,lancer:Object},data:{marginRight:0,statusBarHeight:20,navBarHeight:44,totalHeight:64},attached:function(){var e=this,a=this.data.lancer,i=this.properties,n=i.bgColor,r=i.bgGradientColor,o=r?"linear-gradient(".concat(r,")"):n;this.setData({barBgColor:o}),a.event.on("navigation-bar:update_title",(function(t){e.setData({title:t})})),t.getSystemInfo({success:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},i=t.system||"",n=t.statusBarHeight;void 0===n&&(n=20);var r=i.includes("iOS"),o=r?44:48,s=n+o;e.setData({statusBarHeight:n,navBarHeight:o,totalHeight:s},(function(){a.event.emit("navigation-bar:update_height",s)}))}})},detached:function(){var t=this;this.data.lancer.event.off("navigation-bar:update_title",(function(e){t.setData({title:e})}))},methods:{goBack:function(){getCurrentPages().length>1?t.navigateBack():t.reLaunch({url:this.data.leftBtnPath})}}});
},{isPage:false,isComponent:true,currentFile:'lancer-async/components/navigation-bar/index.js'});require("lancer-async/components/navigation-bar/index.js");