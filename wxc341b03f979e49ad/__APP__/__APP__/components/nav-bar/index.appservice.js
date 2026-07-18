$gwx_XC_46=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_46 || [];
function gz$gwx_XC_46_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_46_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_46_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_46_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'navbar'])
Z([a,[3,'height:'],[[7],[3,'navHeight']],[3,'px;']])
Z([[7],[3,'showBack']])
Z([[7],[3,'title']])
Z([3,'custom-content'])
Z([a,[3,'width:'],[[7],[3,'menuLeft']],z[1][3]])
Z([[7],[3,'showMiddleIcon']])
Z([[7],[3,'showlightning']])
Z([3,'content'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_46_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_46_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_46=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_46=true;
var x=['./components/nav-bar/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_46_1()
var oRS=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var cSS=_v()
_(oRS,cSS)
if(_oz(z,2,e,s,gg)){cSS.wxVkey=1
}
var oTS=_v()
_(oRS,oTS)
if(_oz(z,3,e,s,gg)){oTS.wxVkey=1
}
var lUS=_mz(z,'view',['class',4,'style',1],[],e,s,gg)
var aVS=_v()
_(lUS,aVS)
if(_oz(z,6,e,s,gg)){aVS.wxVkey=1
}
var tWS=_v()
_(lUS,tWS)
if(_oz(z,7,e,s,gg)){tWS.wxVkey=1
}
var eXS=_n('slot')
_rz(z,eXS,'name',8,e,s,gg)
_(lUS,eXS)
aVS.wxXCkey=1
tWS.wxXCkey=1
_(oRS,lUS)
cSS.wxXCkey=1
oTS.wxXCkey=1
_(r,oRS)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_46";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_46();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/nav-bar/index.wxml'] = [$gwx_XC_46, './components/nav-bar/index.wxml'];else __wxAppCode__['components/nav-bar/index.wxml'] = $gwx_XC_46( './components/nav-bar/index.wxml' );
	;__wxRoute = "components/nav-bar/index";__wxRouteBegin = true;__wxAppCurrentFile__="components/nav-bar/index.js";define("components/nav-bar/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../npm/@sgfe/sg-replace-comp/index.js").component({options:{multipleSlots:!0},properties:{showlightning:{type:Boolean,value:!1},title:{type:String,value:""},titlePlace:{type:String,value:""},titleStyle:{type:String,value:""},showBack:{type:Boolean,value:!1},backIcon:{type:String,value:""},navStyle:{type:String,value:""},backgroundColorOpen:{type:Boolean,value:!1},showMiddleIcon:{type:Boolean,value:!1},middleIcon:{type:String,value:""},middleIconStyle:{type:String,value:""},showShare:{type:Boolean,value:!1},navVisible:{type:Boolean,value:!1}},data:{navHeight:44,status:20,menuLeft:0},lifetimes:{attached:function(){this.setNavSize()}},methods:{setNavSize:function(){var e=this;try{var t=wx.getSystemInfoSync(),a=t.statusBarHeight,n=t.system,i=t.screenWidth,o=(wx.getMenuButtonBoundingClientRect()||{}).left,l=n.indexOf("iOS")>-1?44:48,s=Math.floor(2*i/3),u=this.data.showBack?36:0,r=Math.floor(Math.max(s,o||0)-u);this.setData({navHeight:l||44,status:a||20,menuLeft:r},(function(){e.triggerEvent("onNavbarHeightConfirm",{height:l+a})}))}catch(e){}},onBack:function(){this.triggerEvent("navBackClick"),wx.navigateBack({fail:function(){wx.switchTab({url:"/pages/index/index"})}})}}});
},{isPage:false,isComponent:true,currentFile:'components/nav-bar/index.js'});require("components/nav-bar/index.js");