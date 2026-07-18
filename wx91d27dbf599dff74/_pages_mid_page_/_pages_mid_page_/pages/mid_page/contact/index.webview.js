$gwx8_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_0 || [];
function gz$gwx8_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[10],[[7],[3,'toast']]])
Z([3,'toast'])
Z([3,'container'])
Z([a,[3,'padding-top: '],[[7],[3,'navHeight']],[3,'px;']])
Z([3,'bg-img'])
Z([[7],[3,'imageBg']])
Z([a,z[3][1],z[3][2],z[3][3]])
Z([3,'main-content'])
Z([3,'nav-wrapper'])
Z([3,'setNavInfo'])
Z([[7],[3,'navBarData']])
Z([3,'container-main'])
Z([a,[3,'container-logo container-logo-'],[[6],[[7],[3,'contactData']],[3,'length']]])
Z([[2,'>'],[[6],[[7],[3,'contactData']],[3,'length']],[1,0]])
Z([3,'container-contact'])
Z([3,'container-title'])
Z([3,'已选择通讯录好友'])
Z([3,'container-wrapper'])
Z([3,'contact'])
Z([[7],[3,'contactData']])
Z([3,'phoneNum'])
Z([3,'container-data'])
Z([3,'container-name'])
Z([a,[[12],[[6],[[7],[3,'common']],[3,'setTxt']],[[5],[[5],[[6],[[7],[3,'contact']],[3,'bookName']]],[1,1]]]])
Z([3,'container-number'])
Z([a,[[12],[[6],[[7],[3,'common']],[3,'setTxt']],[[5],[[5],[[6],[[7],[3,'contact']],[3,'phoneNum']]],[1,3]]]])
Z([a,[3,'btn-area btn-area-'],[[2,'?:'],[[2,'>='],[[6],[[7],[3,'contactData']],[3,'length']],[[7],[3,'maxContact']]],[1,'full'],[[6],[[7],[3,'contactData']],[3,'length']]]])
Z([3,'none'])
Z([3,'false'])
Z([[2,'||'],[[2,'=='],[[6],[[7],[3,'contactData']],[3,'length']],[1,0]],[[2,'>='],[[6],[[7],[3,'contactData']],[3,'length']],[[7],[3,'maxContact']]]])
Z([3,'btn-tips'])
Z([a,[[2,'?:'],[[2,'=='],[[6],[[7],[3,'contactData']],[3,'length']],[1,0]],[1,'多次授权通讯录 邀请好友得奖励'],[1,'可选好友已满 导入后再添加~']]])
Z([[2,'<'],[[6],[[7],[3,'contactData']],[3,'length']],[[7],[3,'maxContact']]])
Z([3,'inviteContact'])
Z([3,'btn-invite'])
Z([a,[[2,'?:'],[[2,'=='],[[6],[[7],[3,'contactData']],[3,'length']],[1,0]],[1,'选择通讯录好友'],[1,'继续选择好友']]])
Z(z[13])
Z([3,'returnToPage'])
Z([3,'btn-confirm'])
Z([3,'confirm'])
Z([3,'确认导入'])
Z(z[37])
Z([3,'btn-return'])
Z([3,'return'])
Z([3,'返回'])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_0=true;
var x=['./pages/mid_page/contact/index.wxml','../../../common/toast/toast.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_0_1()
var oB=e_[x[0]].i
_ai(oB,x[1],e_,x[0],2,2)
var xC=_v()
_(r,xC)
var oD=_oz(z,1,e,s,gg)
var fE=_gd(x[0],oD,e_,d_)
if(fE){
var cF=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
xC.wxXCkey=3
fE(cF,cF,xC,gg)
gg.f=cur_globalf
}
else _w(oD,x[0],3,14)
var hG=_mz(z,'view',['class',2,'style',1],[],e,s,gg)
var oH=_mz(z,'image',['class',4,'src',1,'style',2],[],e,s,gg)
_(hG,oH)
var cI=_n('view')
_rz(z,cI,'class',7,e,s,gg)
var oJ=_n('view')
_rz(z,oJ,'class',8,e,s,gg)
var lK=_mz(z,'nav-bar',['bindgetnavinfo',9,'navBarData',1],[],e,s,gg)
_(oJ,lK)
_(cI,oJ)
var aL=_n('view')
_rz(z,aL,'class',11,e,s,gg)
var eN=_n('view')
_rz(z,eN,'class',12,e,s,gg)
_(aL,eN)
var tM=_v()
_(aL,tM)
if(_oz(z,13,e,s,gg)){tM.wxVkey=1
var bO=_n('view')
_rz(z,bO,'class',14,e,s,gg)
var oP=_n('view')
_rz(z,oP,'class',15,e,s,gg)
var xQ=_oz(z,16,e,s,gg)
_(oP,xQ)
_(bO,oP)
var oR=_n('view')
_rz(z,oR,'class',17,e,s,gg)
var fS=_v()
_(oR,fS)
var cT=function(oV,hU,cW,gg){
var lY=_n('view')
_rz(z,lY,'class',21,oV,hU,gg)
var aZ=_n('view')
_rz(z,aZ,'class',22,oV,hU,gg)
var t1=_oz(z,23,oV,hU,gg)
_(aZ,t1)
_(lY,aZ)
var e2=_n('view')
_rz(z,e2,'class',24,oV,hU,gg)
var b3=_oz(z,25,oV,hU,gg)
_(e2,b3)
_(lY,e2)
_(cW,lY)
return cW
}
fS.wxXCkey=2
_2z(z,19,cT,e,s,gg,fS,'contact','index','phoneNum')
_(bO,oR)
_(tM,bO)
}
var o4=_mz(z,'view',['class',26,'hoverClass',1,'hoverStopPropagation',2],[],e,s,gg)
var x5=_v()
_(o4,x5)
if(_oz(z,29,e,s,gg)){x5.wxVkey=1
var c8=_n('view')
_rz(z,c8,'class',30,e,s,gg)
var h9=_oz(z,31,e,s,gg)
_(c8,h9)
_(x5,c8)
}
var o6=_v()
_(o4,o6)
if(_oz(z,32,e,s,gg)){o6.wxVkey=1
var o0=_mz(z,'view',['bind:tap',33,'class',1],[],e,s,gg)
var cAB=_oz(z,35,e,s,gg)
_(o0,cAB)
_(o6,o0)
}
var f7=_v()
_(o4,f7)
if(_oz(z,36,e,s,gg)){f7.wxVkey=1
var oBB=_mz(z,'view',['bind:tap',37,'class',1,'data-btntype',2],[],e,s,gg)
var lCB=_oz(z,40,e,s,gg)
_(oBB,lCB)
_(f7,oBB)
}
var aDB=_mz(z,'view',['bind:tap',41,'class',1,'data-btntype',2],[],e,s,gg)
var tEB=_oz(z,44,e,s,gg)
_(aDB,tEB)
_(o4,aDB)
x5.wxXCkey=1
o6.wxXCkey=1
f7.wxXCkey=1
_(aL,o4)
tM.wxXCkey=1
_(cI,aL)
_(hG,cI)
_(r,hG)
oB.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mid_page/contact/index.wxml'] = [$gwx8_XC_0, './pages/mid_page/contact/index.wxml'];else __wxAppCode__['pages/mid_page/contact/index.wxml'] = $gwx8_XC_0( './pages/mid_page/contact/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/mid_page/contact/index.wxss'] = setCssToHead([".",[1],"container,body{height:100%}\n.",[1],"container{box-sizing:border-box;overflow:hidden}\n.",[1],"container .",[1],"nav-wrapper{position:fixed;top:0;left:0;right:0}\n.",[1],"container .",[1],"bg-img{position:absolute;top:0;left:0;bottom:0;right:0;width:100%;height:100%;box-sizing:border-box;z-index:-1}\n.",[1],"container .",[1],"main-content{height:100%;overflow:hidden;background-color:rgba(0,0,0,.85);z-index:999}\n.",[1],"container-main{-webkit-justify-content:center;justify-content:center;height:80%}\n.",[1],"container-contact,.",[1],"container-main{position:relative;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;-webkit-align-items:center;align-items:center}\n.",[1],"container-contact{width:",[0,629],";height:",[0,657],";background:#fef6de;border:",[0,3]," solid #fff;border-radius:",[0,20],"}\n.",[1],"container-logo{position:relative;margin-bottom:",[0,-80],";width:",[0,348],";height:",[0,224],";background:url(https://img10.360buyimg.com/imagetools/jfs/t1/192795/20/38557/48559/651240e9F44ab0957/0bd939d7ce6692a1.png) no-repeat;background-size:100% 100%;z-index:1000}\n.",[1],"container-logo-0{margin-bottom:0;width:",[0,392],";height:",[0,219],";background:url(https://img10.360buyimg.com/imagetools/jfs/t1/91860/21/42709/44424/651240a4Fd65af8f0/2f62ecf74507dd9b.png) no-repeat;background-size:100% 100%}\n.",[1],"container-title{margin:",[0,76]," 0 ",[0,36],";font-size:",[0,42],";font-family:Source Han Sans CN;font-weight:700;color:#000}\n.",[1],"container-wrapper{width:",[0,563],";height:",[0,457],";margin:0 auto;overflow-y:scroll}\n.",[1],"container .",[1],"last-view{width:100%;height:",[0,1],";color:transparent}\n.",[1],"container-data{box-sizing:border-box;width:",[0,563],";height:",[0,82],";margin-bottom:",[0,12],";display:-webkit-flex;display:flex;-webkit-justify-content:space-between;justify-content:space-between;padding:0 ",[0,38],";-webkit-align-items:center;align-items:center;white-space:nowrap;overflow:scroll;background:hsla(0,0%,100%,.7);border:",[0,2]," solid #fff;border-radius:",[0,20],";font-family:Source Han Sans CN;box-shadow:0 ",[0,5]," ",[0,6]," 0 rgba(199,142,98,.18)}\n.",[1],"container .",[1],"btn-area{margin-top:",[0,36],"}\n.",[1],"container .",[1],"btn-area .",[1],"btn-confirm,.",[1],"container .",[1],"btn-area .",[1],"btn-invite{display:inline-block;width:",[0,305],";height:",[0,90],";margin:0 auto;text-align:center;line-height:",[0,90],";font-size:",[0,37],";font-family:FZCuYuan-M03;font-weight:700;color:#fff;background:url(https://img13.360buyimg.com/imagetools/jfs/t1/190259/34/38969/21099/65127279F6ef7c110/c6df81c6d031442f.png) no-repeat;background-size:100% 100%}\n.",[1],"container .",[1],"btn-area .",[1],"btn-return{display:block;height:",[0,35],";line-height:",[0,30],";width:",[0,55],";margin:",[0,35]," auto 0;border-bottom:",[0,1]," solid #fff;background:none;font-size:",[0,26],";font-family:Source Han Sans CN;font-weight:400;color:#fff}\n.",[1],"container .",[1],"btn-area .",[1],"btn-confirm{margin-left:",[0,20],";color:#f22f21;background:url(https://img11.360buyimg.com/imagetools/jfs/t1/222282/11/33871/20584/65127279F8bea0507/74dc66c411c15a59.png) no-repeat;background-size:100% 100%}\n.",[1],"container .",[1],"btn-area .",[1],"btn-tips{box-sizing:border-box;width:",[0,306],";height:",[0,51],";line-height:",[0,44],";margin:0 auto ",[0,10],";text-align:center;background:url(https://img13.360buyimg.com/imagetools/jfs/t1/168226/17/41086/4841/65124183Fcd1cf901/dd220f2dcf0037d5.png) no-repeat;background-size:100% 100%;font-size:",[0,24],";font-family:Source Han Sans CN;font-weight:700;color:#fff}\n.",[1],"container .",[1],"btn-area-0{margin-top:",[0,23],"}\n.",[1],"container .",[1],"btn-area-0 .",[1],"btn-invite{display:block;width:",[0,405],";height:",[0,90],";background:url(https://img11.360buyimg.com/imagetools/jfs/t1/110214/8/46080/25717/6512728fF009bb5b7/f5e72d4089029d85.png) no-repeat;background-size:100% 100%;color:#f22f21}\n.",[1],"container .",[1],"btn-area-0 .",[1],"btn-tips{width:",[0,400],";background:url(https://img13.360buyimg.com/imagetools/jfs/t1/168226/17/41086/4841/65124183Fcd1cf901/dd220f2dcf0037d5.png) no-repeat;background-size:100% 100%}\n.",[1],"container .",[1],"btn-area-full .",[1],"btn-confirm{margin-left:0;width:",[0,405],";height:",[0,90],";background:url(https://img11.360buyimg.com/imagetools/jfs/t1/110214/8/46080/25717/6512728fF009bb5b7/f5e72d4089029d85.png) no-repeat;background-size:100% 100%;color:#f22f21}\n.",[1],"container .",[1],"btn-area-full .",[1],"btn-tips{width:",[0,360],";background:url(https://img13.360buyimg.com/imagetools/jfs/t1/168226/17/41086/4841/65124183Fcd1cf901/dd220f2dcf0037d5.png) no-repeat;background-size:100% 100%}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/mid_page/contact/index.wxss:1:12)",{path:"./pages/mid_page/contact/index.wxss"});
}