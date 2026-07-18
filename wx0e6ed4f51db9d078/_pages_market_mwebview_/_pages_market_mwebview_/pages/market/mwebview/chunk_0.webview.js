$gwx24_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx24_XC_0 || [];
function gz$gwx24_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx24_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx24_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx24_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showGetUserInfo']])
Z([[7],[3,'canGetUserInfo']])
Z([3,'userinfo-wrap'])
Z([3,'userinfo-avatar'])
Z([3,'userAvatarUrl'])
Z([3,'userinfo-nickname'])
Z([3,'userNickName'])
Z([3,'userinfo-tips'])
Z([3,'该页面需要获取你的公开信息（昵称、头像等）'])
Z([3,'userinfo-cntr'])
Z([3,'bindGetUserInfo'])
Z([3,'userinfo-button'])
Z([3,'getUserInfo'])
Z([3,'授权登录'])
Z([3,'请升级微信版本(-1)'])
Z([[7],[3,'canWebView']])
Z([[7],[3,'url']])
Z([3,'webPostMessage'])
Z(z[16])
Z([a,[[7],[3,'wsg']]])
Z([3,'请升级微信版本(-2)'])
})(__WXML_GLOBAL__.ops_cached.$gwx24_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx24_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx24_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx24_XC_0=true;
var x=['./pages/market/mwebview/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx24_XC_0_1()
var oB=_n('view')
var xC=_v()
_(oB,xC)
if(_oz(z,0,e,s,gg)){xC.wxVkey=1
var oD=_v()
_(xC,oD)
if(_oz(z,1,e,s,gg)){oD.wxVkey=1
var fE=_n('view')
_rz(z,fE,'class',2,e,s,gg)
var cF=_mz(z,'open-data',['class',3,'type',1],[],e,s,gg)
_(fE,cF)
var hG=_mz(z,'open-data',['class',5,'type',1],[],e,s,gg)
_(fE,hG)
var oH=_n('view')
_rz(z,oH,'class',7,e,s,gg)
var cI=_oz(z,8,e,s,gg)
_(oH,cI)
_(fE,oH)
var oJ=_n('view')
_rz(z,oJ,'class',9,e,s,gg)
var lK=_mz(z,'button',['bindgetuserinfo',10,'class',1,'openType',2],[],e,s,gg)
var aL=_oz(z,13,e,s,gg)
_(lK,aL)
_(oJ,lK)
_(fE,oJ)
_(oD,fE)
}
else{oD.wxVkey=2
var tM=_n('view')
var eN=_oz(z,14,e,s,gg)
_(tM,eN)
_(oD,tM)
}
oD.wxXCkey=1
}
else{xC.wxVkey=2
var bO=_v()
_(xC,bO)
if(_oz(z,15,e,s,gg)){bO.wxVkey=1
var oP=_v()
_(bO,oP)
if(_oz(z,16,e,s,gg)){oP.wxVkey=1
var xQ=_mz(z,'web-view',['bindmessage',17,'src',1],[],e,s,gg)
_(oP,xQ)
}
else{oP.wxVkey=2
var oR=_n('view')
var fS=_oz(z,19,e,s,gg)
_(oR,fS)
_(oP,oR)
}
oP.wxXCkey=1
}
else{bO.wxVkey=2
var cT=_n('view')
var hU=_oz(z,20,e,s,gg)
_(cT,hU)
_(bO,cT)
}
bO.wxXCkey=1
}
xC.wxXCkey=1
_(r,oB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx24_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx24_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/market/mwebview/index.wxml'] = [$gwx24_XC_0, './pages/market/mwebview/index.wxml'];else __wxAppCode__['pages/market/mwebview/index.wxml'] = $gwx24_XC_0( './pages/market/mwebview/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/market/mwebview/index.wxss'] = setCssToHead([".",[1],"userinfo-avatar{border-radius:",[0,5],";display:block;height:",[0,100],";margin:",[0,80]," auto 0;overflow:hidden;width:",[0,100],"}\n.",[1],"userinfo-nickname{color:#333;display:block;font-size:",[0,30],";height:",[0,40],";line-height:",[0,40],";margin-top:",[0,20],";text-align:center}\n.",[1],"userinfo-tips{color:#333;font-size:",[0,26],";height:",[0,50],";line-height:",[0,50],";margin-top:",[0,55],";text-align:center}\n.",[1],"userinfo-cntr{margin-top:",[0,35],"}\n.",[1],"userinfo-cntr .",[1],"userinfo-button{background-color:#1aac19;border-radius:",[0,10],";border-width:0;color:#fff;width:",[0,560],"}\n.",[1],"upgrade-tips{font-size:",[0,30],";height:",[0,50],";line-height:",[0,50],";text-align:center;width:100%}\n",],undefined,{path:"./pages/market/mwebview/index.wxss"});
}