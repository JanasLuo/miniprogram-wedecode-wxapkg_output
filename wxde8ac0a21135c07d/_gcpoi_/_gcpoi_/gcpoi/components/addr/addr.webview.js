$gwx49_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx49_XC_2 || [];
function gz$gwx49_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx49_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx49_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx49_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'||'],[[2,'||'],[[6],[[7],[3,'poi']],[3,'address']],[[6],[[7],[3,'poi']],[3,'phone']]],[[7],[3,'dacheUrl']]])
Z([3,'poi-addr'])
Z([[6],[[7],[3,'poi']],[3,'address']])
Z([3,'openMap'])
Z([3,'poi-info-item-2'])
Z(z[2])
Z([[6],[[7],[3,'poi']],[3,'lat']])
Z([[6],[[7],[3,'poi']],[3,'lng']])
Z([[6],[[7],[3,'poi']],[3,'name']])
Z([3,'address'])
Z([3,'poi-addr-txt'])
Z([3,'poi-addr-text-content'])
Z([a,[[6],[[7],[3,'poi']],[3,'address']]])
Z([3,'poi-addr-distance-txt'])
Z(z[11])
Z([a,[[6],[[7],[3,'poi']],[3,'guide']]])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'elements']])
Z([3,'right-view'])
Z([3,'vehiclePhonePress'])
Z([3,'btn-view'])
Z([[7],[3,'item']])
Z([3,'btn-image'])
Z([3,'btn-icon'])
Z([[6],[[7],[3,'item']],[3,'icon']])
Z([3,'btn-text'])
Z([a,[[6],[[7],[3,'item']],[3,'text']]])
Z([[2,'&&'],[[2,'>'],[[6],[[7],[3,'elements']],[3,'length']],[1,1]],[[2,'!='],[[7],[3,'index']],[[2,'-'],[[6],[[7],[3,'elements']],[3,'length']],[1,1]]]])
Z([3,'addr-icon-gap'])
Z([3,'addr-icon-gap-line'])
Z([[2,'&&'],[[7],[3,'shopId']],[[7],[3,'isShowVirtualCall']]])
Z([3,'closeCall'])
Z([3,'callShopPhone'])
Z([3,'callShopPhoneByVirtual'])
Z([[7],[3,'cityId']])
Z([[7],[3,'env']])
Z([3,'meituan'])
Z([[7],[3,'shopId']])
Z([3,'1'])
Z([[7],[3,'userToken']])
Z([[7],[3,'wechatFingerprint']])
})(__WXML_GLOBAL__.ops_cached.$gwx49_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx49_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx49_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx49_XC_2=true;
var x=['./gcpoi/components/addr/addr.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx49_XC_2_1()
var xIB=_v()
_(r,xIB)
if(_oz(z,0,e,s,gg)){xIB.wxVkey=1
var oJB=_n('view')
_rz(z,oJB,'class',1,e,s,gg)
var fKB=_v()
_(oJB,fKB)
if(_oz(z,2,e,s,gg)){fKB.wxVkey=1
var hMB=_mz(z,'view',['bindtap',3,'class',1,'data-address',2,'data-lat',3,'data-lng',4,'data-title',5,'data-type',6],[],e,s,gg)
var oNB=_n('view')
_rz(z,oNB,'class',10,e,s,gg)
var cOB=_n('text')
_rz(z,cOB,'class',11,e,s,gg)
var oPB=_oz(z,12,e,s,gg)
_(cOB,oPB)
_(oNB,cOB)
_(hMB,oNB)
var lQB=_n('view')
_rz(z,lQB,'class',13,e,s,gg)
var aRB=_n('text')
_rz(z,aRB,'class',14,e,s,gg)
var tSB=_oz(z,15,e,s,gg)
_(aRB,tSB)
_(lQB,aRB)
_(hMB,lQB)
_(fKB,hMB)
}
var eTB=_v()
_(oJB,eTB)
var bUB=function(xWB,oVB,oXB,gg){
var cZB=_n('view')
_rz(z,cZB,'class',19,xWB,oVB,gg)
var o2B=_mz(z,'view',['bindtap',20,'class',1,'data-item',2],[],xWB,oVB,gg)
var c3B=_n('view')
_rz(z,c3B,'class',23,xWB,oVB,gg)
var o4B=_mz(z,'image',['class',24,'src',1],[],xWB,oVB,gg)
_(c3B,o4B)
_(o2B,c3B)
var l5B=_n('text')
_rz(z,l5B,'class',26,xWB,oVB,gg)
var a6B=_oz(z,27,xWB,oVB,gg)
_(l5B,a6B)
_(o2B,l5B)
_(cZB,o2B)
var h1B=_v()
_(cZB,h1B)
if(_oz(z,28,xWB,oVB,gg)){h1B.wxVkey=1
var t7B=_n('view')
_rz(z,t7B,'class',29,xWB,oVB,gg)
var e8B=_n('view')
_rz(z,e8B,'class',30,xWB,oVB,gg)
_(t7B,e8B)
_(h1B,t7B)
}
h1B.wxXCkey=1
_(oXB,cZB)
return oXB
}
eTB.wxXCkey=4
_2z(z,18,bUB,e,s,gg,eTB,'item','index','')
var cLB=_v()
_(oJB,cLB)
if(_oz(z,31,e,s,gg)){cLB.wxVkey=1
var b9B=_mz(z,'virtualphonenumber',['bind:close',32,'bind:reject',1,'bind:resolve',2,'cityid',3,'env',4,'platform',5,'shopid',6,'sourcecode',7,'token',8,'wechatFingerprint',9],[],e,s,gg)
_(cLB,b9B)
}
fKB.wxXCkey=1
cLB.wxXCkey=1
cLB.wxXCkey=3
_(xIB,oJB)
}
xIB.wxXCkey=1
xIB.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx49_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx49_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['gcpoi/components/addr/addr.wxml'] = [$gwx49_XC_2, './gcpoi/components/addr/addr.wxml'];else __wxAppCode__['gcpoi/components/addr/addr.wxml'] = $gwx49_XC_2( './gcpoi/components/addr/addr.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['gcpoi/components/addr/addr.wxss'] = setCssToHead([".",[1],"poi-addr{background-color:#fff;border-top:",[0,1]," solid #d8d8d8;display:flex;padding:",[0,25]," ",[0,0]," ",[0,25]," ",[0,30],"}\n.",[1],"poi-info-item-2{display:flex;flex:1;flex-direction:column;font-size:",[0,28],";line-height:",[0,40],"}\n.",[1],"icon-addr{align-items:center;display:flex;justify-content:center;margin-right:",[0,20],"}\n.",[1],"poi-addr-txt{color:#111;flex:1;font-size:",[0,26],"}\n.",[1],"poi-addr-text-content{-webkit-box-orient:vertical;-webkit-line-clamp:2;display:-webkit-box;overflow:hidden;text-overflow:ellipsis;word-break:break-all}\n.",[1],"poi-addr-distance-txt{color:#777;flex:1;font-size:",[0,26],";margin-top:",[0,2],"}\n.",[1],"right-view{flex-direction:row}\n.",[1],"btn-view,.",[1],"right-view{align-items:center;display:flex;justify-content:center}\n.",[1],"btn-view{flex-direction:column;width:",[0,110],"}\n.",[1],"btn-image{height:",[0,40],";width:",[0,40],"}\n.",[1],"btn-icon{height:100%;width:100%}\n.",[1],"btn-text{color:#777;font-size:",[0,18],";margin-top:",[0,2],"}\n.",[1],"addr-icon-gap{align-items:center;display:flex;flex-direction:column;justify-content:center}\n.",[1],"addr-icon-gap-line{background-color:#e1e1e1;height:",[0,46],";width:",[0,1],"}\n",],undefined,{path:"./gcpoi/components/addr/addr.wxss"});
}