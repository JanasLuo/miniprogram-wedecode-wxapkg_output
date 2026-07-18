$gwx_XC_20=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_20 || [];
function gz$gwx_XC_20_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_20_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_20_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_20_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'hasPlaceholder']])
Z([3,'navbar'])
Z([a,[3,'height: '],[[7],[3,'navigationBarHeight']],[3,'px;']])
Z([[2,'&&'],[[7],[3,'showBackIcon']],[[2,'!'],[[7],[3,'isFirstPage']]]])
Z([[2,'&&'],[[7],[3,'showBackIcon']],[[7],[3,'isFirstPage']]])
Z([[2,'&&'],[[2,'!=='],[[7],[3,'slotName']],[1,'']],[[2,'!=='],[[7],[3,'backgroundColorFinal']],[1,'transparent']]])
Z([3,'title'])
Z([3,'subTitle'])
Z(z[7])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_20_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_20_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_20=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_20=true;
var x=['./components/navbar/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_20_1()
var oJH=_v()
_(r,oJH)
if(_oz(z,0,e,s,gg)){oJH.wxVkey=1
}
var lKH=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var aLH=_v()
_(lKH,aLH)
if(_oz(z,3,e,s,gg)){aLH.wxVkey=1
}
var tMH=_v()
_(lKH,tMH)
if(_oz(z,4,e,s,gg)){tMH.wxVkey=1
}
var eNH=_v()
_(lKH,eNH)
if(_oz(z,5,e,s,gg)){eNH.wxVkey=1
var bOH=_n('slot')
_(eNH,bOH)
}
else{eNH.wxVkey=2
var oPH=_v()
_(eNH,oPH)
if(_oz(z,6,e,s,gg)){oPH.wxVkey=1
}
var xQH=_v()
_(eNH,xQH)
if(_oz(z,7,e,s,gg)){xQH.wxVkey=1
var oRH=_v()
_(xQH,oRH)
if(_oz(z,8,e,s,gg)){oRH.wxVkey=1
}
oRH.wxXCkey=1
}
oPH.wxXCkey=1
xQH.wxXCkey=1
}
aLH.wxXCkey=1
tMH.wxXCkey=1
eNH.wxXCkey=1
_(r,lKH)
oJH.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_20";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_20();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/navbar/index.wxml'] = [$gwx_XC_20, './components/navbar/index.wxml'];else __wxAppCode__['components/navbar/index.wxml'] = $gwx_XC_20( './components/navbar/index.wxml' );
	;__wxRoute = "components/navbar/index";__wxRouteBegin = true;__wxAppCurrentFile__="components/navbar/index.js";define("components/navbar/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";(wx.mor_modules=wx.mor_modules||[]).push([[8268],{kn5v:function(t,e,a){var n=a("3+UJ");wx.env.USER_DATA_PATH,Component({properties:{title:{type:String,value:""},subTitle:{type:String,value:""},slotName:{type:String,value:""},hasPlaceholder:{type:Boolean,value:!0},backgroundColor:{type:String,value:"#fff"},showBackIcon:{type:Boolean,value:!0},returnUrl:{type:String,value:""},isCloseIcon:{type:Boolean,value:!1},haveHandleBackAction:{type:Boolean,value:!1}},data:{backgroundColorFinal:"transparent",isFirstPage:!1},attached:function(){var t=n.fx.getNavigationInfoSync(),e=t.statusBarHeight,a="android"===t.platform?48:44,r=e+a;this.setData({statusBarHeight:e,navigationBarHeight:a,totalBarHeight:r,backgroundColorFinal:this.properties.backgroundColor}),getCurrentPages().length<=1&&this.setData({isFirstPage:!0})},observers:{backgroundColor:function(t,e){this.setData({backgroundColorFinal:t})}},methods:{onTap:function(){this.triggerEvent("click")},handleBack:function(){if(this.properties.haveHandleBackAction)this.triggerEvent("onBack");else if(this.data.isFirstPage)wx.switchTab({url:"/pages/home/index"});else if(this.properties.returnUrl){var t=this.properties.returnUrl;try{(0,n.WO)(t)}catch(t){wx.navigateBack()}}else wx.navigateBack()}}})}},function(t){t.O(0,[9986,2993],(function(){return"kn5v",t(t.s="kn5v")})),t.O()}]);
},{isPage:false,isComponent:true,currentFile:'components/navbar/index.js'});require("components/navbar/index.js");