$gwx59_XC_22=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx59_XC_22 || [];
function gz$gwx59_XC_22_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_XC_22_1)return __WXML_GLOBAL__.ops_cached.$gwx59_XC_22_1
__WXML_GLOBAL__.ops_cached.$gwx59_XC_22_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'proof-container'])
Z([1,true])
Z([3,'closeProofSelect'])
Z([[7],[3,'showImgs']])
Z([3,'proof-title-wrap'])
Z([3,'header'])
Z([3,'proof-title-inner'])
Z([3,'chooseProofType'])
Z([a,[3,'proof-title '],[[2,'&&'],[[2,'==='],[[7],[3,'proof_type']],[1,1]],[1,'show']]])
Z([3,'1'])
Z([3,'历史电子处方'])
Z([3,'proof-title-bar'])
Z(z[7])
Z([a,z[8][1],[[2,'&&'],[[2,'==='],[[7],[3,'proof_type']],[1,2]],[1,'show']]])
Z([3,'2'])
Z([3,'历史上传病历'])
Z(z[11])
Z([3,'body'])
Z([[2,'&&'],[[2,'==='],[[7],[3,'proof_type']],[1,1]],[[6],[[7],[3,'recipeList']],[3,'length']]])
Z([3,'proof-content'])
Z([3,'onProofSwiperChange'])
Z([3,'images-container proof-spec'])
Z([[7],[3,'recipeCurrent']])
Z([3,'#FFCC33'])
Z([3,'#D3D3D3'])
Z([[7],[3,'recipeList']])
Z([3,'index'])
Z([3,'proof-item proof-title-wrap'])
Z([3,'proof-relative'])
Z([3,'关联疾病'])
Z([3,'proof-illness'])
Z([a,[[6],[[7],[3,'item']],[3,'ill_name']]])
Z([3,'proof-image'])
Z([3,'aspectFit'])
Z([[6],[[7],[3,'item']],[3,'url']])
Z([3,'proof-indicator'])
Z([a,[[2,'+'],[[7],[3,'recipeCurrent']],[1,1]],[3,'/'],[[7],[3,'recipeCount']]])
Z([3,'confirmProofAdd'])
Z([3,'proof-operate upload-button'])
Z([3,'确认添加'])
Z([[2,'&&'],[[2,'==='],[[7],[3,'proof_type']],[1,2]],[[6],[[7],[3,'caseList']],[3,'length']]])
Z(z[19])
Z(z[20])
Z(z[21])
Z([[7],[3,'caseCurrent']])
Z(z[23])
Z(z[24])
Z([[7],[3,'caseList']])
Z(z[26])
Z(z[27])
Z(z[28])
Z(z[29])
Z(z[30])
Z([a,z[31][1]])
Z(z[32])
Z(z[33])
Z(z[34])
Z(z[35])
Z([a,[[2,'+'],[[7],[3,'caseCurrent']],[1,1]],z[36][2],[[7],[3,'caseCount']]])
Z(z[37])
Z(z[38])
Z(z[39])
Z([3,'proof-content proof-blank'])
Z([3,'暂无历史记录'])
Z(z[1])
Z(z[2])
Z([[7],[3,'showPicker']])
Z([3,'search-title'])
Z(z[5])
Z([3,'选择上传方式'])
Z([3,'upload-picker'])
Z(z[17])
Z([[7],[3,'btnTypes']])
Z([3,'uploadProof'])
Z([3,'upload-button'])
Z([[7],[3,'item']])
Z([[2,'==='],[[7],[3,'item']],[1,'camera']])
Z([3,'手机拍照'])
Z([[2,'==='],[[7],[3,'item']],[1,'album']])
Z([3,'相册选择'])
Z([[2,'==='],[[7],[3,'item']],[1,'history']])
Z([3,'从历史购药记录中选择'])
})(__WXML_GLOBAL__.ops_cached.$gwx59_XC_22_1);return __WXML_GLOBAL__.ops_cached.$gwx59_XC_22_1
}
__WXML_GLOBAL__.ops_set.$gwx59_XC_22=z;
__WXML_GLOBAL__.ops_init.$gwx59_XC_22=true;
var x=['./sub_drug/sub-drug-inner/component/inquiry-proofs/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx59_XC_22_1()
var o6T=_n('view')
_rz(z,o6T,'class',0,e,s,gg)
var x7T=_mz(z,'picker-custom',['animate',1,'bind:close',1,'show',2],[],e,s,gg)
var o8T=_mz(z,'view',['class',4,'slot',1],[],e,s,gg)
var f9T=_n('view')
_rz(z,f9T,'class',6,e,s,gg)
var c0T=_mz(z,'view',['bindtap',7,'class',1,'data-type',2],[],e,s,gg)
var hAU=_oz(z,10,e,s,gg)
_(c0T,hAU)
var oBU=_n('view')
_rz(z,oBU,'class',11,e,s,gg)
_(c0T,oBU)
_(f9T,c0T)
var cCU=_mz(z,'view',['bindtap',12,'class',1,'data-type',2],[],e,s,gg)
var oDU=_oz(z,15,e,s,gg)
_(cCU,oDU)
var lEU=_n('view')
_rz(z,lEU,'class',16,e,s,gg)
_(cCU,lEU)
_(f9T,cCU)
_(o8T,f9T)
_(x7T,o8T)
var aFU=_n('view')
_rz(z,aFU,'slot',17,e,s,gg)
var tGU=_v()
_(aFU,tGU)
if(_oz(z,18,e,s,gg)){tGU.wxVkey=1
var eHU=_n('view')
_rz(z,eHU,'class',19,e,s,gg)
var bIU=_mz(z,'swiper',['bindchange',20,'class',1,'current',2,'indicatorActiveColor',3,'indicatorColor',4],[],e,s,gg)
var oJU=_v()
_(bIU,oJU)
var xKU=function(fMU,oLU,cNU,gg){
var oPU=_n('swiper-item')
_rz(z,oPU,'class',27,fMU,oLU,gg)
var cQU=_n('view')
_rz(z,cQU,'class',28,fMU,oLU,gg)
var oRU=_oz(z,29,fMU,oLU,gg)
_(cQU,oRU)
_(oPU,cQU)
var lSU=_n('view')
_rz(z,lSU,'class',30,fMU,oLU,gg)
var aTU=_oz(z,31,fMU,oLU,gg)
_(lSU,aTU)
_(oPU,lSU)
var tUU=_mz(z,'image',['class',32,'mode',1,'src',2],[],fMU,oLU,gg)
_(oPU,tUU)
_(cNU,oPU)
return cNU
}
oJU.wxXCkey=4
_2z(z,25,xKU,e,s,gg,oJU,'item','index','index')
_(eHU,bIU)
var eVU=_n('view')
_rz(z,eVU,'class',35,e,s,gg)
var bWU=_oz(z,36,e,s,gg)
_(eVU,bWU)
_(eHU,eVU)
var oXU=_mz(z,'view',['bindtap',37,'class',1],[],e,s,gg)
var xYU=_oz(z,39,e,s,gg)
_(oXU,xYU)
_(eHU,oXU)
_(tGU,eHU)
}
else if(_oz(z,40,e,s,gg)){tGU.wxVkey=2
var oZU=_n('view')
_rz(z,oZU,'class',41,e,s,gg)
var f1U=_mz(z,'swiper',['bindchange',42,'class',1,'current',2,'indicatorActiveColor',3,'indicatorColor',4],[],e,s,gg)
var c2U=_v()
_(f1U,c2U)
var h3U=function(c5U,o4U,o6U,gg){
var a8U=_n('swiper-item')
_rz(z,a8U,'class',49,c5U,o4U,gg)
var t9U=_n('view')
_rz(z,t9U,'class',50,c5U,o4U,gg)
var e0U=_oz(z,51,c5U,o4U,gg)
_(t9U,e0U)
_(a8U,t9U)
var bAV=_n('view')
_rz(z,bAV,'class',52,c5U,o4U,gg)
var oBV=_oz(z,53,c5U,o4U,gg)
_(bAV,oBV)
_(a8U,bAV)
var xCV=_mz(z,'image',['class',54,'mode',1,'src',2],[],c5U,o4U,gg)
_(a8U,xCV)
_(o6U,a8U)
return o6U
}
c2U.wxXCkey=4
_2z(z,47,h3U,e,s,gg,c2U,'item','index','index')
_(oZU,f1U)
var oDV=_n('view')
_rz(z,oDV,'class',57,e,s,gg)
var fEV=_oz(z,58,e,s,gg)
_(oDV,fEV)
_(oZU,oDV)
var cFV=_mz(z,'view',['bindtap',59,'class',1],[],e,s,gg)
var hGV=_oz(z,61,e,s,gg)
_(cFV,hGV)
_(oZU,cFV)
_(tGU,oZU)
}
else{tGU.wxVkey=3
var oHV=_n('view')
_rz(z,oHV,'class',62,e,s,gg)
var cIV=_oz(z,63,e,s,gg)
_(oHV,cIV)
_(tGU,oHV)
}
tGU.wxXCkey=1
tGU.wxXCkey=3
tGU.wxXCkey=3
_(x7T,aFU)
_(o6T,x7T)
var oJV=_mz(z,'picker-custom',['animate',64,'bind:close',1,'show',2],[],e,s,gg)
var lKV=_mz(z,'view',['class',67,'slot',1],[],e,s,gg)
var aLV=_oz(z,69,e,s,gg)
_(lKV,aLV)
_(oJV,lKV)
var tMV=_mz(z,'view',['class',70,'slot',1],[],e,s,gg)
var eNV=_v()
_(tMV,eNV)
var bOV=function(xQV,oPV,oRV,gg){
var cTV=_mz(z,'view',['bindtap',73,'class',1,'data-type',2],[],xQV,oPV,gg)
var hUV=_v()
_(cTV,hUV)
if(_oz(z,76,xQV,oPV,gg)){hUV.wxVkey=1
var oXV=_oz(z,77,xQV,oPV,gg)
_(hUV,oXV)
}
var oVV=_v()
_(cTV,oVV)
if(_oz(z,78,xQV,oPV,gg)){oVV.wxVkey=1
var lYV=_oz(z,79,xQV,oPV,gg)
_(oVV,lYV)
}
var cWV=_v()
_(cTV,cWV)
if(_oz(z,80,xQV,oPV,gg)){cWV.wxVkey=1
var aZV=_oz(z,81,xQV,oPV,gg)
_(cWV,aZV)
}
hUV.wxXCkey=1
oVV.wxXCkey=1
cWV.wxXCkey=1
_(oRV,cTV)
return oRV
}
eNV.wxXCkey=2
_2z(z,72,bOV,e,s,gg,eNV,'item','index','')
_(oJV,tMV)
_(o6T,oJV)
_(r,o6T)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx59_XC_22";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx59_XC_22();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub_drug/sub-drug-inner/component/inquiry-proofs/index.wxml'] = [$gwx59_XC_22, './sub_drug/sub-drug-inner/component/inquiry-proofs/index.wxml'];else __wxAppCode__['sub_drug/sub-drug-inner/component/inquiry-proofs/index.wxml'] = $gwx59_XC_22( './sub_drug/sub-drug-inner/component/inquiry-proofs/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['sub_drug/sub-drug-inner/component/inquiry-proofs/index.wxss'] = setCssToHead([".",[1],"proof-title{align-items:center;color:#575859;display:flex;flex-direction:column;font-size:",[0,32],";justify-content:center}\n.",[1],"proof-title.",[1],"show{color:#222426}\n.",[1],"proof-title-bar{background-color:#fc3;border-radius:",[0,2],";height:",[0,4],";margin-top:",[0,16],";opacity:0;width:",[0,40],"}\n.",[1],"proof-title.",[1],"show .",[1],"proof-title-bar{opacity:1}\n.",[1],"proof-title-wrap{align-items:center;color:#222426;display:flex;flex-direction:column;font-size:",[0,32],";justify-content:space-between;line-height:",[0,42],";padding:",[0,29]," ",[0,135],";position:relative;text-align:center}\n.",[1],"proof-item{border-radius:",[0,12],";box-sizing:border-box;height:",[0,700],";padding:",[0,2],";position:relative;width:100%}\n.",[1],"proof-indicator{align-items:center;color:#bcbcbd;display:flex;font-size:",[0,24],";font-weight:400;justify-content:center;margin-bottom:",[0,20],"}\n.",[1],"proof-image{bottom:",[0,10],";height:87%;left:0;margin:0 auto;right:0;width:87%}\n.",[1],"proof-relative{color:#858687;font-size:",[0,24],";font-weight:400;margin-top:",[0,25],"}\n.",[1],"proof-title-inner{align-items:center;display:flex;flex-direction:row;justify-content:space-between;width:",[0,500],"}\n.",[1],"proof-operate{margin:auto auto ",[0,23],"}\n.",[1],"proof-spec{height:",[0,800],"}\n.",[1],"proof-content{box-sizing:border-box;padding:0 ",[0,24]," ",[0,32],"}\n.",[1],"upload-picker{align-items:center;display:flex;flex-direction:column}\n.",[1],"proof-illness{max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"proof-blank{align-items:center;color:#222426;display:flex;font-size:",[0,32],";height:",[0,1000],";justify-content:center}\n.",[1],"upload-button{background:#f5f5f6;background-image:linear-gradient(96deg,#ffe74d,#ffdd19);border-radius:",[0,40],";color:#222426;font-size:",[0,28],";font-weight:500;height:",[0,80],";line-height:",[0,80],";margin-bottom:",[0,23],";text-align:center;width:",[0,686],"}\n.",[1],"upload-button-spec{margin-bottom:",[0,38],"}\n",],undefined,{path:"./sub_drug/sub-drug-inner/component/inquiry-proofs/index.wxss"});
}