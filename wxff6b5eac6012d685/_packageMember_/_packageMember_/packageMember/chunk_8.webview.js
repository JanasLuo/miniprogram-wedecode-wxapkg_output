$gwx15_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx15_XC_8 || [];
function gz$gwx15_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx15_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx15_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx15_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'touxiang_box'])
Z([3,'getUserProfile'])
Z([3,'touxiang'])
Z([[6],[[7],[3,'userInfo']],[3,'avatarUrl']])
Z([3,'name-box'])
Z([a,[[6],[[7],[3,'userInfo']],[3,'nickName']]])
Z([3,'region-box'])
Z([3,'phone region'])
Z([3,'*姓名（必填）：'])
Z([3,'editProfile'])
Z([3,'input'])
Z([3,'realName'])
Z([3,'text'])
Z([[6],[[7],[3,'userInfo']],[3,'nickName']])
Z(z[7])
Z([3,'手机号：'])
Z([3,'pnum'])
Z([a,[[6],[[7],[3,'userInfo']],[3,'mobile']]])
Z([3,'getPhoneNumber'])
Z([3,'phoneNum'])
Z(z[18])
Z([3,'授权绑定⼿机号'])
Z(z[7])
Z([3,'邮箱：'])
Z(z[9])
Z(z[10])
Z([3,'mobile'])
Z([[6],[[7],[3,'userInfo']],[3,'mobile']])
Z([3,'region'])
Z([3,'地区：'])
Z([3,'bindRegionChange'])
Z([[7],[3,'customItem']])
Z([3,'city'])
Z(z[28])
Z([[7],[3,'region']])
Z([[6],[[7],[3,'region']],[1,0]])
Z([3,'picker'])
Z([a,[[6],[[7],[3,'region']],[1,0]],[3,'，'],[[6],[[7],[3,'region']],[1,1]],[3,'，'],[[6],[[7],[3,'region']],[1,2]]])
Z(z[36])
Z([3,'请选择'])
Z(z[7])
Z([3,'min-width:55px;'])
Z([3,'角色选择：'])
Z([3,'tagslist'])
Z([3,'tags selected'])
Z([3,'选手'])
Z([3,'tags'])
Z([3,'家长'])
Z(z[46])
Z([3,'教练'])
Z(z[46])
Z([3,'办赛'])
Z(z[46])
Z([3,'裁判'])
Z([3,'saveUser'])
Z([3,'width:150rpx;height:60rpx;font-size:30rpx;line-height:60rpx;background:#2ab08b;color:#fff;'])
Z([3,'下一步'])
})(__WXML_GLOBAL__.ops_cached.$gwx15_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx15_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx15_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx15_XC_8=true;
var x=['./packageMember/pages/profileInfo/profileInfo.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx15_XC_8_1()
var o8J=_n('view')
_rz(z,o8J,'class',0,e,s,gg)
var c9J=_mz(z,'image',['bindtap',1,'class',1,'src',2],[],e,s,gg)
_(o8J,c9J)
var o0J=_n('view')
_rz(z,o0J,'class',4,e,s,gg)
var lAK=_oz(z,5,e,s,gg)
_(o0J,lAK)
_(o8J,o0J)
_(r,o8J)
var aBK=_n('view')
_rz(z,aBK,'class',6,e,s,gg)
var tCK=_n('view')
_rz(z,tCK,'class',7,e,s,gg)
var eDK=_n('text')
var bEK=_oz(z,8,e,s,gg)
_(eDK,bEK)
_(tCK,eDK)
var oFK=_mz(z,'input',['bindinput',9,'class',1,'data-types',2,'type',3,'value',4],[],e,s,gg)
_(tCK,oFK)
_(aBK,tCK)
var xGK=_n('view')
_rz(z,xGK,'class',14,e,s,gg)
var oHK=_n('text')
var fIK=_oz(z,15,e,s,gg)
_(oHK,fIK)
_(xGK,oHK)
var cJK=_n('view')
_rz(z,cJK,'class',16,e,s,gg)
var hKK=_n('text')
var oLK=_oz(z,17,e,s,gg)
_(hKK,oLK)
_(cJK,hKK)
var cMK=_mz(z,'button',['bindgetphonenumber',18,'class',1,'openType',2],[],e,s,gg)
var oNK=_oz(z,21,e,s,gg)
_(cMK,oNK)
_(cJK,cMK)
_(xGK,cJK)
_(aBK,xGK)
var lOK=_n('view')
_rz(z,lOK,'class',22,e,s,gg)
var aPK=_n('text')
var tQK=_oz(z,23,e,s,gg)
_(aPK,tQK)
_(lOK,aPK)
var eRK=_mz(z,'input',['bindinput',24,'class',1,'data-types',2,'value',3],[],e,s,gg)
_(lOK,eRK)
_(aBK,lOK)
var bSK=_n('view')
_rz(z,bSK,'class',28,e,s,gg)
var oTK=_n('text')
var xUK=_oz(z,29,e,s,gg)
_(oTK,xUK)
_(bSK,oTK)
var oVK=_mz(z,'picker',['bindchange',30,'customItem',1,'level',2,'mode',3,'value',4],[],e,s,gg)
var fWK=_v()
_(oVK,fWK)
if(_oz(z,35,e,s,gg)){fWK.wxVkey=1
var cXK=_n('view')
_rz(z,cXK,'class',36,e,s,gg)
var hYK=_oz(z,37,e,s,gg)
_(cXK,hYK)
_(fWK,cXK)
}
else{fWK.wxVkey=2
var oZK=_n('view')
_rz(z,oZK,'class',38,e,s,gg)
var c1K=_oz(z,39,e,s,gg)
_(oZK,c1K)
_(fWK,oZK)
}
fWK.wxXCkey=1
_(bSK,oVK)
_(aBK,bSK)
var o2K=_n('view')
_rz(z,o2K,'class',40,e,s,gg)
var l3K=_n('text')
_rz(z,l3K,'style',41,e,s,gg)
var a4K=_oz(z,42,e,s,gg)
_(l3K,a4K)
_(o2K,l3K)
var t5K=_n('view')
_rz(z,t5K,'class',43,e,s,gg)
var e6K=_n('text')
_rz(z,e6K,'class',44,e,s,gg)
var b7K=_oz(z,45,e,s,gg)
_(e6K,b7K)
_(t5K,e6K)
var o8K=_n('text')
_rz(z,o8K,'class',46,e,s,gg)
var x9K=_oz(z,47,e,s,gg)
_(o8K,x9K)
_(t5K,o8K)
var o0K=_n('text')
_rz(z,o0K,'class',48,e,s,gg)
var fAL=_oz(z,49,e,s,gg)
_(o0K,fAL)
_(t5K,o0K)
var cBL=_n('text')
_rz(z,cBL,'class',50,e,s,gg)
var hCL=_oz(z,51,e,s,gg)
_(cBL,hCL)
_(t5K,cBL)
var oDL=_n('text')
_rz(z,oDL,'class',52,e,s,gg)
var cEL=_oz(z,53,e,s,gg)
_(oDL,cEL)
_(t5K,oDL)
_(o2K,t5K)
_(aBK,o2K)
var oFL=_mz(z,'button',['bindtap',54,'style',1],[],e,s,gg)
var lGL=_oz(z,56,e,s,gg)
_(oFL,lGL)
_(aBK,oFL)
_(r,aBK)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx15_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx15_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packageMember/pages/profileInfo/profileInfo.wxml'] = [$gwx15_XC_8, './packageMember/pages/profileInfo/profileInfo.wxml'];else __wxAppCode__['packageMember/pages/profileInfo/profileInfo.wxml'] = $gwx15_XC_8( './packageMember/pages/profileInfo/profileInfo.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['packageMember/pages/profileInfo/profileInfo.wxss'] = setCssToHead(["body{background:#f6f6f6}\n.",[1],"touxiang_box{-webkit-align-items:center;align-items:center;background:#fff;border-radius:",[0,15],";display:-webkit-flex;display:flex;margin:",[0,25],"}\n.",[1],"touxiang{border:",[0,5]," solid #ccc;border-radius:50%;height:",[0,100],";margin:",[0,25],";width:",[0,100],"}\n.",[1],"name{font-size:",[0,30],";font-weight:700}\n.",[1],"sex{color:#999;font-size:",[0,28],"}\n.",[1],"sex wx-text{color:#2ea512;font-weight:700}\n.",[1],"region-box{background:#fff;border-radius:",[0,15],";margin:",[0,25],";padding:",[0,25],"}\n.",[1],"region{-webkit-align-items:center;align-items:center;border-bottom:1px solid #ece8e8;display:-webkit-flex;display:flex;font-size:",[0,30],";margin-bottom:10px;padding-bottom:",[0,10],"}\n.",[1],"region wx-text:nth-last-of-type(1){color:#999}\n.",[1],"idCard,.",[1],"phone{font-size:",[0,28],";-webkit-justify-content:start;justify-content:start}\n.",[1],"input{display:inline-block}\n.",[1],"data_icon{height:",[0,48],";right:",[0,22],";top:",[0,9],";width:",[0,42],"}\n.",[1],"tagslist{display:-webkit-flex;display:flex;-webkit-flex-wrap:wrap;flex-wrap:wrap}\n.",[1],"tagslist .",[1],"tags.",[1],"selected{border:1px solid #2ea512;color:#2ea512}\n.",[1],"tagslist .",[1],"tags{border:",[0,1]," solid #ccc;border-radius:",[0,10],";font-size:",[0,30],";margin:",[0,8]," ",[0,12],";padding:",[0,5]," ",[0,10],"}\n.",[1],"tagslist wx-text.",[1],"tags{color:#999}\n.",[1],"phoneNum{background:#fff;background-color:#2ab08b;color:#fff;font-size:",[0,24],";height:100%;margin:0;outline:none;width:45%}\n.",[1],"pnum{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-justify-content:space-between;justify-content:space-between;width:80%}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageMember/pages/profileInfo/profileInfo.wxss:1:1100)",{path:"./packageMember/pages/profileInfo/profileInfo.wxss"});
}