$gwx_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_0 || [];
function gz$gwx_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[7],[3,'customUI']]])
Z([[7],[3,'showUserInfoModal']])
Z([3,'layer'])
Z([3,'container'])
Z([3,'title'])
Z([a,[[7],[3,'title']]])
Z([3,'desc'])
Z([a,[3,' '],[[7],[3,'desc']],[3,' ']])
Z([[7],[3,'enableGetUserprofile']])
Z([[7],[3,'hasGetUserProfile']])
Z([3,'getUserInfo'])
Z([3,'btn'])
Z([3,'去设置'])
Z(z[10])
Z(z[11])
Z(z[10])
Z(z[12])
Z([3,'showUserinfoMask'])
Z(z[11])
Z(z[12])
Z(z[10])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_0=true;
var x=['./components/auth-userinfo/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_0_1()
var fGM=_v()
_(r,fGM)
if(_oz(z,0,e,s,gg)){fGM.wxVkey=1
var cHM=_v()
_(fGM,cHM)
if(_oz(z,1,e,s,gg)){cHM.wxVkey=1
var hIM=_n('view')
_rz(z,hIM,'class',2,e,s,gg)
var oJM=_n('view')
_rz(z,oJM,'class',3,e,s,gg)
var oLM=_n('view')
_rz(z,oLM,'class',4,e,s,gg)
var lMM=_oz(z,5,e,s,gg)
_(oLM,lMM)
_(oJM,oLM)
var aNM=_n('view')
_rz(z,aNM,'class',6,e,s,gg)
var tOM=_oz(z,7,e,s,gg)
_(aNM,tOM)
_(oJM,aNM)
var cKM=_v()
_(oJM,cKM)
if(_oz(z,8,e,s,gg)){cKM.wxVkey=1
var ePM=_v()
_(cKM,ePM)
if(_oz(z,9,e,s,gg)){ePM.wxVkey=1
var bQM=_mz(z,'button',['bindtap',10,'class',1],[],e,s,gg)
var oRM=_oz(z,12,e,s,gg)
_(bQM,oRM)
_(ePM,bQM)
}
else{ePM.wxVkey=2
var xSM=_mz(z,'button',['bindgetuserinfo',13,'class',1,'openType',2],[],e,s,gg)
var oTM=_oz(z,16,e,s,gg)
_(xSM,oTM)
_(ePM,xSM)
}
ePM.wxXCkey=1
}
else{cKM.wxVkey=2
var fUM=_mz(z,'button',['bindtap',17,'class',1],[],e,s,gg)
var cVM=_oz(z,19,e,s,gg)
_(fUM,cVM)
_(cKM,fUM)
}
cKM.wxXCkey=1
_(hIM,oJM)
_(cHM,hIM)
}
cHM.wxXCkey=1
}
else{fGM.wxVkey=2
var hWM=_n('slot')
_rz(z,hWM,'bindtap',20,e,s,gg)
_(fGM,hWM)
}
fGM.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/auth-userinfo/index.wxml'] = [$gwx_XC_0, './components/auth-userinfo/index.wxml'];else __wxAppCode__['components/auth-userinfo/index.wxml'] = $gwx_XC_0( './components/auth-userinfo/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['components/auth-userinfo/index.wxss'] = setCssToHead(["wx-button{margin:0;padding:0}\nwx-button::after{border:none}\n.",[1],"layer{background-color:rgba(0,0,0,.6);color:#373737;font-size:",[0,32],";height:100%;-webkit-justify-content:center;justify-content:center;left:0;position:fixed;text-align:center;top:0;width:100%;z-index:9999}\n.",[1],"container,.",[1],"layer{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex}\n.",[1],"container{background-color:#fff;border-radius:",[0,24],";box-sizing:border-box;-webkit-flex-direction:column;flex-direction:column;height:",[0,386],";padding:",[0,40]," ",[0,60],";width:",[0,540],"}\n.",[1],"title{color:#000;font-family:PingFang SC;font-size:",[0,34],";font-style:normal;font-weight:600;line-height:",[0,48],";opacity:.9}\n.",[1],"desc{color:#000;font-size:",[0,28],";font-weight:400;height:",[0,84],";line-height:",[0,42],";margin-top:",[0,24],";opacity:.6;white-space:normal;width:100%}\n.",[1],"btn,.",[1],"desc{display:-webkit-flex;display:flex;font-family:PingFang SC;font-style:normal;-webkit-justify-content:center;justify-content:center}\n.",[1],"btn{-webkit-align-items:center;align-items:center;background:#5182f7;border-radius:",[0,86],";color:#fff;font-size:",[0,32],";font-weight:600;height:",[0,86],";line-height:",[0,45],";margin-top:",[0,60],";width:",[0,420],"}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./components/auth-userinfo/index.wxss:1:27)",{path:"./components/auth-userinfo/index.wxss"});
}