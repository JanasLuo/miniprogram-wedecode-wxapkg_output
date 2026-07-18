$gwx46_XC_43=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx46_XC_43 || [];
function gz$gwx46_XC_43_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx46_XC_43_1)return __WXML_GLOBAL__.ops_cached.$gwx46_XC_43_1
__WXML_GLOBAL__.ops_cached.$gwx46_XC_43_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onBtnTap'])
Z([3,'bottom-btn-content'])
Z([[2,'?:'],[[7],[3,'canShare']],[1,'share'],[1,'']])
Z([a,[3,'color:'],[[2,'?:'],[[2,'==='],[[7],[3,'backgroundColor']],[1,'#FF2727']],[1,'#ffffff'],[1,'#FF2727']],[3,';']])
Z([[7],[3,'showIcon']])
Z([3,'icon'])
Z([[7],[3,'iconUrl']])
Z([a,[3,'width:'],[[7],[3,'iconWidth']],[3,'rpx;height:'],[[7],[3,'iconHeight']],[3,'rpx;']])
})(__WXML_GLOBAL__.ops_cached.$gwx46_XC_43_1);return __WXML_GLOBAL__.ops_cached.$gwx46_XC_43_1
}
__WXML_GLOBAL__.ops_set.$gwx46_XC_43=z;
__WXML_GLOBAL__.ops_init.$gwx46_XC_43=true;
var x=['./pepper/pages/activities/join-group-assist-activity/components/press-btn/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx46_XC_43_1()
var f7V=_mz(z,'button',['bindtap',0,'class',1,'openType',1,'style',2],[],e,s,gg)
var c8V=_v()
_(f7V,c8V)
if(_oz(z,4,e,s,gg)){c8V.wxVkey=1
var h9V=_mz(z,'image',['class',5,'src',1,'style',2],[],e,s,gg)
_(c8V,h9V)
}
c8V.wxXCkey=1
c8V.wxXCkey=3
_(r,f7V)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx46_XC_43";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx46_XC_43();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pepper/pages/activities/join-group-assist-activity/components/press-btn/index.wxml'] = [$gwx46_XC_43, './pepper/pages/activities/join-group-assist-activity/components/press-btn/index.wxml'];else __wxAppCode__['pepper/pages/activities/join-group-assist-activity/components/press-btn/index.wxml'] = $gwx46_XC_43( './pepper/pages/activities/join-group-assist-activity/components/press-btn/index.wxml' );
	;__wxRoute = "pepper/pages/activities/join-group-assist-activity/components/press-btn/index";__wxRouteBegin = true;__wxAppCurrentFile__="pepper/pages/activities/join-group-assist-activity/components/press-btn/index.js";define("pepper/pages/activities/join-group-assist-activity/components/press-btn/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({options:{virtualHost:!0,addGlobalClass:!1},properties:{text:{type:String,value:""},backgroundColor:{type:String,value:"#FF2727"},btnPadding:{type:Number,value:1},height:{type:Number,value:90},width:{type:Number,value:0},showIcon:{type:Boolean,value:!1},showBorder:{type:Boolean,value:!1},iconUrl:{type:String,value:"https://p0.meituan.net/travelcube/3f18b1839012143d16eb32a26974a74c1148.png"},iconWidth:{type:String,value:"40"},iconHeight:{type:String,value:"40"},canShare:{type:Boolean,value:!1},btnBackgroundImage:{type:String,value:"linear-gradient(90deg, #FF5600, #FF0000)"}},data:{height:90},methods:{onBtnTap:function(){this.triggerEvent("onBtnTap")}}});
},{isPage:false,isComponent:true,currentFile:'pepper/pages/activities/join-group-assist-activity/components/press-btn/index.js'});require("pepper/pages/activities/join-group-assist-activity/components/press-btn/index.js");