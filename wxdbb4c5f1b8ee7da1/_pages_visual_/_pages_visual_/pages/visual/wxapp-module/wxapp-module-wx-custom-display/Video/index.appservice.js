$gwx36_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx36_XC_6 || [];
function gz$gwx36_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx36_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx36_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx36_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'custom-interact-video container'])
Z([a,[3,'margin:'],[[6],[[7],[3,'compStyle']],[3,'margin']],[3,';background-color:'],[[2,'?:'],[[6],[[7],[3,'compStyle']],[3,'backgroundColor']],[[6],[[7],[3,'compStyle']],[3,'backgroundColor']],[1,'']],[3,';']])
Z([[6],[[7],[3,'compStyle']],[3,'backgroundImageBorder']])
Z([[2,'=='],[[6],[[7],[3,'compData']],[3,'showTitle']],[1,true]])
})(__WXML_GLOBAL__.ops_cached.$gwx36_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx36_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx36_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx36_XC_6=true;
var x=['./pages/visual/wxapp-module/wxapp-module-wx-custom-display/Video/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx36_XC_6_1()
var hMB=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var oNB=_v()
_(hMB,oNB)
if(_oz(z,2,e,s,gg)){oNB.wxVkey=1
}
var cOB=_v()
_(hMB,cOB)
if(_oz(z,3,e,s,gg)){cOB.wxVkey=1
}
oNB.wxXCkey=1
cOB.wxXCkey=1
_(r,hMB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx36_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx36_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/visual/wxapp-module/wxapp-module-wx-custom-display/Video/index.wxml'] = [$gwx36_XC_6, './pages/visual/wxapp-module/wxapp-module-wx-custom-display/Video/index.wxml'];else __wxAppCode__['pages/visual/wxapp-module/wxapp-module-wx-custom-display/Video/index.wxml'] = $gwx36_XC_6( './pages/visual/wxapp-module/wxapp-module-wx-custom-display/Video/index.wxml' );
	;__wxRoute = "pages/visual/wxapp-module/wxapp-module-wx-custom-display/Video/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/visual/wxapp-module/wxapp-module-wx-custom-display/Video/index.js";define("pages/visual/wxapp-module/wxapp-module-wx-custom-display/Video/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){let t=getApp();t.MovieComponent({properties:{compData:{type:Object,observer(t){this.setData({compData:t}),this.getVideoSrc()}},compProps:{type:Object,observer(t){this.setData({compProps:t})}},compStyle:{type:Object,observer(t){this.setData({compStyle:t})}},compId:{type:String,observer(t){this.setData({compId:t})}},attr:{type:Object,observer(t){this.setData({attr:t})}}},methods:{coreBind(t){const{currentTarget:e,target:a,type:s}=t,{dataset:r}=e||a,{attr:o}=r,i=o&&(o["catch"+s]||o["bind"+s]),c={name:i,event:t,dataset:r,isCatch:o&&!!o["catch"+s]};i?this.triggerEvent("bind",c):this.triggerEvent("bind",{event:t,dataset:r})},onBind({detail:t}){t&&this.triggerEvent("bind",t)},onPlay(){this.stats("view","b_movie_tangramVisualVideo_mv")},async getVideoSrc(){const e=this,{src:a,id:s,poster:r}=this.data&&this.data.compData||{};a&&e.setData({src:a,poster:r}),s&&await t.request().get("/sns/common/content/query.json").send({contentId:s}).header("content-type","application/json").host("api").end().then(t=>{const{data:a={},success:s}=t&&t.body||{},{video:o={},title:i}=a,{imgUrl:c="",url:n=""}=o;s?e.setData({title:i,src:n,poster:r||c}):e.reportError({message:"获取视频信息失败",err:t.data})}).catch(t=>{e.reportError({message:"get video url - 获取内容中心视频: "+t.name,err:t})})}},lifetimes:{async ready(){await this.getVideoSrc()}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/visual/wxapp-module/wxapp-module-wx-custom-display/Video/index.js'});require("pages/visual/wxapp-module/wxapp-module-wx-custom-display/Video/index.js");