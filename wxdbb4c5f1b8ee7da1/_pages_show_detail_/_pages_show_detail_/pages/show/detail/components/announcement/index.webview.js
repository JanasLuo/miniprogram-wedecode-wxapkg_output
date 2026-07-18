$gwx16_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_0 || [];
function gz$gwx16_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'config']])
Z([3,'announcement'])
Z([3,'announcement-wrap'])
Z([3,'announcement-header'])
Z([a,[[6],[[7],[3,'config']],[3,'title']]])
Z([3,'content-wrapper'])
Z([3,'handleScroll'])
Z([3,'announcement-main'])
Z([1,true])
Z([3,'richContent'])
Z([[6],[[7],[3,'config']],[3,'content']])
Z([[7],[3,'buttonDisable']])
Z([3,'image-wrapper'])
Z([3,'arrow-indicator'])
Z([3,'https://obj.pipi.cn/festatic/common/image/b3dee858b190aad474ca7601a3911609.png'])
Z([3,'close'])
Z([a,[3,'announcement-button '],[[2,'?:'],[[7],[3,'buttonDisable']],[1,'disabled'],[1,'']]])
Z([a,[[6],[[7],[3,'config']],[3,'buttonText']]])
Z([[7],[3,'showRealNameModal']])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_0=true;
var x=['./pages/show/detail/components/announcement/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_0_1()
var cF=_v()
_(r,cF)
if(_oz(z,0,e,s,gg)){cF.wxVkey=1
var oH=_n('view')
_rz(z,oH,'class',1,e,s,gg)
var cI=_n('view')
_rz(z,cI,'class',2,e,s,gg)
var oJ=_n('view')
_rz(z,oJ,'class',3,e,s,gg)
var lK=_oz(z,4,e,s,gg)
_(oJ,lK)
_(cI,oJ)
var aL=_n('view')
_rz(z,aL,'class',5,e,s,gg)
var eN=_mz(z,'scroll-view',['bindscrolltolower',6,'class',1,'scrollY',2],[],e,s,gg)
var bO=_mz(z,'rich-text',['id',9,'nodes',1],[],e,s,gg)
_(eN,bO)
_(aL,eN)
var tM=_v()
_(aL,tM)
if(_oz(z,11,e,s,gg)){tM.wxVkey=1
var oP=_n('view')
_rz(z,oP,'class',12,e,s,gg)
var xQ=_mz(z,'image',['class',13,'src',1],[],e,s,gg)
_(oP,xQ)
_(tM,oP)
}
tM.wxXCkey=1
_(cI,aL)
var oR=_mz(z,'view',['bindtap',15,'class',1],[],e,s,gg)
var fS=_oz(z,17,e,s,gg)
_(oR,fS)
_(cI,oR)
_(oH,cI)
_(cF,oH)
}
var hG=_v()
_(r,hG)
if(_oz(z,18,e,s,gg)){hG.wxVkey=1
var cT=_n('real-name-modal')
_(hG,cT)
}
cF.wxXCkey=1
hG.wxXCkey=1
hG.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/announcement/index.wxml'] = [$gwx16_XC_0, './pages/show/detail/components/announcement/index.wxml'];else __wxAppCode__['pages/show/detail/components/announcement/index.wxml'] = $gwx16_XC_0( './pages/show/detail/components/announcement/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/show/detail/components/announcement/index.wxss'] = setCssToHead([".",[1],"announcement{-webkit-align-items:center;align-items:center;background:rgba(0,0,0,.4);bottom:0;display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center;left:0;position:fixed;right:0;top:0;touch-action:none;z-index:1000}\n.",[1],"announcement .",[1],"announcement-wrap{background:#fff;border-radius:",[0,20],";margin:0 ",[0,60],";padding:",[0,40],";width:100%}\n.",[1],"announcement .",[1],"announcement-header{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;font-size:",[0,34],";font-weight:700;height:",[0,96],";-webkit-justify-content:center;justify-content:center}\n.",[1],"announcement .",[1],"announcement-main{max-height:",[0,620],";overflow-x:hidden;overflow-y:scroll;word-break:break-all}\n.",[1],"announcement .",[1],"content-wrapper{position:relative}\n.",[1],"announcement .",[1],"image-wrapper{background:linear-gradient(hsla(0,0%,100%,.4),#fff 50%);bottom:0;position:absolute;width:100%}\n.",[1],"announcement .",[1],"arrow-indicator{-webkit-animation:move 3s linear infinite alternate;animation:move 3s linear infinite alternate;display:-webkit-flex;display:flex;height:",[0,40],";margin:auto;text-align:center;-webkit-transform:rotateZ(90deg);transform:rotateZ(90deg);width:",[0,40],"}\n.",[1],"announcement .",[1],"announcement-button{-webkit-align-items:center;align-items:center;background-image:linear-gradient(137deg,#fa3a3d,#f03d37);border-radius:",[0,44],";color:#fff;display:-webkit-flex;display:flex;font-size:",[0,30],";font-weight:700;height:",[0,88],";-webkit-justify-content:center;justify-content:center;margin-top:",[0,40],";text-align:center}\n.",[1],"announcement .",[1],"announcement-button.",[1],"disabled{background:#ccc}\n@-webkit-keyframes move{0%{-webkit-transform:rotateZ(90deg) translate(0,0);transform:rotateZ(90deg) translate(0,0)}\n50%{-webkit-transform:rotateZ(90deg) translate(",[0,-12],",0);transform:rotateZ(90deg) translate(",[0,-12],",0)}\n100%{-webkit-transform:rotateZ(90deg) translate(0,0);transform:rotateZ(90deg) translate(0,0)}\n}@keyframes move{0%{-webkit-transform:rotateZ(90deg) translate(0,0);transform:rotateZ(90deg) translate(0,0)}\n50%{-webkit-transform:rotateZ(90deg) translate(",[0,-12],",0);transform:rotateZ(90deg) translate(",[0,-12],",0)}\n100%{-webkit-transform:rotateZ(90deg) translate(0,0);transform:rotateZ(90deg) translate(0,0)}\n}",],undefined,{path:"./pages/show/detail/components/announcement/index.wxss"});
}