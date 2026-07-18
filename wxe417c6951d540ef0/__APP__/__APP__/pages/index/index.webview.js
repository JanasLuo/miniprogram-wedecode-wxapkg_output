$gwx_XC_32=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_32 || [];
function gz$gwx_XC_32_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_32_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_32_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_32_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handleNotLogin'])
Z([3,'container'])
Z([[2,'!'],[[7],[3,'isShowBgImage']]])
Z([3,''])
Z(z[3])
Z([3,'bg-img'])
Z([3,'false'])
Z([3,'widthFix'])
Z([[7],[3,'notLoggedInBgImg']])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'isLogin']],[[2,'!'],[[7],[3,'showJDMySubPage']]]],[[7],[3,'webViewUrl']]])
Z([3,'onWebViewError'])
Z([3,'onWebViewLoad'])
Z([[7],[3,'webViewUrl']])
Z([[7],[3,'showJDMySubPage']])
Z([3,'newpageUnactived'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_32_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_32_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_32=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_32=true;
var x=['./pages/index/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_32_1()
var oX8=_mz(z,'view',['bindtap',0,'class',1,'hidden',1],[],e,s,gg)
var cY8=_mz(z,'image',['binderror',3,'bindload',1,'class',2,'lazyLoad',3,'mode',4,'src',5],[],e,s,gg)
_(oX8,cY8)
_(r,oX8)
var cV8=_v()
_(r,cV8)
if(_oz(z,9,e,s,gg)){cV8.wxVkey=1
var oZ8=_n('view')
var l18=_mz(z,'web-view',['binderror',10,'bindload',1,'src',2],[],e,s,gg)
_(oZ8,l18)
_(cV8,oZ8)
}
var hW8=_v()
_(r,hW8)
if(_oz(z,13,e,s,gg)){hW8.wxVkey=1
var a28=_n('jdmy')
_rz(z,a28,'bind:unactived',14,e,s,gg)
_(hW8,a28)
}
cV8.wxXCkey=1
hW8.wxXCkey=1
hW8.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_32";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
if(typeof(outerGlobal.__webview_engine_version__)!='undefined'&&outerGlobal.__webview_engine_version__+1e-6>=0.02+1e-6&&outerGlobal.__mergeData__)
{
env=outerGlobal.__mergeData__(env,dd);
}
try{
main(env,{},root,global);
_tsd(root)
if(typeof(outerGlobal.__webview_engine_version__)=='undefined'|| outerGlobal.__webview_engine_version__+1e-6<0.01+1e-6){return _ev(root);}
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_32();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/index/index.wxml'] = [$gwx_XC_32, './pages/index/index.wxml'];else __wxAppCode__['pages/index/index.wxml'] = $gwx_XC_32( './pages/index/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/index/index.wxss'] = setCssToHead([".",[1],"container{width:",[0,750],"}\n.",[1],"bg-img{width:100%}\n.",[1],"btn-fixed-wrapper{background:#fff;bottom:0;display:flex;justify-content:center;left:0;padding:",[0,30]," 0;position:fixed;width:100%;z-index:100}\n.",[1],"btn-fixed{background-image:url(\x22https://img14.360buyimg.com/imagetools/jfs/t1/182870/18/15863/21573/60fe66edE9d822218/84f54b78b38196e8.png\x22);background-repeat:no-repeat;background-size:100% 100%;height:",[0,110],";width:",[0,690],"}\n",],undefined,{path:"./pages/index/index.wxss"});
}