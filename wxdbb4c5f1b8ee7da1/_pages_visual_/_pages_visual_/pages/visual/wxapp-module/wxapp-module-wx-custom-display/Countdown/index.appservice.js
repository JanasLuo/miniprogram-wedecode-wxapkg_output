$gwx36_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx36_XC_5 || [];
function gz$gwx36_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx36_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx36_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx36_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'countdown'])
Z([[7],[3,'dealedStyle']])
Z([[2,'!'],[[2,'!'],[[7],[3,'leftd']]]])
Z(z[2])
})(__WXML_GLOBAL__.ops_cached.$gwx36_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx36_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx36_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx36_XC_5=true;
var x=['./pages/visual/wxapp-module/wxapp-module-wx-custom-display/Countdown/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx36_XC_5_1()
var xIB=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var oJB=_v()
_(xIB,oJB)
if(_oz(z,2,e,s,gg)){oJB.wxVkey=1
}
var fKB=_v()
_(xIB,fKB)
if(_oz(z,3,e,s,gg)){fKB.wxVkey=1
}
oJB.wxXCkey=1
fKB.wxXCkey=1
_(r,xIB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx36_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx36_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/visual/wxapp-module/wxapp-module-wx-custom-display/Countdown/index.wxml'] = [$gwx36_XC_5, './pages/visual/wxapp-module/wxapp-module-wx-custom-display/Countdown/index.wxml'];else __wxAppCode__['pages/visual/wxapp-module/wxapp-module-wx-custom-display/Countdown/index.wxml'] = $gwx36_XC_5( './pages/visual/wxapp-module/wxapp-module-wx-custom-display/Countdown/index.wxml' );
	;__wxRoute = "pages/visual/wxapp-module/wxapp-module-wx-custom-display/Countdown/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/visual/wxapp-module/wxapp-module-wx-custom-display/Countdown/index.js";define("pages/visual/wxapp-module/wxapp-module-wx-custom-display/Countdown/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
getApp().MovieComponent({properties:{compData:{type:Object,observer(t){const{endTime:e}=t;this.getLeftTime(e),this.setData({compData:t})}},compProps:{type:Object,observer(t){this.setData({compProps:t})}},compStyle:{type:String|Object,observer(t){"object"==typeof style&&(t=this.styleObjToString(t)),this.setData({dealedStyle:t})}},compId:{type:String,observer(t){this.setData({compId:t})}},dataForobj:{type:Object,observer(t){this.setData({dataForobj:t})}}},data:{leftd:0,lefth:0,leftm:0,lefts:0,formatLefth:"",formatLeftm:"",formatLefts:""},methods:{getLeftTime(t){if(!t)return void this.setData({formatLefth:"00",formatLeftm:"00",formatLefts:"00"});const e=new Date(t),o=new Date;let a=e.getTime()-o.getTime();a<0&&(a=0);const s=Math.floor(a/864e5),r=Math.floor(a/36e5%24),f=Math.floor(a/6e4%60),m=Math.floor(a/1e3%60),i=t=>{let e=String(t);return e.length<2&&(e="0"+e),e};this.setData({leftd:s,lefth:r,leftm:f,lefts:m,formatLefth:i(r),formatLeftm:i(f),formatLefts:i(m)})},styleObjToString:t=>Object.keys(t).map(e=>{const o=e.replace(/([A-Z])/g,"-$1").toLowerCase();return t[e]?`${o}:${t[e]}!important`:""}).join(";")},lifetimes:{attached(){const{compData:t}=this.data,{endTime:e}=t;setInterval(this.getLeftTime.bind(this,e),1e3)}}});
},{isPage:false,isComponent:true,currentFile:'pages/visual/wxapp-module/wxapp-module-wx-custom-display/Countdown/index.js'});require("pages/visual/wxapp-module/wxapp-module-wx-custom-display/Countdown/index.js");