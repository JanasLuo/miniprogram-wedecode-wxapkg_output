$gwx13_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx13_XC_1 || [];
function gz$gwx13_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx13_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx13_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'betRecord'])
Z([3,'header'])
Z([3,'hbox'])
Z([3,'font-weight:bold;font-size:40rpx;margin-top:10rpx;'])
Z([a,[[6],[[6],[[7],[3,'iteminfos']],[[7],[3,'index']]],[3,'name']],[3,'竞猜记录']])
Z([3,'topJf'])
Z([3,'总共竞猜：'])
Z([a,[[2,'?:'],[[2,'<'],[[6],[[6],[[7],[3,'iteminfos']],[[7],[3,'index']]],[3,'betCount']],[1,0]],[1,0],[[6],[[6],[[7],[3,'iteminfos']],[[7],[3,'index']]],[3,'betCount']]]])
Z([3,' 次'])
Z([3,'竞猜总积分：'])
Z([a,[[2,'?:'],[[2,'<'],[[6],[[6],[[7],[3,'iteminfos']],[[7],[3,'index']]],[3,'betAmount']],[1,0]],[1,0],[[6],[[6],[[7],[3,'iteminfos']],[[7],[3,'index']]],[3,'betAmount']]]])
Z([3,' 积分'])
Z([3,'nav'])
Z([[7],[3,'iteminfos']])
Z([3,'index'])
Z([3,'itemTap'])
Z([[2,'?:'],[[2,'=='],[[7],[3,'itemId']],[[6],[[7],[3,'item']],[3,'id']]],[1,'project'],[1,'']])
Z([[7],[3,'index']])
Z([[6],[[7],[3,'item']],[3,'id']])
Z([a,[[6],[[7],[3,'item']],[3,'name']]])
Z([3,'record_list'])
Z([[7],[3,'teams']])
Z(z[14])
Z([3,'list_information'])
Z([3,'avatorView'])
Z([3,'avator'])
Z([[2,'?:'],[[6],[[7],[3,'item']],[3,'avatarUrl']],[[6],[[7],[3,'item']],[3,'avatarUrl']],[1,'../../image/chips.png']])
Z([3,'user_name'])
Z([a,[[6],[[7],[3,'item']],[3,'betNickname']]])
Z([3,'user_other'])
Z([a,[3,'选择冠军：'],[[6],[[7],[3,'item']],[3,'championName']]])
Z([a,[[6],[[7],[3,'item']],[3,'betTime']]])
})(__WXML_GLOBAL__.ops_cached.$gwx13_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx13_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx13_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx13_XC_1=true;
var x=['./packageGuessing/pages/betRecord/betRecord.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx13_XC_1_1()
var lIC=_n('view')
_rz(z,lIC,'class',0,e,s,gg)
var aJC=_n('view')
_rz(z,aJC,'class',1,e,s,gg)
var tKC=_n('view')
_rz(z,tKC,'class',2,e,s,gg)
var eLC=_n('view')
_rz(z,eLC,'style',3,e,s,gg)
var bMC=_oz(z,4,e,s,gg)
_(eLC,bMC)
_(tKC,eLC)
var oNC=_n('view')
_rz(z,oNC,'class',5,e,s,gg)
var xOC=_n('text')
var oPC=_oz(z,6,e,s,gg)
_(xOC,oPC)
var fQC=_n('text')
var cRC=_oz(z,7,e,s,gg)
_(fQC,cRC)
_(xOC,fQC)
var hSC=_oz(z,8,e,s,gg)
_(xOC,hSC)
_(oNC,xOC)
var oTC=_n('text')
var cUC=_oz(z,9,e,s,gg)
_(oTC,cUC)
var oVC=_n('text')
var lWC=_oz(z,10,e,s,gg)
_(oVC,lWC)
_(oTC,oVC)
var aXC=_oz(z,11,e,s,gg)
_(oTC,aXC)
_(oNC,oTC)
_(tKC,oNC)
_(aJC,tKC)
var tYC=_n('view')
_rz(z,tYC,'class',12,e,s,gg)
var eZC=_n('scroll-view')
eZC.attr['scrollX']=true
var b1C=_v()
_(eZC,b1C)
var o2C=function(o4C,x3C,f5C,gg){
var h7C=_mz(z,'view',['bindtap',15,'class',1,'data-index',2,'data-item-id',3],[],o4C,x3C,gg)
var o8C=_oz(z,19,o4C,x3C,gg)
_(h7C,o8C)
_(f5C,h7C)
return f5C
}
b1C.wxXCkey=2
_2z(z,13,o2C,e,s,gg,b1C,'item','index','index')
_(tYC,eZC)
_(aJC,tYC)
_(lIC,aJC)
var c9C=_n('view')
_rz(z,c9C,'class',20,e,s,gg)
var o0C=_v()
_(c9C,o0C)
var lAD=function(tCD,aBD,eDD,gg){
var oFD=_n('view')
_rz(z,oFD,'class',23,tCD,aBD,gg)
var xGD=_n('view')
_rz(z,xGD,'class',24,tCD,aBD,gg)
var oHD=_mz(z,'image',['class',25,'src',1],[],tCD,aBD,gg)
_(xGD,oHD)
_(oFD,xGD)
var fID=_n('view')
_rz(z,fID,'class',27,tCD,aBD,gg)
var cJD=_oz(z,28,tCD,aBD,gg)
_(fID,cJD)
_(oFD,fID)
var hKD=_n('view')
_rz(z,hKD,'class',29,tCD,aBD,gg)
var oLD=_n('text')
var cMD=_oz(z,30,tCD,aBD,gg)
_(oLD,cMD)
_(hKD,oLD)
var oND=_n('text')
var lOD=_oz(z,31,tCD,aBD,gg)
_(oND,lOD)
_(hKD,oND)
_(oFD,hKD)
_(eDD,oFD)
return eDD
}
o0C.wxXCkey=2
_2z(z,21,lAD,e,s,gg,o0C,'item','index','index')
_(lIC,c9C)
_(r,lIC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx13_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx13_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packageGuessing/pages/betRecord/betRecord.wxml'] = [$gwx13_XC_1, './packageGuessing/pages/betRecord/betRecord.wxml'];else __wxAppCode__['packageGuessing/pages/betRecord/betRecord.wxml'] = $gwx13_XC_1( './packageGuessing/pages/betRecord/betRecord.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['packageGuessing/pages/betRecord/betRecord.wxss'] = setCssToHead([".",[1],"hbox{padding:",[0,15],"}\n.",[1],"topJf{-webkit-align-items:center;align-items:center;color:#999;display:-webkit-flex;display:flex;font-size:",[0,26],";-webkit-justify-content:space-between;justify-content:space-between;margin-top:",[0,12],"}\n.",[1],"topJf\x3ewx-text wx-text{color:#eac228;font-size:",[0,30],";font-weight:bolder}\n.",[1],"nav{display:-webkit-flex;display:flex;height:",[0,92],";line-height:",[0,84],";margin:0 ",[0,25],";white-space:nowrap;width:",[0,700],"}\n.",[1],"nav wx-view{display:inline-block;font-size:",[0,30],";margin-right:",[0,30],"}\n.",[1],"nav .",[1],"project{border-bottom:3px solid #2ab08b;border-radius:",[0,5],";font-weight:700}\n.",[1],"flex{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-justify-content:space-around;justify-content:space-around}\n.",[1],"betRecord .",[1],"record_list{padding:",[0,15],"}\n.",[1],"list_information{-webkit-align-items:center;align-items:center;border-bottom:1px solid #ddd;display:-webkit-flex;display:flex;font-size:",[0,30],";-webkit-justify-content:space-around;justify-content:space-around;margin:",[0,20]," 0}\n.",[1],"avatorView{text-align:center;width:25%}\n.",[1],"avator{border:",[0,5]," solid #fff;border-radius:50%;height:",[0,120],";width:",[0,120],"}\n.",[1],"user_name{color:#2d2d2d;font-size:",[0,32],";width:25%}\n.",[1],"user_other{max-width:50%;min-width:50%}\n.",[1],"user_other\x3ewx-text{color:#999;display:block;margin:",[0,2]," 0}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageGuessing/pages/betRecord/betRecord.wxss:1:1183)",{path:"./packageGuessing/pages/betRecord/betRecord.wxss"});
}