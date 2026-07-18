$gwx_XC_98=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_98 || [];
function gz$gwx_XC_98_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_98_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_98_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_98_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'navigtaion-class '],[[2,'&&'],[[7],[3,'hide']],[1,'hide']]])
Z([a,[3,'padding-top: '],[[7],[3,'navigtaionHeight']],[3,'px']])
Z([a,[3,'fixed-navigtaion navigtaion-class '],z[0][2],[3,' '],[[2,'&&'],[[7],[3,'isIphone']],[1,'ios']],[3,' '],[[2,'&&'],[[7],[3,'showBackImage']],[1,'show-back']],[3,' '],[[2,'&&'],[[7],[3,'navBgImage']],[1,'nav-bg-image']],[3,' '],[[2,'&&'],[[7],[3,'navBgImgColor']],[1,'nav-linear-color']]])
Z([a,z[1][1],z[1][2],[3,'px;background-color:'],[[7],[3,'navBgColor']],[3,';'],[[7],[3,'customStyle']]])
Z([[7],[3,'showBackImage']])
Z([3,'back'])
Z([3,'back-container'])
Z(z[4])
Z([3,'back-image'])
Z([[7],[3,'backImageStyle']])
Z([3,'navi-text'])
Z([[7],[3,'navigationTextStyle']])
Z([a,[[7],[3,'navigationText']]])
Z([[7],[3,'customBtns']])
Z([3,'index'])
Z([[2,'!'],[[7],[3,'isDefaultShare']]])
Z([3,'customBtnClicked'])
Z([[7],[3,'index']])
Z([[6],[[7],[3,'item']],[3,'extraStyle']])
Z([[6],[[7],[3,'item']],[3,'src']])
Z([[6],[[7],[3,'item']],[3,'extraImageStyle']])
Z([[7],[3,'isDefaultShare']])
Z(z[16])
Z([3,'defaultShareBtn'])
Z(z[17])
Z([3,'none'])
Z([[2,'?:'],[[7],[3,'isDefaultShare']],[1,'share'],[1,'']])
Z([1,true])
Z(z[18])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_98_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_98_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_98=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_98=true;
var x=['./pages/show/components/navigation/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_98_1()
var f50C=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
_(r,f50C)
var c60C=_mz(z,'view',['class',2,'style',1],[],e,s,gg)
var h70C=_v()
_(c60C,h70C)
if(_oz(z,4,e,s,gg)){h70C.wxVkey=1
var o80C=_mz(z,'view',['bindtap',5,'class',1],[],e,s,gg)
var c90C=_v()
_(o80C,c90C)
if(_oz(z,7,e,s,gg)){c90C.wxVkey=1
var o00C=_mz(z,'view',['class',8,'style',1],[],e,s,gg)
_(c90C,o00C)
}
c90C.wxXCkey=1
_(h70C,o80C)
}
var lAAD=_mz(z,'view',['class',10,'style',1],[],e,s,gg)
var aBAD=_oz(z,12,e,s,gg)
_(lAAD,aBAD)
_(c60C,lAAD)
var tCAD=_v()
_(c60C,tCAD)
var eDAD=function(oFAD,bEAD,xGAD,gg){
var fIAD=_v()
_(xGAD,fIAD)
if(_oz(z,15,oFAD,bEAD,gg)){fIAD.wxVkey=1
var hKAD=_mz(z,'view',['bindtap',16,'data-index',1,'style',2],[],oFAD,bEAD,gg)
var oLAD=_mz(z,'image',['src',19,'style',1],[],oFAD,bEAD,gg)
_(hKAD,oLAD)
_(fIAD,hKAD)
}
var cJAD=_v()
_(xGAD,cJAD)
if(_oz(z,21,oFAD,bEAD,gg)){cJAD.wxVkey=1
var cMAD=_mz(z,'button',['bindtap',22,'class',1,'data-index',2,'hoverClass',3,'openType',4,'plain',5,'style',6],[],oFAD,bEAD,gg)
_(cJAD,cMAD)
}
fIAD.wxXCkey=1
cJAD.wxXCkey=1
return xGAD
}
tCAD.wxXCkey=2
_2z(z,13,eDAD,e,s,gg,tCAD,'item','index','index')
h70C.wxXCkey=1
_(r,c60C)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_98";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_98();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/components/navigation/index.wxml'] = [$gwx_XC_98, './pages/show/components/navigation/index.wxml'];else __wxAppCode__['pages/show/components/navigation/index.wxml'] = $gwx_XC_98( './pages/show/components/navigation/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/show/components/navigation/index.wxss'] = setCssToHead([".",[1],"navigtaion-class{height:",[0,90],";overflow:hidden;transition:height .3s linear,padding-top .3s linear;width:100%}\n.",[1],"navigtaion-class.",[1],"hide{height:0!important;padding-top:0!important}\n.",[1],"fixed-navigtaion{-webkit-align-items:flex-end;align-items:flex-end;background-color:#1f1f26;color:#fff;display:-webkit-flex;display:flex;-webkit-justify-content:flex-start;justify-content:flex-start;left:0;position:fixed;top:0;z-index:9999}\n.",[1],"fixed-navigtaion .",[1],"navi-text{-webkit-flex:1;flex:1;font-size:",[0,36],";font-weight:500;margin-bottom:",[0,24],";margin-left:",[0,20],";overflow:hidden;text-align:left;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"fixed-navigtaion .",[1],"back-container{box-sizing:border-box;height:",[0,54],";margin-bottom:",[0,20],";margin-left:",[0,14],";padding:",[0,16]," 0 ",[0,16]," ",[0,16],";width:",[0,38],"}\n.",[1],"fixed-navigtaion .",[1],"back-image{border-bottom:",[0,4]," solid #fff;border-left:",[0,4]," solid #fff;-webkit-flex-shrink:0;flex-shrink:0;height:",[0,22],";-webkit-transform:rotate(45deg);transform:rotate(45deg);-webkit-transform-origin:center;transform-origin:center;width:",[0,22],"}\n.",[1],"fixed-navigtaion.",[1],"ios .",[1],"navi-text{padding-right:",[0,20],";text-align:center}\n.",[1],"fixed-navigtaion.",[1],"show-back .",[1],"navi-text{padding-right:",[0,72],"}\n.",[1],"fixed-navigtaion.",[1],"nav-bg-image{background:url(https://obj.pipi.cn/festatic/common/image/05d2aab347ab70263ecc446701bc3035.png)no-repeat bottom;background-size:cover}\n.",[1],"fixed-navigtaion.",[1],"nav-linear-color{background-image:linear-gradient(269deg,#ef3d37 2%,#e5193a 99%)}\n",],undefined,{path:"./pages/show/components/navigation/index.wxss"});
}