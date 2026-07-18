$gwx16_XC_56=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_56 || [];
function gz$gwx16_XC_56_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_56_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_56_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_56_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onLabelClick'])
Z([3,'label-content'])
Z([[2,'==='],[[6],[[7],[3,'relievedTagVO']],[3,'isRelieved']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_56_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_56_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_56=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_56=true;
var x=['./pages/show/detail/components/see-label/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_56_1()
var cHM=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var hIM=_v()
_(cHM,hIM)
if(_oz(z,2,e,s,gg)){hIM.wxVkey=1
}
hIM.wxXCkey=1
_(r,cHM)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_56";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_56();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/see-label/index.wxml'] = [$gwx16_XC_56, './pages/show/detail/components/see-label/index.wxml'];else __wxAppCode__['pages/show/detail/components/see-label/index.wxml'] = $gwx16_XC_56( './pages/show/detail/components/see-label/index.wxml' );
	;__wxRoute = "pages/show/detail/components/see-label/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/show/detail/components/see-label/index.js";define("pages/show/detail/components/see-label/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e={one:"https://p0.meituan.net/myvideodistribute/fd841a9541d9472b9f9bb6a1e82a374927898.png",two:"https://p0.meituan.net/myvideodistribute/afb1a2551153dd0e6f7f9a5e71854a0b34439.png",three:"https://p0.meituan.net/myvideodistribute/0bb67adef6bf18429152b6f656d632e735562.png",four:"https://p0.meituan.net/myvideodistribute/1bcd96d3b1b7b3f3ca962f6b74145a0d48185.png"};Component({properties:{relievedTagVO:{type:Object,value:{}}},data:{labelBg:""},observers:{relievedTagVO:function(){this.getHeight()}},ready:function(){this.getHeight()},methods:{getHeight:function(){var e=this,t=wx.createSelectorQuery().in(this);t.select("#label-content-list").boundingClientRect(),t.exec((function(t){e.setLabelBg(t[0].height)}))},setLabelBg:function(t){var i;i=t<20?"one":t<40?"two":t<60?"three":"four",this.setData({labelBg:e[i]})},onLabelClick:function(e){var t=this.data.relievedTagVO;getApp().goto("/pages/showsubs/webview/webview?url="+encodeURIComponent(t.url))}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/show/detail/components/see-label/index.js'});require("pages/show/detail/components/see-label/index.js");