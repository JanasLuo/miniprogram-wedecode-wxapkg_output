var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";	__wxAppCode__['pages/quote/components/ChartWrapper.json'] = {"component":true,"usingComponents":{"composition":"/pages/quote/components/mini-hq-chart/chart/Composition","tool-box":"/pages/quote/components/ToolBox","redbag-animate":"/pages/asyncCom/st-wave-redbag/components/redbag-animate/index","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"},"componentPlaceholder":{"redbag-animate":"view"}};
		__wxAppCode__['pages/quote/components/Modal.json'] = {"component":true,"usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/quote/components/NewsBar.json'] = {"component":true,"usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/quote/components/ShareButton.json'] = {"component":true,"usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/quote/components/ToggleBroker.json'] = {"component":true,"usingComponents":{"broker-logo":"/pages/apply/components/BrokerLogo","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"},"componentPlaceholder":{"broker-logo":"view"}};
		__wxAppCode__['pages/quote/components/ToolBox.json'] = {"component":true,"usingComponents":{"modal":"/pages/quote/components/Modal","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/quote/components/mainSwitchGuide.json'] = {"component":true,"usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/quote/components/mini-hq-chart/chart/CircleCheck.json'] = {"component":true,"usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/quote/components/mini-hq-chart/chart/Composition.json'] = {"componentGenerics":{"scoped-slots-redBag":true},"component":true,"usingComponents":{"mins":"/pages/quote/components/mini-hq-chart/chart/Mins","five-mins":"/pages/quote/components/mini-hq-chart/chart/FiveMins","kline":"/pages/quote/components/mini-hq-chart/chart/Kline","mins-bar":"/pages/quote/components/mini-hq-chart/components/MinsBar","kline-bar":"/pages/quote/components/mini-hq-chart/components/KlineBar","selector":"/pages/quote/components/mini-hq-chart/components/Selector","trade-detail":"/pages/quote/wzq-detail-trade-detail/TradeDetail","news-bar":"/pages/quote/components/NewsBar","setting-popup":"/pages/quote/components/mini-hq-chart/chart/SettingPopup","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/quote/components/mini-hq-chart/chart/FiveMins.json'] = {"component":true,"usingComponents":{"mins":"/pages/quote/stockfe-kline/src/mins","no-data":"/pages/quote/components/mini-hq-chart/components/NoData","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/quote/components/mini-hq-chart/chart/Kline.json'] = {"component":true,"usingComponents":{"kline":"/pages/quote/stockfe-kline/src/kline","no-data":"/pages/quote/components/mini-hq-chart/components/NoData","selector":"/pages/quote/components/mini-hq-chart/components/Selector","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/quote/components/mini-hq-chart/chart/Mins.json'] = {"component":true,"usingComponents":{"mins":"/pages/quote/stockfe-kline/src/mins","no-data":"/pages/quote/components/mini-hq-chart/components/NoData","selector":"/pages/quote/components/mini-hq-chart/components/Selector","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/quote/components/mini-hq-chart/chart/SettingPopup.json'] = {"component":true,"usingComponents":{"circle-check-vue":"/pages/quote/components/mini-hq-chart/chart/CircleCheck","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/quote/components/mini-hq-chart/components/KlineBar.json'] = {"component":true,"usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/quote/components/mini-hq-chart/components/MinsBar.json'] = {"component":true,"usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/quote/components/mini-hq-chart/components/NoData.json'] = {"component":true,"usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/quote/components/mini-hq-chart/components/Selector.json'] = {"component":true,"usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/quote/components/trade-skeleton.json'] = {"usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"},"component":true};
		__wxAppCode__['pages/quote/empty.json'] = {"usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/quote/quote.json'] = {"navigationStyle":"custom","enablePullDownRefresh":true,"componentPlaceholder":{"redbag-animate":"view","asssets":"view","plate-rank":"view","index-rank":"view","finance":"view","brief-debt":"view","brief-fund":"view","brief-e-t-f":"view","brief-h-s":"view","brief-h-k-u-s":"view","brief-warran":"view","brief-contract":"view","brief-b-j":"view","import-event":"view","inner-fund":"view","task":"view","marquee-wzqxcx":"view","marquee-dialog-adv":"view","follow-guide":"view","subscribe-guide":"view","bottom-banner":"view","delivery-guide-subscribe":"view","mp-bubble":"view","stock-mp-detail-list":"view","com-edit":"view","fund-hs":"view","fund-h-k":"view","fund-e-t-f":"view"},"usingComponents":{"top-bar":"/pages/quote/wzq-detail-topbar/topBar","mini-quotation":"/pages/quote/wzq-light-quotation/MiniQuotation","chart-wrapper":"/pages/quote/components/ChartWrapper","bottom-bar":"/pages/quote/st-quote-bottom-bar/components/bottomBar/lite","merge-news":"/pages/quote/wzq-lite-mergenews/MergeNews","asssets":"/pages/detailSbg/wzq-detail-assets/index","plate-rank":"/pages/detailSbg/wzq-detail-indexrank/PlateRankList","index-rank":"/pages/detailSbg/wzq-detail-indexrank/RankList","finance":"/pages/detailSbg/wzq-detail-finance/Finance","brief-debt":"/pages/detailSbg/wzq-detail-brief/BriefDebt","brief-fund":"/pages/detailSbg/wzq-detail-brief/BriefFund","brief-e-t-f":"/pages/detailSbg/wzq-detail-brief/BriefETF","brief-h-s":"/pages/detailSbg/wzq-detail-brief/BriefHS","brief-h-k-u-s":"/pages/detailSbg/wzq-detail-brief/BriefHKUS","brief-warran":"/pages/detailSbg/wzq-detail-brief/BriefWarran","brief-contract":"/pages/detailSbg/wzq-detail-brief/BriefContract","brief-b-j":"/pages/detailSbg/wzq-detail-brief/BriefBJ","import-event":"/pages/detailSbg/wzq-detail-importevent/Index","small-fund":"/pages/quote/wzq-lite-smallfund/Index","inner-fund":"/pages/detailSbg/wzq-detail-innerfund/Index","embedded-trade":"/components/embeddedTrade","trade-skeleton":"/pages/quote/components/trade-skeleton","toggle-broker":"/pages/quote/components/ToggleBroker","task":"/pages/asyncCom/st-act-task/components/task/index","marquee-wzqxcx":"/pages/asyncCom/stock-base-marquee/Index","marquee-dialog-adv":"/pages/asyncCom/stock-base-marquee/components/dialogAdv","follow-guide":"/pages/asyncCom/components/followGuide","subscribe-guide":"/pages/asyncCom/components/subscribeGuide","main-switch-guide":"/pages/quote/components/mainSwitchGuide","share-button":"/pages/quote/components/ShareButton","bottom-banner":"/pages/asyncCom/st-act-premotes/src/components/delivery/GlobalBottomBanner/index","delivery-guide-subscribe":"/pages/asyncCom/st-delivery-guide-subscribe/src/index","privacy-policy-modal":"/node-modules/@tencent/wzq-privacy-policy-modal/PrivacyPolicyModal","stock-remind-setting":"/pages/quote/stock-remind-setting/openRemindPop","mp-bubble":"/pages/asyncCom/st-act-premotes/src/components/Bubble/mpwzq/index","mini-apply":"/pages/quote/st-mini-apply/src/index","etf-recommend":"/pages/quote/st-eft-recommend/src/mp","stock-mp-detail-list":"/pages/commentSbg/wzq-lite-comment/pages/quote-comment/index","com-edit":"/pages/commentSbg/wzq-lite-comment/components/comEdit/index","fund-hs":"/pages/detailSbg/wzq-detail-fund-hs/FundsAnalysisHS","fund-h-k":"/pages/detailSbg/wzq-lite-hkfund-tab/FundHK","fund-e-t-f":"/pages/detailSbg/wzq-lite-etf-fund/FundETF","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/quote/rotateDetail.json'] = {"enablePullDownRefresh":false,"disableScroll":true,"pageOrientation":"landscape","navigationStyle":"custom","usingComponents":{"mini-quotation":"/pages/quote/wzq-light-quotation/MiniQuotation","chart-wrapper":"/pages/quote/components/ChartWrapper","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/quote/st-eft-recommend/components/etfInfo.json'] = {"component":true,"usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/quote/st-eft-recommend/components/etfItem.json'] = {"component":true,"usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/quote/st-eft-recommend/components/etfSwiperMp.json'] = {"component":true,"usingComponents":{"etf-item":"/pages/quote/st-eft-recommend/components/etfItem","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/quote/st-eft-recommend/src/mp.json'] = {"component":true,"usingComponents":{"etf-info":"/pages/quote/st-eft-recommend/components/etfInfo","etf-swiper-mp":"/pages/quote/st-eft-recommend/components/etfSwiperMp","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/quote/st-mini-apply/components/bottomButton.json'] = {"component":true,"usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/quote/st-mini-apply/components/dealerList.json'] = {"component":true,"usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/quote/st-mini-apply/components/highestBroker.json'] = {"component":true,"usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/quote/st-mini-apply/src/index.json'] = {"componentGenerics":{"scoped-slots-mini-apply-slot":true},"component":true,"usingComponents":{"dealer-list":"/pages/quote/st-mini-apply/components/dealerList","highest-broker":"/pages/quote/st-mini-apply/components/highestBroker","bottom-button":"/pages/quote/st-mini-apply/components/bottomButton","semi-mask":"/pages/asyncCom/st-semi-modal/index","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"},"componentPlaceholder":{"semi-mask":"view"}};
		__wxAppCode__['pages/quote/st-quote-bottom-bar/components/bottomBar/lite.json'] = {"component":true,"usingComponents":{"more-dialog":"/pages/quote/st-quote-bottom-bar/components/moreDialog","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/quote/st-quote-bottom-bar/components/moreDialog.json'] = {"component":true,"usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/quote/stock-remind-setting/components/MarketIcon.json'] = {"component":true,"usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/quote/stock-remind-setting/components/bubble.json'] = {"component":true,"usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/quote/stock-remind-setting/components/customTopBar.json'] = {"component":true,"usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/quote/stock-remind-setting/components/preSettingRemind.json'] = {"component":true,"usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/quote/stock-remind-setting/components/remindItem.json'] = {"component":true,"usingComponents":{"market-icon":"/pages/quote/stock-remind-setting/components/MarketIcon","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/quote/stock-remind-setting/components/settingDetail.json'] = {"component":true,"usingComponents":{"bubble":"/pages/quote/stock-remind-setting/components/bubble","switch-btn":"/pages/quote/stock-remind-setting/components/switchBtn","tag-list":"/pages/quote/stock-remind-setting/components/tagList","custom-input":"/pages/asyncCom/stock-ui/mp/custom-input/index","ydtx-tip":"/pages/quote/stock-remind-setting/components/ydtxTip","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"},"componentPlaceholder":{"custom-input":"view"}};
		__wxAppCode__['pages/quote/stock-remind-setting/components/switchBtn.json'] = {"component":true,"usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/quote/stock-remind-setting/components/tagList.json'] = {"component":true,"usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/quote/stock-remind-setting/components/ydtxTip.json'] = {"component":true,"usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/quote/stock-remind-setting/openRemindPop.json'] = {"component":true,"usingComponents":{"pre-setting-remind":"/pages/quote/stock-remind-setting/components/preSettingRemind","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/quote/stock-remind-setting/remindList.json'] = {"component":true,"usingComponents":{"remind-item":"/pages/quote/stock-remind-setting/components/remindItem","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/quote/stock-remind-setting/settingPage.json'] = {"component":true,"usingComponents":{"setting-detail":"/pages/quote/stock-remind-setting/components/settingDetail","topbar":"/pages/quote/stock-remind-setting/components/customTopBar","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/quote/stockfe-kline/src/kline.json'] = {"component":true,"usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/quote/stockfe-kline/src/mins.json'] = {"component":true,"usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/quote/tradeLineIntro.json'] = {"usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/quote/wzq-detail-topbar/topBar.json'] = {"component":true,"usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/quote/wzq-detail-trade-detail/TradeDetail.json'] = {"component":true,"usingComponents":{"portrait":"/pages/quote/wzq-detail-trade-detail/portrait","landscape":"/pages/quote/wzq-detail-trade-detail/landscape","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/quote/wzq-detail-trade-detail/components/FlashPrice.json'] = {"component":true,"usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/quote/wzq-detail-trade-detail/components/Handicap.json'] = {"component":true,"usingComponents":{"flash-price":"/pages/quote/wzq-detail-trade-detail/components/FlashPrice","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/quote/wzq-detail-trade-detail/components/TradeList.json'] = {"component":true,"usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/quote/wzq-detail-trade-detail/landscape.json'] = {"component":true,"usingComponents":{"flash-price":"/pages/quote/wzq-detail-trade-detail/components/FlashPrice","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/quote/wzq-detail-trade-detail/portrait.json'] = {"component":true,"usingComponents":{"handicap":"/pages/quote/wzq-detail-trade-detail/components/Handicap","trade-list":"/pages/quote/wzq-detail-trade-detail/components/TradeList","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/quote/wzq-light-quotation/AHADRBar.json'] = {"component":true,"usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/quote/wzq-light-quotation/BondBar.json'] = {"component":true,"usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/quote/wzq-light-quotation/DelistBar.json'] = {"component":true,"usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/quote/wzq-light-quotation/ETFBar.json'] = {"component":true,"usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/quote/wzq-light-quotation/FlashPrice.json'] = {"component":true,"usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/quote/wzq-light-quotation/IndexBar.json'] = {"component":true,"usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/quote/wzq-light-quotation/MiniQuotation.json'] = {"component":true,"usingComponents":{"flash-price":"/pages/quote/wzq-light-quotation/FlashPrice","a-h-a-d-r-bar":"/pages/quote/wzq-light-quotation/AHADRBar","bond-bar":"/pages/quote/wzq-light-quotation/BondBar","index-bar":"/pages/quote/wzq-light-quotation/IndexBar","delist-bar":"/pages/quote/wzq-light-quotation/DelistBar","e-t-f-bar":"/pages/quote/wzq-light-quotation/ETFBar","u-s-pan":"/pages/quote/wzq-light-quotation/USPan","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/quote/wzq-light-quotation/USPan.json'] = {"component":true,"usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/quote/wzq-lite-mergenews/MergeNews.json'] = {"component":true,"usingComponents":{"no-data":"/pages/quote/wzq-lite-mergenews/NoData","news-item":"/pages/quote/wzq-lite-mergenews/components/NewsItem","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/quote/wzq-lite-mergenews/NoData.json'] = {"component":true,"usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/quote/wzq-lite-mergenews/components/NewsItem.json'] = {"component":true,"usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/quote/wzq-lite-smallfund/Index.json'] = {"component":true,"usingComponents":{"error-status":"/pages/quote/wzq-lite-smallfund/error-status/index","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/quote/wzq-lite-smallfund/error-status/index.json'] = {"component":true,"usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
	;var __WXML_DEP__=__WXML_DEP__||{};var __globalThis=(typeof __vd_version_info__!=='undefined'&&typeof __vd_version_info__.globalThis!=='undefined')?__vd_version_info__.globalThis:window;var __webviewId__=__webviewId__;var __wxAppCode__= __wxAppCode__||{};var __subPageFrameReady__=__globalThis.__subPageFrameReady__||function(){};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var __subPageFrameStartTime__=Date.now();;/*v0.5vv_20211229_syb_scopedata*/__globalThis.__wcc_version__='v0.5vv_20211229_syb_scopedata';__globalThis.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
var outerGlobal=typeof __globalThis==='undefined'?window:__globalThis;$gwx6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
if(typeof global==='undefined'){if (typeof __GWX_GLOBAL__==='undefined')global={};else global=__GWX_GLOBAL__;}if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
if (typeof $gwx === 'function') $gwx('init', global);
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
var z=__WXML_GLOBAL__.ops_set.$gwx6 || [];
__WXML_GLOBAL__.ops_set.$gwx6=z;
__WXML_GLOBAL__.ops_init.$gwx6=true;
var nv_require=function(){var nnm={"p_./pages/quote/components/mini-hq-chart/chart/event.wxs":np_0,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./pages/quote/components/mini-hq-chart/chart/SettingPopup.wxml']={};
f_['./pages/quote/components/mini-hq-chart/chart/SettingPopup.wxml']['events'] =f_['./pages/quote/components/mini-hq-chart/chart/event.wxs'] || nv_require("p_./pages/quote/components/mini-hq-chart/chart/event.wxs");
f_['./pages/quote/components/mini-hq-chart/chart/SettingPopup.wxml']['events']();

f_['./pages/quote/components/mini-hq-chart/chart/event.wxs'] = nv_require("p_./pages/quote/components/mini-hq-chart/chart/event.wxs");
function np_0(){var nv_module={nv_exports:{}};var nv_startX = 0;var nv_startY = 0;nv_module.nv_exports = ({nv_touchstart:(function (nv_event){var nv_touch = nv_event.nv_touches[(0)];nv_startX = nv_touch.nv_clientX;nv_startY = nv_touch.nv_clientY}),nv_touchmove:(function (nv_event){var nv_disabbleDirection = nv_event.nv_currentTarget.nv_dataset.nv_direction;var nv_touch = nv_event.nv_touches[(0)];var nv_currentX = nv_touch.nv_clientX;var nv_currentY = nv_touch.nv_clientY;var nv_moveX = nv_currentX - nv_startX;var nv_moveY = nv_currentY - nv_startY;nv_startX = nv_currentX;nv_startY = nv_currentY;if (nv_disabbleDirection === 'right'){return(Math.nv_abs(nv_moveX) > Math.nv_abs(nv_moveY) && nv_moveX > 0)};if (nv_disabbleDirection === 'left'){return(Math.nv_abs(nv_moveX) > Math.nv_abs(nv_moveY) && nv_moveX < 0)};if (nv_disabbleDirection === 'leftright'){return(!Math.nv_abs(nv_moveX) > Math.nv_abs(nv_moveY))};return(true)}),nv_touchend:(function (){nv_startX = 0;nv_startY = 0}),});return nv_module.nv_exports;}

var x=[];if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx6();;var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){var BASE_DEVICE_WIDTH = 750;
var isIOS=navigator.userAgent.match("iPhone");
var deviceWidth = window.screen.width || 375;
var deviceDPR = window.devicePixelRatio || 2;
var checkDeviceWidth = window.__checkDeviceWidth__ || function() {
var newDeviceWidth = window.screen.width || 375
var newDeviceDPR = window.devicePixelRatio || 2
var newDeviceHeight = window.screen.height || 375
if (window.screen.orientation && /^landscape/.test(window.screen.orientation.type || '')) newDeviceWidth = newDeviceHeight
if (newDeviceWidth !== deviceWidth || newDeviceDPR !== deviceDPR) {
deviceWidth = newDeviceWidth
deviceDPR = newDeviceDPR
}
}
checkDeviceWidth()
var eps = 1e-4;
var transformRPX = window.__transformRpx__ || function(number, newDeviceWidth) {
if ( number === 0 ) return 0;
number = number / BASE_DEVICE_WIDTH * ( newDeviceWidth || deviceWidth );
number = Math.floor(number + eps);
if (number === 0) {
if (deviceDPR === 1 || !isIOS) {
return 1;
} else {
return 0.5;
}
}
return number;
}
window.__rpxRecalculatingFuncs__ = window.__rpxRecalculatingFuncs__ || [];
var __COMMON_STYLESHEETS__ = __COMMON_STYLESHEETS__||{}

var setCssToHead = function(file, _xcInvalid, info) {
var Ca = {};
var css_id;
var info = info || {};
var _C = __COMMON_STYLESHEETS__
function makeup(file, opt) {
var _n = typeof(file) === "string";
if ( _n && Ca.hasOwnProperty(file)) return "";
if ( _n ) Ca[file] = 1;
var ex = _n ? _C[file] : file;
var res="";
for (var i = ex.length - 1; i >= 0; i--) {
var content = ex[i];
if (typeof(content) === "object")
{
var op = content[0];
if ( op == 0 )
res = transformRPX(content[1], opt.deviceWidth) + (window.__convertRpxToVw__ ? "vw" : "px") + res;
else if ( op == 1)
res = opt.suffix + res;
else if ( op == 2 )
res = makeup(content[1], opt) + res;
}
else
res = content + res
}
return res;
}
var styleSheetManager = window.__styleSheetManager2__
var rewritor = function(suffix, opt, style){
opt = opt || {};
suffix = suffix || "";
opt.suffix = suffix;
if ( opt.allowIllegalSelector != undefined && _xcInvalid != undefined )
{
if ( opt.allowIllegalSelector )
console.warn( "For developer:" + _xcInvalid );
else
{
console.error( _xcInvalid );
}
}
Ca={};
css = makeup(file, opt);
if (styleSheetManager) {
var key = (info.path || Math.random()) + ':' + suffix
if (!style) {
styleSheetManager.addItem(key, info.path);
window.__rpxRecalculatingFuncs__.push(function(size){
opt.deviceWidth = size.width;
rewritor(suffix, opt, true);
});
}
styleSheetManager.setCss(key, css);
return;
}
if ( !style )
{
var head = document.head || document.getElementsByTagName('head')[0];
style = document.createElement('style');
style.type = 'text/css';
style.setAttribute( "wxss:path", info.path );
head.appendChild(style);
window.__rpxRecalculatingFuncs__.push(function(size){
opt.deviceWidth = size.width;
rewritor(suffix, opt, style);
});
}
if (style.styleSheet) {
style.styleSheet.cssText = css;
} else {
if ( style.childNodes.length == 0 )
style.appendChild(document.createTextNode(css));
else
style.childNodes[0].nodeValue = css;
}
}
return rewritor;
}
setCssToHead([])();setCssToHead([],undefined,{path:"./pages/quote/app.wxss"})();;;}var __subPageFrameEndTime__=Date.now();__subPageFrameReady__('/pages/quote/');$gwx6_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_0 || [];
function gz$gwx6_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[4],[[5],[[5],[[5],[[5],[[5],[1,'chart-wrapper']],[1,'_div']],[1,'data-v-4b90a72c']],[[2,'?:'],[[2,'==='],[[7],[3,'skin']],[1,'black']],[1,'skin-black'],[1,'']]],[[2,'?:'],[[7],[3,'landscape']],[1,'chart-wrapper-landscape'],[1,'']]]])
Z([[2,'+'],[[2,'+'],[[2,'+'],[1,'min-height:'],[[2,'+'],[[7],[3,'height']],[1,'px']]],[1,';']],[[2,'+'],[[2,'+'],[1,'margin-left:'],[[2,'+'],[[7],[3,'left']],[1,'px']]],[1,';']]])
Z([[7],[3,'settingReady']])
Z([3,'__l'])
Z([3,'__e'])
Z(z[4])
Z(z[4])
Z(z[4])
Z(z[4])
Z(z[4])
Z(z[4])
Z(z[4])
Z(z[4])
Z(z[4])
Z(z[4])
Z(z[4])
Z([3,'data-v-4b90a72c vue-ref'])
Z([[7],[3,'setting']])
Z([[4],[[5],[[5],[[5],[[5],[[5],[[5],[[5],[[5],[[5],[[5],[[5],[[5],[[4],[[5],[[5],[1,'^moveChartTop']],[[4],[[5],[[4],[[5],[1,'moveChartTop']]]]]]]],[[4],[[5],[[5],[1,'^updateSetting']],[[4],[[5],[[4],[[5],[1,'updateSetting']]]]]]]],[[4],[[5],[[5],[1,'^getMarketState']],[[4],[[5],[[4],[[5],[1,'getMarketState']]]]]]]],[[4],[[5],[[5],[1,'^getExtraInfo']],[[4],[[5],[[4],[[5],[1,'getExtraInfo']]]]]]]],[[4],[[5],[[5],[1,'^getUSPanData']],[[4],[[5],[[4],[[5],[1,'getUSPanData']]]]]]]],[[4],[[5],[[5],[1,'^getZDP']],[[4],[[5],[[4],[[5],[1,'getZDP']]]]]]]],[[4],[[5],[[5],[1,'^getIntroduce']],[[4],[[5],[[4],[[5],[1,'getIntroduce']]]]]]]],[[4],[[5],[[5],[1,'^switchChart']],[[4],[[5],[[4],[[5],[1,'switchChart']]]]]]]],[[4],[[5],[[5],[1,'^openLandscape']],[[4],[[5],[[4],[[5],[1,'openLandscape']]]]]]]],[[4],[[5],[[5],[1,'^closeLandscape']],[[4],[[5],[[4],[[5],[1,'closeLandscape']]]]]]]],[[4],[[5],[[5],[1,'^onTipTap']],[[4],[[5],[[4],[[5],[1,'onTipTap']]]]]]]],[[4],[[5],[[5],[1,'^onBarTap']],[[4],[[5],[[4],[[5],[1,'onBarTap']]]]]]]]])
Z([3,'composition'])
Z([[7],[3,'height']])
Z([[2,'||'],[[7],[3,'isIndex']],[[7],[3,'isPlate']]])
Z([[7],[3,'isAccountOpen']])
Z([[7],[3,'landscape']])
Z([[7],[3,'market']])
Z([[7],[3,'pageReady']])
Z([[7],[3,'queryTabKey']])
Z([[7],[3,'quote']])
Z([[7],[3,'scode']])
Z([3,'augmented'])
Z([[2,'?:'],[[2,'==='],[[7],[3,'skin']],[1,'white']],[1,'plain'],[1,'dark']])
Z([[7],[3,'stockType']])
Z([3,'6f353fb4-1'])
Z([[4],[[5],[1,'default']]])
Z([[7],[3,'width']])
Z([[6],[[7],[3,'$root']],[3,'m0']])
Z([[6],[[7],[3,'$root']],[3,'m1']])
Z(z[3])
Z([3,'data-v-4b90a72c'])
Z([3,'redBag'])
Z([[2,'+'],[[2,'+'],[1,'6f353fb4-2'],[1,',']],[1,'6f353fb4-1']])
Z(z[34])
Z([[2,'&&'],[[7],[3,'settingReady']],[[7],[3,'landscape']]])
Z(z[3])
Z(z[16])
Z([3,'toolBox'])
Z(z[23])
Z(z[24])
Z(z[28])
Z(z[17])
Z([[7],[3,'skin']])
Z([3,'6f353fb4-3'])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_0=true;
var x=['./pages/quote/components/ChartWrapper.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_0_1()
var oB=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,2,e,s,gg)){xC.wxVkey=1
var fE=_mz(z,'composition',['bind:__l',3,'bind:closeLandscape',1,'bind:getExtraInfo',2,'bind:getIntroduce',3,'bind:getMarketState',4,'bind:getUSPanData',5,'bind:getZDP',6,'bind:moveChartTop',7,'bind:onBarTap',8,'bind:onTipTap',9,'bind:openLandscape',10,'bind:switchChart',11,'bind:updateSetting',12,'class',13,'customSetting',14,'data-event-opts',15,'data-ref',16,'height',17,'hideHandicap',18,'isAccountOpen',19,'landscape',20,'market',21,'pageReady',22,'queryTabKey',23,'quote',24,'scode',25,'scopedSlotsCompiler',26,'skin',27,'stockType',28,'vueId',29,'vueSlots',30,'width',31],[],e,s,gg)
var cF=_v()
_(fE,cF)
if(_oz(z,35,e,s,gg)){cF.wxVkey=1
var hG=_v()
_(cF,hG)
if(_oz(z,36,e,s,gg)){hG.wxVkey=1
var oH=_mz(z,'redbag-animate',['bind:__l',37,'class',1,'slot',2,'vueId',3,'width',4],[],e,s,gg)
_(hG,oH)
}
hG.wxXCkey=1
hG.wxXCkey=3
}
cF.wxXCkey=1
cF.wxXCkey=3
_(xC,fE)
}
var oD=_v()
_(oB,oD)
if(_oz(z,42,e,s,gg)){oD.wxVkey=1
var cI=_mz(z,'tool-box',['bind:__l',43,'class',1,'data-ref',2,'landscape',3,'market',4,'scode',5,'setting',6,'skin',7,'vueId',8],[],e,s,gg)
_(oD,cI)
}
xC.wxXCkey=1
xC.wxXCkey=3
oD.wxXCkey=1
oD.wxXCkey=3
_(r,oB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/quote/components/ChartWrapper.wxml'] = [$gwx6_XC_0, './pages/quote/components/ChartWrapper.wxml'];else __wxAppCode__['pages/quote/components/ChartWrapper.wxml'] = $gwx6_XC_0( './pages/quote/components/ChartWrapper.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/quote/components/ChartWrapper.wxss'] = setCssToHead([".",[1],"chart-wrapper.",[1],"data-v-4b90a72c{box-sizing:border-box;margin-left:env(safe-area-inset-left);padding-left:1.067vmin;padding-right:1.067vmin;padding-top:0;width:calc(100vw - env(safe-area-inset-left) - env(safe-area-inset-right))}\n.",[1],"chart-wrapper.",[1],"chart-wrapper-landscape.",[1],"data-v-4b90a72c{padding:0}\n",],undefined,{path:"./pages/quote/components/ChartWrapper.wxss"});
}$gwx6_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_1 || [];
function gz$gwx6_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'__e'])
Z([[4],[[5],[[5],[[5],[[5],[1,'mask-wrapper']],[1,'_div']],[1,'data-v-c47751fa']],[[2,'?:'],[[7],[3,'landscape']],[1,'mask-wrapper-landscape'],[1,'']]]])
Z([[4],[[5],[[4],[[5],[[5],[1,'touchmove']],[[4],[[5],[[4],[[5],[[5],[1,'e0']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'popup-wrapper _div data-v-c47751fa'])
Z([[7],[3,'title']])
Z([3,'title-area _div data-v-c47751fa'])
Z([a,[[7],[3,'title']]])
Z([3,'content-area data-v-c47751fa vue-ref'])
Z([3,'scrollView'])
Z([1,true])
Z([3,'button-area _div data-v-c47751fa'])
Z([[7],[3,'leftButton']])
Z(z[0])
Z([3,'button-left _div data-v-c47751fa'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[1,'onLeft']]]]]]]]])
Z([a,[[7],[3,'leftButton']]])
Z(z[0])
Z([3,'button-right _div data-v-c47751fa'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[1,'onRight']]]]]]]]])
Z([a,[[7],[3,'rightButton']]])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_1=true;
var x=['./pages/quote/components/Modal.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_1_1()
var lK=_mz(z,'view',['catchtouchmove',0,'class',1,'data-event-opts',1],[],e,s,gg)
var aL=_n('view')
_rz(z,aL,'class',3,e,s,gg)
var tM=_v()
_(aL,tM)
if(_oz(z,4,e,s,gg)){tM.wxVkey=1
var eN=_n('view')
_rz(z,eN,'class',5,e,s,gg)
var bO=_oz(z,6,e,s,gg)
_(eN,bO)
_(tM,eN)
}
var oP=_mz(z,'scroll-view',['class',7,'data-ref',1,'scrollY',2],[],e,s,gg)
var xQ=_n('slot')
_(oP,xQ)
_(aL,oP)
var oR=_n('view')
_rz(z,oR,'class',10,e,s,gg)
var fS=_v()
_(oR,fS)
if(_oz(z,11,e,s,gg)){fS.wxVkey=1
var cT=_mz(z,'view',['bindtap',12,'class',1,'data-event-opts',2],[],e,s,gg)
var hU=_oz(z,15,e,s,gg)
_(cT,hU)
_(fS,cT)
}
var oV=_mz(z,'view',['bindtap',16,'class',1,'data-event-opts',2],[],e,s,gg)
var cW=_oz(z,19,e,s,gg)
_(oV,cW)
_(oR,oV)
fS.wxXCkey=1
_(aL,oR)
tM.wxXCkey=1
_(lK,aL)
_(r,lK)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/quote/components/Modal.wxml'] = [$gwx6_XC_1, './pages/quote/components/Modal.wxml'];else __wxAppCode__['pages/quote/components/Modal.wxml'] = $gwx6_XC_1( './pages/quote/components/Modal.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/quote/components/Modal.wxss'] = setCssToHead([".",[1],"mask-wrapper.",[1],"data-v-c47751fa{align-items:center;background-color:var(--mask-2);bottom:0;display:flex;justify-content:center;left:0;position:fixed;right:0;top:0;z-index:99999}\n.",[1],"mask-wrapper .",[1],"popup-wrapper.",[1],"data-v-c47751fa{animation:fadeIn-data-v-c47751fa .4s;background-color:var(--fill-2);border-radius:1.067vmin;width:80%}\n.",[1],"mask-wrapper .",[1],"popup-wrapper .",[1],"title-area.",[1],"data-v-c47751fa{color:var(--color-heavygray);font-size:4.267vmin;font-weight:500;margin:4.267vmin 0;text-align:center}\n.",[1],"mask-wrapper .",[1],"popup-wrapper .",[1],"content-area.",[1],"data-v-c47751fa{display:block;max-height:80vmin;overflow:scroll}\n.",[1],"mask-wrapper .",[1],"popup-wrapper .",[1],"button-area.",[1],"data-v-c47751fa{border-top:.133vmin solid var(--border-light);color:var(--color-primary-1);display:flex;font-size:4.267vmin;font-weight:500;height:13.333vmin;justify-content:space-between;width:100%}\n.",[1],"mask-wrapper .",[1],"popup-wrapper .",[1],"button-area .",[1],"button-left.",[1],"data-v-c47751fa,.",[1],"mask-wrapper .",[1],"popup-wrapper .",[1],"button-area .",[1],"button-right.",[1],"data-v-c47751fa{align-items:center;display:flex;height:100%;justify-content:center;width:100%}\n.",[1],"mask-wrapper .",[1],"popup-wrapper .",[1],"button-area .",[1],"button-left.",[1],"data-v-c47751fa{border-right:.133vmin solid var(--border-light)}\n.",[1],"mask-wrapper-landscape .",[1],"popup-wrapper.",[1],"data-v-c47751fa{width:50%}\n@keyframes fadeIn-data-v-c47751fa{0%{opacity:0;transform:scale(0)}\n50%{transform:scale(1.1)}\n100%{opacity:1;transform:scale(1)}\n}",],undefined,{path:"./pages/quote/components/Modal.wxss"});
}$gwx6_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_2 || [];
function gz$gwx6_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showBar']])
Z([3,'recom-bar _div data-v-8165c02c'])
Z([3,'title-wrapper _div data-v-8165c02c'])
Z([3,'index'])
Z([3,'item'])
Z([[6],[[7],[3,'$root']],[3,'l0']])
Z([3,'id'])
Z([[2,'==='],[[7],[3,'nowIndex']],[[7],[3,'index']]])
Z([3,'__e'])
Z([[4],[[5],[[5],[[5],[[5],[1,'item']],[1,'_div']],[1,'data-v-8165c02c']],[[2,'?:'],[[2,'>'],[[6],[[7],[3,'list']],[3,'length']],[1,1]],[1,'animation'],[1,'']]]])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e0']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([[8],'item',[[6],[[7],[3,'item']],[3,'$orig']]])
Z([3,'image _img data-v-8165c02c'])
Z([[6],[[7],[3,'item']],[3,'m0']])
Z([[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'isNews']])
Z([3,'title title-news _div data-v-8165c02c'])
Z([a,[[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'title']]])
Z([[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'isEvent']])
Z([3,'title title-event _div data-v-8165c02c'])
Z([a,[[2,'+'],[[2,'+'],[[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'title']],[1,'｜']],[[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'desc']]]])
Z([3,'triangle _img data-v-8165c02c'])
Z([3,'https://st.gtimg.com/design/2b320daaeb3f10b978cf90574830f53c.png'])
Z(z[8])
Z([3,'close-wrapper _div data-v-8165c02c'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e1']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'close _img data-v-8165c02c'])
Z([3,'https://st.gtimg.com/design/c88bacb6962581df77d488e45027061b.png'])
Z([[7],[3,'showPopup']])
Z(z[8])
Z(z[8])
Z([[4],[[5],[[5],[[5],[[5],[1,'shadow-layer']],[1,'_div']],[1,'data-v-8165c02c']],[[2,'?:'],[[7],[3,'popupIn']],[1,'fade-in'],[1,'fade-out']]]])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e2']],[[4],[[5],[1,'$event']]]]]]]]]],[[4],[[5],[[5],[1,'touchmove']],[[4],[[5],[[4],[[5],[[5],[1,'e3']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z(z[8])
Z([[4],[[5],[[5],[[5],[[5],[1,'content-layer']],[1,'_div']],[1,'data-v-8165c02c']],[[2,'?:'],[[7],[3,'popupIn']],[1,'slide-in'],[1,'slide-out']]]])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e4']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z(z[23])
Z(z[8])
Z(z[25])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e5']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z(z[26])
Z([3,'text-wrapper _div data-v-8165c02c'])
Z([[6],[[7],[3,'newsList']],[3,'length']])
Z([3,'topic _div data-v-8165c02c'])
Z([3,'新闻'])
Z([3,'__i0__'])
Z(z[4])
Z([[6],[[7],[3,'$root']],[3,'l1']])
Z(z[6])
Z(z[8])
Z([3,'item _div data-v-8165c02c'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e6']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z(z[11])
Z(z[12])
Z([[6],[[7],[3,'item']],[3,'m1']])
Z([3,'title _div data-v-8165c02c'])
Z([a,[[2,'+'],[[2,'+'],[1,''],[[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'title']]],[1,'']]])
Z([3,'arrow _img data-v-8165c02c'])
Z([3,'https://st.gtimg.com/design/fd9a288e0a3511afe0ab85345f537373.svg'])
Z([3,'line _div data-v-8165c02c'])
Z([[6],[[7],[3,'eventList']],[3,'length']])
Z(z[42])
Z([3,'大事'])
Z([3,'__i1__'])
Z(z[4])
Z([[6],[[7],[3,'$root']],[3,'l2']])
Z(z[6])
Z(z[49])
Z(z[12])
Z([[6],[[7],[3,'item']],[3,'m2']])
Z(z[54])
Z([a,[[2,'+'],[[2,'+'],[[2,'+'],[[2,'+'],[1,''],[[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'title']]],[1,'｜']],[[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'desc']]],[1,'']]])
Z([[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'notice_id']])
Z(z[8])
Z([3,'notice _div data-v-8165c02c'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e7']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z(z[11])
Z([3,'【查看公告】'])
Z([[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'research_id']])
Z(z[8])
Z(z[73])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e8']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z(z[11])
Z([3,'【查看研报】'])
Z(z[8])
Z([3,'more-wrapper _div data-v-8165c02c'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e9']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'more-text _div data-v-8165c02c'])
Z([3,'更多大事提醒'])
Z([3,'more-arrow _img data-v-8165c02c'])
Z(z[57])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_2=true;
var x=['./pages/quote/components/NewsBar.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_2_1()
var lY=_v()
_(r,lY)
if(_oz(z,0,e,s,gg)){lY.wxVkey=1
var aZ=_n('view')
_rz(z,aZ,'class',1,e,s,gg)
var e2=_n('view')
_rz(z,e2,'class',2,e,s,gg)
var b3=_v()
_(e2,b3)
var o4=function(o6,x5,f7,gg){
var h9=_v()
_(f7,h9)
if(_oz(z,7,o6,x5,gg)){h9.wxVkey=1
var o0=_mz(z,'view',['catchtap',8,'class',1,'data-event-opts',2,'data-event-params',3],[],o6,x5,gg)
var oBB=_mz(z,'image',['class',12,'src',1],[],o6,x5,gg)
_(o0,oBB)
var cAB=_v()
_(o0,cAB)
if(_oz(z,14,o6,x5,gg)){cAB.wxVkey=1
var lCB=_n('view')
_rz(z,lCB,'class',15,o6,x5,gg)
var aDB=_oz(z,16,o6,x5,gg)
_(lCB,aDB)
_(cAB,lCB)
}
else{cAB.wxVkey=2
var tEB=_v()
_(cAB,tEB)
if(_oz(z,17,o6,x5,gg)){tEB.wxVkey=1
var eFB=_n('view')
_rz(z,eFB,'class',18,o6,x5,gg)
var bGB=_oz(z,19,o6,x5,gg)
_(eFB,bGB)
_(tEB,eFB)
var oHB=_mz(z,'image',['class',20,'src',1],[],o6,x5,gg)
_(tEB,oHB)
}
tEB.wxXCkey=1
}
cAB.wxXCkey=1
_(h9,o0)
}
h9.wxXCkey=1
return f7
}
b3.wxXCkey=2
_2z(z,5,o4,e,s,gg,b3,'item','index','id')
_(aZ,e2)
var xIB=_mz(z,'view',['catchtap',22,'class',1,'data-event-opts',2],[],e,s,gg)
var oJB=_mz(z,'image',['class',25,'src',1],[],e,s,gg)
_(xIB,oJB)
_(aZ,xIB)
var t1=_v()
_(aZ,t1)
if(_oz(z,27,e,s,gg)){t1.wxVkey=1
var fKB=_mz(z,'view',['catchtap',28,'catchtouchmove',1,'class',2,'data-event-opts',3],[],e,s,gg)
var cLB=_mz(z,'view',['catchtap',32,'class',1,'data-event-opts',2],[],e,s,gg)
var hMB=_n('view')
_rz(z,hMB,'class',35,e,s,gg)
var oNB=_mz(z,'image',['catchtap',36,'class',1,'data-event-opts',2,'src',3],[],e,s,gg)
_(hMB,oNB)
_(cLB,hMB)
var cOB=_n('view')
_rz(z,cOB,'class',40,e,s,gg)
var oPB=_v()
_(cOB,oPB)
if(_oz(z,41,e,s,gg)){oPB.wxVkey=1
var aRB=_n('view')
_rz(z,aRB,'class',42,e,s,gg)
var tSB=_oz(z,43,e,s,gg)
_(aRB,tSB)
_(oPB,aRB)
var eTB=_v()
_(oPB,eTB)
var bUB=function(xWB,oVB,oXB,gg){
var cZB=_mz(z,'view',['catchtap',48,'class',1,'data-event-opts',2,'data-event-params',3],[],xWB,oVB,gg)
var h1B=_mz(z,'image',['class',52,'src',1],[],xWB,oVB,gg)
_(cZB,h1B)
var o2B=_n('view')
_rz(z,o2B,'class',54,xWB,oVB,gg)
var c3B=_oz(z,55,xWB,oVB,gg)
_(o2B,c3B)
var o4B=_mz(z,'image',['class',56,'src',1],[],xWB,oVB,gg)
_(o2B,o4B)
_(cZB,o2B)
_(oXB,cZB)
return oXB
}
eTB.wxXCkey=2
_2z(z,46,bUB,e,s,gg,eTB,'item','__i0__','id')
var l5B=_n('view')
_rz(z,l5B,'class',58,e,s,gg)
_(oPB,l5B)
}
var lQB=_v()
_(cOB,lQB)
if(_oz(z,59,e,s,gg)){lQB.wxVkey=1
var a6B=_n('view')
_rz(z,a6B,'class',60,e,s,gg)
var t7B=_oz(z,61,e,s,gg)
_(a6B,t7B)
_(lQB,a6B)
var e8B=_v()
_(lQB,e8B)
var b9B=function(xAC,o0B,oBC,gg){
var cDC=_n('view')
_rz(z,cDC,'class',66,xAC,o0B,gg)
var hEC=_mz(z,'image',['class',67,'src',1],[],xAC,o0B,gg)
_(cDC,hEC)
var oFC=_n('view')
_rz(z,oFC,'class',69,xAC,o0B,gg)
var oHC=_oz(z,70,xAC,o0B,gg)
_(oFC,oHC)
var cGC=_v()
_(oFC,cGC)
if(_oz(z,71,xAC,o0B,gg)){cGC.wxVkey=1
var lIC=_mz(z,'view',['catchtap',72,'class',1,'data-event-opts',2,'data-event-params',3],[],xAC,o0B,gg)
var aJC=_oz(z,76,xAC,o0B,gg)
_(lIC,aJC)
_(cGC,lIC)
}
else{cGC.wxVkey=2
var tKC=_v()
_(cGC,tKC)
if(_oz(z,77,xAC,o0B,gg)){tKC.wxVkey=1
var eLC=_mz(z,'view',['catchtap',78,'class',1,'data-event-opts',2,'data-event-params',3],[],xAC,o0B,gg)
var bMC=_oz(z,82,xAC,o0B,gg)
_(eLC,bMC)
_(tKC,eLC)
}
tKC.wxXCkey=1
}
cGC.wxXCkey=1
_(cDC,oFC)
_(oBC,cDC)
return oBC
}
e8B.wxXCkey=2
_2z(z,64,b9B,e,s,gg,e8B,'item','__i1__','id')
var oNC=_mz(z,'view',['catchtap',83,'class',1,'data-event-opts',2],[],e,s,gg)
var xOC=_n('view')
_rz(z,xOC,'class',86,e,s,gg)
var oPC=_oz(z,87,e,s,gg)
_(xOC,oPC)
_(oNC,xOC)
var fQC=_mz(z,'image',['class',88,'src',1],[],e,s,gg)
_(oNC,fQC)
_(lQB,oNC)
}
oPB.wxXCkey=1
lQB.wxXCkey=1
_(cLB,cOB)
_(fKB,cLB)
_(t1,fKB)
}
t1.wxXCkey=1
_(lY,aZ)
}
lY.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/quote/components/NewsBar.wxml'] = [$gwx6_XC_2, './pages/quote/components/NewsBar.wxml'];else __wxAppCode__['pages/quote/components/NewsBar.wxml'] = $gwx6_XC_2( './pages/quote/components/NewsBar.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/quote/components/NewsBar.wxss'] = setCssToHead([".",[1],"recom-bar.",[1],"data-v-8165c02c{align-items:center;display:flex;height:5.067vmin;justify-content:space-between;overflow:hidden}\n.",[1],"recom-bar .",[1],"title-wrapper.",[1],"data-v-8165c02c{max-width:calc(100% - 5.333vmin)}\n.",[1],"recom-bar .",[1],"title-wrapper .",[1],"item.",[1],"data-v-8165c02c{align-items:center;display:flex;padding-bottom:1.333vmin}\n.",[1],"recom-bar .",[1],"title-wrapper .",[1],"item.",[1],"animation.",[1],"data-v-8165c02c{animation:carousel-data-v-8165c02c 6s ease forwards}\n@keyframes carousel-data-v-8165c02c{0%{transform:translateY(100%)}\n5%{transform:translateY(0)}\n95%{transform:translateY(0)}\n100%{transform:translateY(-100%)}\n}.",[1],"recom-bar .",[1],"title-wrapper .",[1],"item .",[1],"image.",[1],"data-v-8165c02c{flex-shrink:0;height:4.267vmin;width:4.267vmin}\n.",[1],"recom-bar .",[1],"title-wrapper .",[1],"item .",[1],"title.",[1],"data-v-8165c02c{color:#475166;font-size:3.2vmin;font-weight:400;line-height:4.267vmin;margin-left:1.067vmin;margin-top:.133vmin;overflow:hidden;white-space:nowrap}\n.",[1],"recom-bar .",[1],"title-wrapper .",[1],"item .",[1],"title-news.",[1],"data-v-8165c02c{text-overflow:ellipsis}\n.",[1],"recom-bar .",[1],"title-wrapper .",[1],"item .",[1],"triangle.",[1],"data-v-8165c02c{flex-shrink:0;height:1.067vmin;margin-left:1.067vmin;width:1.6vmin}\n.",[1],"recom-bar .",[1],"close-wrapper.",[1],"data-v-8165c02c{align-items:center;display:flex;margin-left:1.333vmin;padding:.267vmin .267vmin 1.6vmin}\n.",[1],"recom-bar .",[1],"close-wrapper .",[1],"close.",[1],"data-v-8165c02c{height:3.2vmin;width:3.2vmin}\n.",[1],"recom-bar .",[1],"shadow-layer.",[1],"data-v-8165c02c{bottom:0;left:0;position:fixed;right:0;top:0;z-index:9999}\n.",[1],"recom-bar .",[1],"shadow-layer.",[1],"fade-in.",[1],"data-v-8165c02c{animation:fadeIn-data-v-8165c02c .3s ease forwards}\n.",[1],"recom-bar .",[1],"shadow-layer.",[1],"fade-out.",[1],"data-v-8165c02c{animation:fadeOut-data-v-8165c02c .3s ease forwards}\n@keyframes fadeIn-data-v-8165c02c{from{background:transparent}\nto{background:rgba(0,0,0,.4)}\n}@keyframes fadeOut-data-v-8165c02c{from{background:rgba(0,0,0,.4)}\nto{background:transparent}\n}.",[1],"recom-bar .",[1],"shadow-layer .",[1],"content-layer.",[1],"data-v-8165c02c{background-color:#fff;border-top-left-radius:2.133vmin;border-top-right-radius:2.133vmin;bottom:0;left:0;position:fixed;right:0}\n.",[1],"recom-bar .",[1],"shadow-layer .",[1],"content-layer.",[1],"slide-in.",[1],"data-v-8165c02c{animation:slideIn-data-v-8165c02c .3s ease forwards}\n.",[1],"recom-bar .",[1],"shadow-layer .",[1],"content-layer.",[1],"slide-out.",[1],"data-v-8165c02c{animation:slideOut-data-v-8165c02c .3s ease forwards}\n@keyframes slideIn-data-v-8165c02c{from{transform:translateY(100%)}\nto{transform:translateY(0)}\n}@keyframes slideOut-data-v-8165c02c{from{transform:translateY(0)}\nto{transform:translateY(100%)}\n}.",[1],"recom-bar .",[1],"shadow-layer .",[1],"content-layer .",[1],"close-wrapper.",[1],"data-v-8165c02c{align-items:flex-end;display:flex;height:8.533vmin;justify-content:flex-end;padding:0 4.267vmin}\n.",[1],"recom-bar .",[1],"shadow-layer .",[1],"content-layer .",[1],"close-wrapper .",[1],"close.",[1],"data-v-8165c02c{height:4.267vmin;width:4.267vmin}\n.",[1],"recom-bar .",[1],"shadow-layer .",[1],"content-layer .",[1],"text-wrapper.",[1],"data-v-8165c02c{padding:0 3.2vmin calc(3.2vmin + env(safe-area-inset-bottom))}\n.",[1],"recom-bar .",[1],"shadow-layer .",[1],"content-layer .",[1],"text-wrapper .",[1],"topic.",[1],"data-v-8165c02c{color:#262e40;font-size:4.267vmin;font-weight:500;line-height:5.867vmin}\n.",[1],"recom-bar .",[1],"shadow-layer .",[1],"content-layer .",[1],"text-wrapper .",[1],"item.",[1],"data-v-8165c02c{align-items:center;display:flex;margin-top:3.2vmin}\n.",[1],"recom-bar .",[1],"shadow-layer .",[1],"content-layer .",[1],"text-wrapper .",[1],"item .",[1],"image.",[1],"data-v-8165c02c{align-self:flex-start;flex-shrink:0;height:4.267vmin;margin-top:.667vmin;width:4.267vmin}\n.",[1],"recom-bar .",[1],"shadow-layer .",[1],"content-layer .",[1],"text-wrapper .",[1],"item .",[1],"title.",[1],"data-v-8165c02c{color:#475166;font-size:3.733vmin;font-weight:400;line-height:5.6vmin;margin-left:1.067vmin;text-align:justify}\n.",[1],"recom-bar .",[1],"shadow-layer .",[1],"content-layer .",[1],"text-wrapper .",[1],"item .",[1],"title .",[1],"notice.",[1],"data-v-8165c02c{color:#576b95;display:inline-block}\n.",[1],"recom-bar .",[1],"shadow-layer .",[1],"content-layer .",[1],"text-wrapper .",[1],"item .",[1],"arrow.",[1],"data-v-8165c02c{height:3.2vmin;margin-left:1.067vmin;transform:translateY(.267vmin);width:2.133vmin}\n.",[1],"recom-bar .",[1],"shadow-layer .",[1],"content-layer .",[1],"text-wrapper .",[1],"line.",[1],"data-v-8165c02c{background-color:#e9ebf0;height:.133vmin;margin:4.267vmin 0;width:100%}\n.",[1],"recom-bar .",[1],"shadow-layer .",[1],"content-layer .",[1],"text-wrapper .",[1],"more-wrapper.",[1],"data-v-8165c02c{align-items:center;display:flex;margin-top:3.2vmin}\n.",[1],"recom-bar .",[1],"shadow-layer .",[1],"content-layer .",[1],"text-wrapper .",[1],"more-wrapper .",[1],"more-text.",[1],"data-v-8165c02c{color:#7a8499;font-size:3.733vmin;font-weight:400;line-height:5.333vmin}\n.",[1],"recom-bar .",[1],"shadow-layer .",[1],"content-layer .",[1],"text-wrapper .",[1],"more-wrapper .",[1],"more-arrow.",[1],"data-v-8165c02c{height:3.2vmin;margin-left:1.067vmin;width:2.133vmin}\n",],undefined,{path:"./pages/quote/components/NewsBar.wxss"});
}$gwx6_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_3 || [];
function gz$gwx6_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'__e'])
Z([3,'share-button data-v-4c0b66a0'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e0']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'shareCard'])
Z([3,'share'])
Z([3,'true'])
Z([[2,'+'],[[2,'+'],[1,'top:'],[[2,'+'],[[7],[3,'top']],[1,'px']]],[1,';']])
Z([3,'icon-share _div data-v-4c0b66a0'])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_3=true;
var x=['./pages/quote/components/ShareButton.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_3_1()
var hSC=_mz(z,'button',['catchtap',0,'class',1,'data-event-opts',1,'id',2,'openType',3,'plain',4,'style',5],[],e,s,gg)
var oTC=_n('view')
_rz(z,oTC,'class',7,e,s,gg)
_(hSC,oTC)
_(r,hSC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/quote/components/ShareButton.wxml'] = [$gwx6_XC_3, './pages/quote/components/ShareButton.wxml'];else __wxAppCode__['pages/quote/components/ShareButton.wxml'] = $gwx6_XC_3( './pages/quote/components/ShareButton.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/quote/components/ShareButton.wxss'] = setCssToHead([".",[1],"share-button.",[1],"data-v-4c0b66a0{background-color:initial;border:none;left:calc(50% - 10.4vmin);padding:0;position:absolute}\n.",[1],"share-button .",[1],"icon-share.",[1],"data-v-4c0b66a0{background-image:url(https://st.gtimg.com/design/192ea01c67040a7717c5eeb6158c9f22.png);background-repeat:no-repeat;background-size:contain;height:10.4vmin;width:20.8vmin}\n",],undefined,{path:"./pages/quote/components/ShareButton.wxss"});
}$gwx6_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_4 || [];
function gz$gwx6_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'__e'])
Z([3,'select-broker-sheet-wrapper _div'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'onClose']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z(z[0])
Z([3,'action-sheet _div'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e0']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'sheet-header _div'])
Z(z[0])
Z([3,'left-arrow _span'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'onReturn']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z(z[0])
Z([3,'icon-close-bg _span'])
Z(z[2])
Z([3,'title _span'])
Z([3,'请选择券商'])
Z([3,'menu _div'])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'supportTradeList']])
Z(z[16])
Z(z[0])
Z([3,'menu-item _div'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e1']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([[8],'item',[[7],[3,'item']]])
Z([3,'menu-item-left _div'])
Z([3,'__l'])
Z([[6],[[7],[3,'item']],[3,'code']])
Z([3,'broker-logo'])
Z([3,'72rpx'])
Z([[2,'+'],[1,'060a693c-1-'],[[7],[3,'index']]])
Z(z[28])
Z([3,'menu-item-left-vertical _div'])
Z([3,'text _div'])
Z([3,'_span'])
Z([a,[[6],[[7],[3,'item']],[3,'name']]])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'code']],[[7],[3,'currentBrokerCode']]])
Z([3,'menu-item-right _div'])
Z([3,'selected-icon _div'])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_4=true;
var x=['./pages/quote/components/ToggleBroker.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_4_1()
var oVC=_mz(z,'view',['bindtap',0,'class',1,'data-event-opts',1],[],e,s,gg)
var lWC=_mz(z,'view',['catchtap',3,'class',1,'data-event-opts',2],[],e,s,gg)
var aXC=_n('view')
_rz(z,aXC,'class',6,e,s,gg)
var tYC=_mz(z,'label',['bindtap',7,'class',1,'data-event-opts',2],[],e,s,gg)
_(aXC,tYC)
var eZC=_mz(z,'label',['bindtap',10,'class',1,'data-event-opts',2],[],e,s,gg)
_(aXC,eZC)
var b1C=_n('label')
_rz(z,b1C,'class',13,e,s,gg)
var o2C=_oz(z,14,e,s,gg)
_(b1C,o2C)
_(aXC,b1C)
_(lWC,aXC)
var x3C=_n('view')
_rz(z,x3C,'class',15,e,s,gg)
var o4C=_v()
_(x3C,o4C)
var f5C=function(h7C,c6C,o8C,gg){
var o0C=_mz(z,'view',['catchtap',20,'class',1,'data-event-opts',2,'data-event-params',3],[],h7C,c6C,gg)
var aBD=_n('view')
_rz(z,aBD,'class',24,h7C,c6C,gg)
var tCD=_mz(z,'broker-logo',['bind:__l',25,'brokerCode',1,'class',2,'height',3,'vueId',4,'width',5],[],h7C,c6C,gg)
_(aBD,tCD)
var eDD=_n('view')
_rz(z,eDD,'class',31,h7C,c6C,gg)
var bED=_n('view')
_rz(z,bED,'class',32,h7C,c6C,gg)
var oFD=_n('label')
_rz(z,oFD,'class',33,h7C,c6C,gg)
var xGD=_oz(z,34,h7C,c6C,gg)
_(oFD,xGD)
_(bED,oFD)
_(eDD,bED)
_(aBD,eDD)
_(o0C,aBD)
var lAD=_v()
_(o0C,lAD)
if(_oz(z,35,h7C,c6C,gg)){lAD.wxVkey=1
var oHD=_n('view')
_rz(z,oHD,'class',36,h7C,c6C,gg)
var fID=_n('view')
_rz(z,fID,'class',37,h7C,c6C,gg)
_(oHD,fID)
_(lAD,oHD)
}
lAD.wxXCkey=1
_(o8C,o0C)
return o8C
}
o4C.wxXCkey=4
_2z(z,18,f5C,e,s,gg,o4C,'item','index','index')
_(lWC,x3C)
_(oVC,lWC)
_(r,oVC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/quote/components/ToggleBroker.wxml'] = [$gwx6_XC_4, './pages/quote/components/ToggleBroker.wxml'];else __wxAppCode__['pages/quote/components/ToggleBroker.wxml'] = $gwx6_XC_4( './pages/quote/components/ToggleBroker.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/quote/components/ToggleBroker.wxss'] = setCssToHead([".",[1],"select-broker-sheet-wrapper{background:rgba(0,0,0,.6);bottom:0;display:flex;flex-direction:column;height:100vh;justify-content:flex-end;left:0;position:fixed;right:0;width:100%;z-index:20}\n.",[1],"select-broker-sheet-wrapper .",[1],"action-sheet{animation:pop-up .3s ease;background:#fff;border-radius:3.2vmin 3.2vmin 0 0;display:flex;flex-direction:column;padding-bottom:env(safe-area-inset-bottom);width:100%}\n.",[1],"select-broker-sheet-wrapper .",[1],"action-sheet .",[1],"sheet-header{align-items:center;box-sizing:border-box;display:flex;justify-content:center;padding:3.467vmin 0;position:relative}\n.",[1],"select-broker-sheet-wrapper .",[1],"action-sheet .",[1],"sheet-header .",[1],"title{color:#26282c;font-size:4.8vmin;font-weight:500}\n.",[1],"select-broker-sheet-wrapper .",[1],"action-sheet .",[1],"sheet-header .",[1],"icon-close-bg{background-image:url(https://st.gtimg.com/design/dbeb3f2dbe3d2613de9096933c332d11.png);background-size:100% auto;height:4.267vmin;position:absolute;right:4.267vmin;width:4.267vmin}\n.",[1],"select-broker-sheet-wrapper .",[1],"action-sheet .",[1],"sheet-header .",[1],"left-arrow{background-image:url(https://st.gtimg.com/design/380da8cf7a1e9e6c09ffe2c1a3088b6f.png);background-size:100% auto;height:4.267vmin;left:4.267vmin;position:absolute;width:4.267vmin}\n.",[1],"select-broker-sheet-wrapper .",[1],"action-sheet .",[1],"menu{display:flex;flex-direction:column}\n.",[1],"select-broker-sheet-wrapper .",[1],"action-sheet .",[1],"menu .",[1],"menu-item{align-items:center;box-sizing:border-box;display:flex;height:14.667vmin;justify-content:space-between;padding:2.4vmin 4vmin 2.667vmin;position:relative}\n.",[1],"select-broker-sheet-wrapper .",[1],"action-sheet .",[1],"menu .",[1],"menu-item::before{background:#e9ebf0;content:\x22\x22;height:.133vmin;left:4vmin;position:absolute;right:4vmin;top:0;transform:scaleY(.5)}\n.",[1],"select-broker-sheet-wrapper .",[1],"action-sheet .",[1],"menu .",[1],"menu-item:first-child::before{display:none}\n.",[1],"select-broker-sheet-wrapper .",[1],"action-sheet .",[1],"menu .",[1],"menu-item .",[1],"selected-icon{background-image:url(https://st.gtimg.com/design/1454798010eabdb9e506c0e00adb3c5e.png);background-size:100% auto;height:4.267vmin;width:4.267vmin}\n.",[1],"select-broker-sheet-wrapper .",[1],"action-sheet .",[1],"menu .",[1],"menu-item .",[1],"icon-tick{color:#3077ec;font-size:4.267vmin}\n.",[1],"select-broker-sheet-wrapper .",[1],"action-sheet .",[1],"menu .",[1],"menu-item .",[1],"login-btn{background:#e63535;border-radius:1.067vmin;color:#fff;font-size:3.2vmin;font-weight:500;height:7.467vmin;line-height:7.467vmin;text-align:center;width:13.867vmin}\n.",[1],"select-broker-sheet-wrapper .",[1],"action-sheet .",[1],"menu .",[1],"menu-item .",[1],"current-label{align-items:center;background:#f5f6fa;border-radius:.533vmin;color:#7a8499;display:flex;font-size:3.2vmin;height:6.4vmin;justify-content:center;line-height:0;margin-left:2.667vmin;width:17.067vmin}\n.",[1],"select-broker-sheet-wrapper .",[1],"action-sheet .",[1],"menu .",[1],"menu-item-left,.",[1],"select-broker-sheet-wrapper .",[1],"action-sheet .",[1],"menu .",[1],"menu-item-right{align-items:center;display:flex}\n.",[1],"select-broker-sheet-wrapper .",[1],"action-sheet .",[1],"menu .",[1],"menu-item-left.",[1],"disable,.",[1],"select-broker-sheet-wrapper .",[1],"action-sheet .",[1],"menu .",[1],"menu-item-right.",[1],"disable{color:#98a0b3;font-size:4.267vmin}\n.",[1],"select-broker-sheet-wrapper .",[1],"action-sheet .",[1],"menu .",[1],"menu-item-left{flex:1}\n.",[1],"select-broker-sheet-wrapper .",[1],"action-sheet .",[1],"menu .",[1],"broker-logo{height:9.6vmin;margin-right:2.933vmin;width:9.6vmin}\n.",[1],"select-broker-sheet-wrapper .",[1],"action-sheet .",[1],"menu .",[1],"text{color:#262e40;font-family:PingFangSC-Regular;font-size:4.267vmin;line-height:6vmin}\n.",[1],"select-broker-sheet-wrapper .",[1],"action-sheet .",[1],"menu .",[1],"menu-item-left-vertical{display:flex;flex-direction:column}\n@keyframes pop-up{0%{opacity:0;transform:translate3d(0,100%,0)}\n38%{opacity:1}\n100%{opacity:1;transform:translateZ(0)}\n}",],undefined,{path:"./pages/quote/components/ToggleBroker.wxss"});
}$gwx6_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_5 || [];
function gz$gwx6_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_div data-v-60578e63'])
Z([[6],[[7],[3,'magicNine']],[3,'popupShow']])
Z([3,'__e'])
Z(z[2])
Z([3,'magic-nine-mask-wrapper _div data-v-60578e63'])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'touchmove']],[[4],[[5],[[4],[[5],[[5],[1,'e0']],[[4],[[5],[1,'$event']]]]]]]]]],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e1']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z(z[2])
Z([3,'magic-nine-popup _div data-v-60578e63'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e2']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z(z[2])
Z([3,'magic-nine-close _img data-v-60578e63'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e3']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'https://st.gtimg.com/design/01a158c30bdf5b12e614d1d6d15de8e1.svg'])
Z([3,'magic-nine-image _img data-v-60578e63'])
Z([[2,'+'],[[7],[3,'imageUrl']],[1,'/magic-nine/intro.png']])
Z([3,'magic-nine-right _div data-v-60578e63'])
Z([3,'magic-nine-title-wrapper _div data-v-60578e63'])
Z([3,'magic-nine-title _div data-v-60578e63'])
Z([3,'神奇九转'])
Z([3,'magic-nine-tag _div data-v-60578e63'])
Z([3,'中短线'])
Z(z[19])
Z([3,'技术面'])
Z(z[19])
Z([3,'回测胜率80%'])
Z([3,'magic-nine-intro _div data-v-60578e63'])
Z([3,'发现个股拐点，把握投资机会'])
Z(z[2])
Z([3,'magic-nine-tip _div data-v-60578e63'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'goTeach']],[[4],[[5],[1,'magicNine']]]]]]]]]]])
Z([3,'_span data-v-60578e63'])
Z([3,'查看使用攻略'])
Z([3,'magic-nine-tip-arrow _img data-v-60578e63'])
Z([[2,'+'],[[7],[3,'imageUrl']],[1,'/next.png']])
Z(z[2])
Z([3,'magic-nine-button _img data-v-60578e63'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[1,'goOpenAccount']]]]]]]]])
Z([[2,'+'],[[7],[3,'imageUrl']],[1,'/magic-nine/open-account-landscape.png']])
Z([[2,'||'],[[6],[[7],[3,'magicNine']],[3,'noticeModalShow']],[[6],[[7],[3,'tradeLine']],[3,'noticeModalShow']]])
Z([3,'__l'])
Z(z[2])
Z([3,'data-v-60578e63'])
Z([[4],[[5],[[4],[[5],[[5],[1,'^onRight']],[[4],[[5],[[4],[[5],[1,'onNoticeConfirm']]]]]]]]])
Z([[7],[3,'landscape']])
Z([3,'我已知晓'])
Z([3,'使用须知'])
Z([3,'d48d0140-1'])
Z([[4],[[5],[1,'default']]])
Z([3,'notice-modal-content _div data-v-60578e63'])
Z([3,'此工具服务由合作券商提供。指标基于历史数据，过往表现并不代表未来趋势，接受本服务的投资者，请注意投资风险，据此操作，风险自担。'])
Z([[6],[[7],[3,'tradeLine']],[3,'teachModalShow']])
Z(z[39])
Z(z[2])
Z(z[2])
Z(z[41])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'^onLeft']],[[4],[[5],[[4],[[5],[[5],[1,'goTeach']],[[4],[[5],[1,'tradeLine']]]]]]]]]],[[4],[[5],[[5],[1,'^onRight']],[[4],[[5],[[4],[[5],[1,'e4']]]]]]]]])
Z(z[43])
Z([3,'更多使用说明'])
Z([3,'我知道了'])
Z([3,'操盘线图例说明'])
Z([3,'d48d0140-2'])
Z(z[47])
Z([3,'trade-line-modal-content _div data-v-60578e63'])
Z([3,'content _div data-v-60578e63'])
Z([3,'tag tag-warn _div data-v-60578e63'])
Z([3,'预警'])
Z([3,'text _div data-v-60578e63'])
Z([3,'蓝色信号：预警信号，注意短期震荡'])
Z(z[63])
Z([3,'tag tag-rise _div data-v-60578e63'])
Z([3,'关注'])
Z(z[66])
Z([3,'红色信号：关注信号，发现操作机会'])
Z(z[63])
Z([3,'tag tag-drop _div data-v-60578e63'])
Z([3,'观望'])
Z(z[66])
Z([3,'绿色信号：观望信号，警惕规避风险'])
Z(z[63])
Z([3,'image-wrapper _div data-v-60578e63'])
Z([3,'image _img data-v-60578e63'])
Z([[2,'+'],[[7],[3,'imageUrl']],[1,'/trade-line/icon-red2.png']])
Z(z[66])
Z([3,'关注期K线全红，'])
Z([3,'bold drop _b data-v-60578e63'])
Z([a,[[2,'+'],[[2,'+'],[1,'涨幅'],[1,'\x3c']],[1,'0']]])
Z([3,'时空心'])
Z(z[63])
Z(z[79])
Z(z[80])
Z([[2,'+'],[[7],[3,'imageUrl']],[1,'/trade-line/icon-green2.png']])
Z(z[66])
Z([3,'观望期K线全绿，'])
Z([3,'bold rise _b data-v-60578e63'])
Z([3,'涨幅\x3e0'])
Z(z[86])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_5=true;
var x=['./pages/quote/components/ToolBox.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_5_1()
var hKD=_n('view')
_rz(z,hKD,'class',0,e,s,gg)
var oLD=_v()
_(hKD,oLD)
if(_oz(z,1,e,s,gg)){oLD.wxVkey=1
var lOD=_mz(z,'view',['catchtap',2,'catchtouchmove',1,'class',2,'data-event-opts',3],[],e,s,gg)
var aPD=_mz(z,'view',['catchtap',6,'class',1,'data-event-opts',2],[],e,s,gg)
var tQD=_mz(z,'image',['catchtap',9,'class',1,'data-event-opts',2,'src',3],[],e,s,gg)
_(aPD,tQD)
var eRD=_mz(z,'image',['class',13,'src',1],[],e,s,gg)
_(aPD,eRD)
var bSD=_n('view')
_rz(z,bSD,'class',15,e,s,gg)
var oTD=_n('view')
_rz(z,oTD,'class',16,e,s,gg)
var xUD=_n('view')
_rz(z,xUD,'class',17,e,s,gg)
var oVD=_oz(z,18,e,s,gg)
_(xUD,oVD)
_(oTD,xUD)
var fWD=_n('view')
_rz(z,fWD,'class',19,e,s,gg)
var cXD=_oz(z,20,e,s,gg)
_(fWD,cXD)
_(oTD,fWD)
var hYD=_n('view')
_rz(z,hYD,'class',21,e,s,gg)
var oZD=_oz(z,22,e,s,gg)
_(hYD,oZD)
_(oTD,hYD)
var c1D=_n('view')
_rz(z,c1D,'class',23,e,s,gg)
var o2D=_oz(z,24,e,s,gg)
_(c1D,o2D)
_(oTD,c1D)
_(bSD,oTD)
var l3D=_n('view')
_rz(z,l3D,'class',25,e,s,gg)
var a4D=_oz(z,26,e,s,gg)
_(l3D,a4D)
_(bSD,l3D)
var t5D=_mz(z,'view',['bindtap',27,'class',1,'data-event-opts',2],[],e,s,gg)
var e6D=_n('label')
_rz(z,e6D,'class',30,e,s,gg)
var b7D=_oz(z,31,e,s,gg)
_(e6D,b7D)
_(t5D,e6D)
var o8D=_mz(z,'image',['class',32,'src',1],[],e,s,gg)
_(t5D,o8D)
_(bSD,t5D)
var x9D=_mz(z,'image',['bindtap',34,'class',1,'data-event-opts',2,'src',3],[],e,s,gg)
_(bSD,x9D)
_(aPD,bSD)
_(lOD,aPD)
_(oLD,lOD)
}
var cMD=_v()
_(hKD,cMD)
if(_oz(z,38,e,s,gg)){cMD.wxVkey=1
var o0D=_mz(z,'modal',['bind:__l',39,'bind:onRight',1,'class',2,'data-event-opts',3,'landscape',4,'rightButton',5,'title',6,'vueId',7,'vueSlots',8],[],e,s,gg)
var fAE=_n('view')
_rz(z,fAE,'class',48,e,s,gg)
var cBE=_oz(z,49,e,s,gg)
_(fAE,cBE)
_(o0D,fAE)
_(cMD,o0D)
}
var oND=_v()
_(hKD,oND)
if(_oz(z,50,e,s,gg)){oND.wxVkey=1
var hCE=_mz(z,'modal',['bind:__l',51,'bind:onLeft',1,'bind:onRight',2,'class',3,'data-event-opts',4,'landscape',5,'leftButton',6,'rightButton',7,'title',8,'vueId',9,'vueSlots',10],[],e,s,gg)
var oDE=_n('view')
_rz(z,oDE,'class',62,e,s,gg)
var cEE=_n('view')
_rz(z,cEE,'class',63,e,s,gg)
var oFE=_n('view')
_rz(z,oFE,'class',64,e,s,gg)
var lGE=_oz(z,65,e,s,gg)
_(oFE,lGE)
_(cEE,oFE)
var aHE=_n('view')
_rz(z,aHE,'class',66,e,s,gg)
var tIE=_oz(z,67,e,s,gg)
_(aHE,tIE)
_(cEE,aHE)
_(oDE,cEE)
var eJE=_n('view')
_rz(z,eJE,'class',68,e,s,gg)
var bKE=_n('view')
_rz(z,bKE,'class',69,e,s,gg)
var oLE=_oz(z,70,e,s,gg)
_(bKE,oLE)
_(eJE,bKE)
var xME=_n('view')
_rz(z,xME,'class',71,e,s,gg)
var oNE=_oz(z,72,e,s,gg)
_(xME,oNE)
_(eJE,xME)
_(oDE,eJE)
var fOE=_n('view')
_rz(z,fOE,'class',73,e,s,gg)
var cPE=_n('view')
_rz(z,cPE,'class',74,e,s,gg)
var hQE=_oz(z,75,e,s,gg)
_(cPE,hQE)
_(fOE,cPE)
var oRE=_n('view')
_rz(z,oRE,'class',76,e,s,gg)
var cSE=_oz(z,77,e,s,gg)
_(oRE,cSE)
_(fOE,oRE)
_(oDE,fOE)
var oTE=_n('view')
_rz(z,oTE,'class',78,e,s,gg)
var lUE=_n('view')
_rz(z,lUE,'class',79,e,s,gg)
var aVE=_mz(z,'image',['class',80,'src',1],[],e,s,gg)
_(lUE,aVE)
_(oTE,lUE)
var tWE=_n('view')
_rz(z,tWE,'class',82,e,s,gg)
var eXE=_oz(z,83,e,s,gg)
_(tWE,eXE)
var bYE=_n('view')
_rz(z,bYE,'class',84,e,s,gg)
var oZE=_oz(z,85,e,s,gg)
_(bYE,oZE)
_(tWE,bYE)
var x1E=_oz(z,86,e,s,gg)
_(tWE,x1E)
_(oTE,tWE)
_(oDE,oTE)
var o2E=_n('view')
_rz(z,o2E,'class',87,e,s,gg)
var f3E=_n('view')
_rz(z,f3E,'class',88,e,s,gg)
var c4E=_mz(z,'image',['class',89,'src',1],[],e,s,gg)
_(f3E,c4E)
_(o2E,f3E)
var h5E=_n('view')
_rz(z,h5E,'class',91,e,s,gg)
var o6E=_oz(z,92,e,s,gg)
_(h5E,o6E)
var c7E=_n('view')
_rz(z,c7E,'class',93,e,s,gg)
var o8E=_oz(z,94,e,s,gg)
_(c7E,o8E)
_(h5E,c7E)
var l9E=_oz(z,95,e,s,gg)
_(h5E,l9E)
_(o2E,h5E)
_(oDE,o2E)
_(hCE,oDE)
_(oND,hCE)
}
oLD.wxXCkey=1
cMD.wxXCkey=1
cMD.wxXCkey=3
oND.wxXCkey=1
oND.wxXCkey=3
_(r,hKD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/quote/components/ToolBox.wxml'] = [$gwx6_XC_5, './pages/quote/components/ToolBox.wxml'];else __wxAppCode__['pages/quote/components/ToolBox.wxml'] = $gwx6_XC_5( './pages/quote/components/ToolBox.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/quote/components/ToolBox.wxss'] = setCssToHead([".",[1],"magic-nine-mask-wrapper.",[1],"data-v-60578e63{background-color:var(--mask-2);bottom:0;left:0;position:fixed;right:0;top:0;z-index:2000}\n.",[1],"magic-nine-mask-wrapper .",[1],"magic-nine-popup.",[1],"data-v-60578e63{align-items:center;background-color:var(--fill-2);border-top-left-radius:2.133vmin;border-top-right-radius:2.133vmin;bottom:0;display:flex;justify-content:center;left:0;padding:4vmin 4vmin calc(4vmin + env(safe-area-inset-bottom));position:absolute;right:0}\n.",[1],"magic-nine-mask-wrapper .",[1],"magic-nine-popup .",[1],"magic-nine-close.",[1],"data-v-60578e63{height:3.2vmin;position:absolute;right:4vmin;top:4vmin;width:3.2vmin}\n.",[1],"magic-nine-mask-wrapper .",[1],"magic-nine-popup .",[1],"magic-nine-image.",[1],"data-v-60578e63{height:41.333vmin;width:69.067vmin}\n.",[1],"magic-nine-mask-wrapper .",[1],"magic-nine-popup .",[1],"magic-nine-right.",[1],"data-v-60578e63{margin-left:8vmin}\n.",[1],"magic-nine-mask-wrapper .",[1],"magic-nine-popup .",[1],"magic-nine-right .",[1],"magic-nine-title-wrapper.",[1],"data-v-60578e63{align-items:center;display:flex}\n.",[1],"magic-nine-mask-wrapper .",[1],"magic-nine-popup .",[1],"magic-nine-right .",[1],"magic-nine-title-wrapper .",[1],"magic-nine-title.",[1],"data-v-60578e63{color:var(--color-heavygray);font-size:4.8vmin;font-weight:500;line-height:6.667vmin;margin-right:2.4vmin}\n.",[1],"magic-nine-mask-wrapper .",[1],"magic-nine-popup .",[1],"magic-nine-right .",[1],"magic-nine-title-wrapper .",[1],"magic-nine-tag.",[1],"data-v-60578e63{align-items:center;border:.133vmin solid var(--color-primary-1);border-radius:.533vmin;color:var(--color-primary-1);display:flex;font-size:2.667vmin;height:3.733vmin;justify-content:center;margin:0 1.067vmin;padding:.533vmin 1.067vmin}\n.",[1],"magic-nine-mask-wrapper .",[1],"magic-nine-popup .",[1],"magic-nine-right .",[1],"magic-nine-intro.",[1],"data-v-60578e63{color:var(--color-midgray-2);font-size:4vmin;line-height:5.6vmin;margin-top:1.067vmin}\n.",[1],"magic-nine-mask-wrapper .",[1],"magic-nine-popup .",[1],"magic-nine-right .",[1],"magic-nine-tip.",[1],"data-v-60578e63{color:var(--color-primary-1);font-size:4vmin;font-weight:400;line-height:5.6vmin;margin-top:2vmin}\n.",[1],"magic-nine-mask-wrapper .",[1],"magic-nine-popup .",[1],"magic-nine-right .",[1],"magic-nine-tip-arrow.",[1],"data-v-60578e63{height:2.667vmin;margin-left:1.6vmin;width:1.2vmin}\n.",[1],"magic-nine-mask-wrapper .",[1],"magic-nine-popup .",[1],"magic-nine-right .",[1],"magic-nine-button.",[1],"data-v-60578e63{height:13.333vmin;margin-top:4.267vmin;width:64vmin}\n.",[1],"notice-modal-content.",[1],"data-v-60578e63{color:var(--color-midgray-1);font-size:3.733vmin;line-height:5.6vmin;padding:0 6.4vmin 4.267vmin}\n.",[1],"trade-line-modal-content.",[1],"data-v-60578e63{padding:0 4.8vmin}\n.",[1],"trade-line-modal-content .",[1],"content.",[1],"data-v-60578e63{align-items:center;display:flex;margin-bottom:2.133vmin;white-space:nowrap}\n.",[1],"trade-line-modal-content .",[1],"content .",[1],"tag.",[1],"data-v-60578e63{align-items:center;border:.133vmin solid transparent;border-radius:.533vmin;display:flex;flex-shrink:0;font-size:2.667vmin;height:4.267vmin;justify-content:center;width:7.467vmin}\n.",[1],"trade-line-modal-content .",[1],"content .",[1],"tag-warn.",[1],"data-v-60578e63{border-color:var(--color-primary-1);color:var(--color-primary-1)}\n.",[1],"trade-line-modal-content .",[1],"content .",[1],"tag-rise.",[1],"data-v-60578e63{border-color:var(--color-rise);color:var(--color-rise)}\n.",[1],"trade-line-modal-content .",[1],"content .",[1],"tag-drop.",[1],"data-v-60578e63{border-color:var(--color-drop);color:var(--color-drop)}\n.",[1],"trade-line-modal-content .",[1],"content .",[1],"image-wrapper.",[1],"data-v-60578e63{align-items:center;display:flex;justify-content:center;width:7.467vmin}\n.",[1],"trade-line-modal-content .",[1],"content .",[1],"image-wrapper .",[1],"image.",[1],"data-v-60578e63{height:4.4vmin;width:3.733vmin}\n.",[1],"trade-line-modal-content .",[1],"content .",[1],"text.",[1],"data-v-60578e63{color:var(--color-midgray-1);font-size:3.733vmin;font-weight:400;line-height:5.6vmin;margin-left:2.133vmin}\n.",[1],"trade-line-modal-content .",[1],"content .",[1],"text .",[1],"bold.",[1],"data-v-60578e63{display:inline;font-weight:500}\n.",[1],"trade-line-modal-content .",[1],"content .",[1],"text .",[1],"rise.",[1],"data-v-60578e63{color:var(--color-rise)}\n.",[1],"trade-line-modal-content .",[1],"content .",[1],"text .",[1],"drop.",[1],"data-v-60578e63{color:var(--color-drop)}\n",],undefined,{path:"./pages/quote/components/ToolBox.wxss"});
}$gwx6_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_6 || [];
function gz$gwx6_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
Z([3,'guide-wrap _div'])
Z([3,'guide-box _div'])
Z([3,'title _div'])
Z([3,'开启接收通知'])
Z([3,'__e'])
Z([3,'close _span'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'close']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'desc _div'])
Z([3,'选择订阅消息，打开接收通知开关。'])
Z([3,'img _div'])
Z(z[5])
Z([3,'guide-button _div'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'goSetting']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'去开启'])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_6=true;
var x=['./pages/quote/components/mainSwitchGuide.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_6_1()
var tAF=_v()
_(r,tAF)
if(_oz(z,0,e,s,gg)){tAF.wxVkey=1
var eBF=_n('view')
_rz(z,eBF,'class',1,e,s,gg)
var bCF=_n('view')
_rz(z,bCF,'class',2,e,s,gg)
var oDF=_n('view')
_rz(z,oDF,'class',3,e,s,gg)
var xEF=_oz(z,4,e,s,gg)
_(oDF,xEF)
var oFF=_mz(z,'label',['bindtap',5,'class',1,'data-event-opts',2],[],e,s,gg)
_(oDF,oFF)
_(bCF,oDF)
var fGF=_n('view')
_rz(z,fGF,'class',8,e,s,gg)
var cHF=_oz(z,9,e,s,gg)
_(fGF,cHF)
_(bCF,fGF)
var hIF=_n('view')
_rz(z,hIF,'class',10,e,s,gg)
_(bCF,hIF)
var oJF=_mz(z,'view',['bindtap',11,'class',1,'data-event-opts',2],[],e,s,gg)
var cKF=_oz(z,14,e,s,gg)
_(oJF,cKF)
_(bCF,oJF)
_(eBF,bCF)
_(tAF,eBF)
}
tAF.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/quote/components/mainSwitchGuide.wxml'] = [$gwx6_XC_6, './pages/quote/components/mainSwitchGuide.wxml'];else __wxAppCode__['pages/quote/components/mainSwitchGuide.wxml'] = $gwx6_XC_6( './pages/quote/components/mainSwitchGuide.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/quote/components/mainSwitchGuide.wxss'] = setCssToHead([".",[1],"guide-wrap{background-color:rgba(0,0,0,.4);height:100%;left:0;position:fixed;top:0;width:100%;z-index:101}\n.",[1],"guide-wrap .",[1],"guide-box{background-color:#fff;border-radius:2.133vmin 2.133vmin 0 0;bottom:0;left:0;padding-bottom:env(safe-area-inset-bottom);padding-top:4.267vmin;position:absolute;width:100%}\n.",[1],"guide-wrap .",[1],"title{color:#262e40;font-size:4.8vmin;font-weight:500;line-height:6.667vmin;position:relative;text-align:center}\n.",[1],"guide-wrap .",[1],"title .",[1],"close{background-image:url(https://st.gtimg.com/design/e970750b602bc77a629d604a62d75b2a.png);background-position:50%;background-repeat:no-repeat;background-size:2.667vmin 2.667vmin;height:100%;position:absolute;right:0;top:0;width:10.667vmin}\n.",[1],"guide-wrap .",[1],"desc{color:#262e40;font-size:4.267vmin;font-weight:400;line-height:8.533vmin;margin-top:4.267vmin;text-align:center}\n.",[1],"guide-wrap .",[1],"img{background-image:url(https://st.gtimg.com/design/6c41bcbc62ddb2b0d759f9ef5f8957c1.gif);background-size:contain;height:43.067vmin;margin:4.267vmin auto 0;width:93.6vmin}\n.",[1],"guide-wrap .",[1],"guide-button{background-color:#e63535;border-radius:1.067vmin;border-top:.133vmin solid #edeff3;color:#fff;font-size:4.267vmin;font-weight:600;height:11.733vmin;line-height:11.733vmin;margin:4.267vmin auto 3.2vmin;text-align:center;width:93.6vmin}\n",],undefined,{path:"./pages/quote/components/mainSwitchGuide.wxss"});
}$gwx6_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_7 || [];
function gz$gwx6_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[4],[[5],[[5],[[5],[[5],[1,'_div']],[1,'data-v-6903a471']],[1,'ciecle-check']],[[2,'&&'],[[7],[3,'checked']],[1,'check']]]])
Z([3,'icon _img data-v-6903a471'])
Z([[2,'!'],[[7],[3,'checked']]])
Z([3,'https://st.gtimg.com/design/e75c70bf7e14b9366fa268d858724904.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_7=true;
var x=['./pages/quote/components/mini-hq-chart/chart/CircleCheck.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_7_1()
var lMF=_n('view')
_rz(z,lMF,'class',0,e,s,gg)
var aNF=_mz(z,'image',['class',1,'hidden',1,'src',2],[],e,s,gg)
_(lMF,aNF)
_(r,lMF)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/quote/components/mini-hq-chart/chart/CircleCheck.wxml'] = [$gwx6_XC_7, './pages/quote/components/mini-hq-chart/chart/CircleCheck.wxml'];else __wxAppCode__['pages/quote/components/mini-hq-chart/chart/CircleCheck.wxml'] = $gwx6_XC_7( './pages/quote/components/mini-hq-chart/chart/CircleCheck.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/quote/components/mini-hq-chart/chart/CircleCheck.wxss'] = setCssToHead([".",[1],"ciecle-check.",[1],"data-v-6903a471{align-items:center;border:.267vmin solid #dcdfe6;border-radius:50%;box-sizing:border-box;display:flex;height:4.8vmin;justify-content:center;margin-right:1.6vmin;width:4.8vmin}\n.",[1],"ciecle-check.",[1],"check.",[1],"data-v-6903a471{background:#e63535;border:none}\n.",[1],"ciecle-check .",[1],"icon.",[1],"data-v-6903a471{height:2.667vmin;width:2.667vmin}\n",],undefined,{path:"./pages/quote/components/mini-hq-chart/chart/CircleCheck.wxss"});
}$gwx6_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_8 || [];
function gz$gwx6_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[4],[[5],[[5],[[5],[[5],[[5],[1,'composition-wrapper']],[1,'_div']],[1,'data-v-595f0daa']],[[2,'?:'],[[7],[3,'landscape']],[1,'landscape-wrapper'],[1,'']]],[[2,'?:'],[[2,'==='],[[7],[3,'skin']],[1,'dark']],[1,'skin-dark'],[1,'']]]])
Z([[7],[3,'wraperStyle']])
Z([[2,'!'],[[7],[3,'landscape']]])
Z([3,'__l'])
Z([3,'__e'])
Z([3,'news-bar data-v-595f0daa'])
Z([[2,'!'],[[2,'!'],[[7],[3,'showDataBar']]]])
Z([[4],[[5],[[4],[[5],[[5],[1,'^changeShowNewsBar']],[[4],[[5],[[4],[[5],[1,'changeShowNewsBar']]]]]]]]])
Z([[7],[3,'symbol']])
Z([3,'456cfe59-1'])
Z([[4],[[5],[[5],[[5],[[5],[1,'_div']],[1,'data-v-595f0daa']],[1,'data-bar']],[[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'showNewsBar']]],[[2,'!'],[[7],[3,'landscape']]]],[1,'noflowTop']]]])
Z([[2,'!'],[[7],[3,'showDataBar']]])
Z([[2,'+'],[[2,'+'],[1,'width:'],[[2,'+'],[[7],[3,'dataBarWidth']],[1,'px']]],[1,';']])
Z(z[3])
Z([3,'data-v-595f0daa'])
Z([[2,'!'],[[7],[3,'minsBarData']]])
Z([[7],[3,'landscape']])
Z([[7],[3,'market']])
Z([[7],[3,'scode']])
Z([[7],[3,'stockType']])
Z([3,'456cfe59-2'])
Z(z[3])
Z(z[14])
Z([[2,'!'],[[7],[3,'klineBarData']]])
Z(z[16])
Z(z[17])
Z(z[18])
Z(z[19])
Z([3,'456cfe59-3'])
Z([[4],[[5],[[5],[[5],[[5],[1,'_div']],[1,'data-v-595f0daa']],[1,'chart-area']],[[2,'&&'],[[2,'&&'],[[7],[3,'showNewsBar']],[[2,'!'],[[7],[3,'landscape']]]],[1,'hasNewsBar']]]])
Z([[2,'+'],[[2,'+'],[1,'height:'],[[2,'+'],[[7],[3,'chartHeight']],[1,'px']]],[1,';']])
Z([3,'canvas-area _div data-v-595f0daa'])
Z([[2,'+'],[[2,'+'],[1,'width:'],[[2,'+'],[[7],[3,'chartWidth']],[1,'px']]],[1,';']])
Z([3,'redBag'])
Z(z[3])
Z([3,'scoped-ref'])
Z([[7],[3,'minsOptions']])
Z([[6],[[7],[3,'tabVisited']],[3,'mins']])
Z(z[19])
Z(z[3])
Z(z[4])
Z(z[4])
Z(z[4])
Z(z[4])
Z(z[4])
Z([3,'data-v-595f0daa vue-ref'])
Z([[7],[3,'currency']])
Z([[7],[3,'setting']])
Z([[2,'!'],[[2,'==='],[[7],[3,'tabKey']],[1,'mins']]])
Z([[4],[[5],[[5],[[5],[[5],[[5],[[4],[[5],[[5],[1,'^handleExtra']],[[4],[[5],[[4],[[5],[1,'handleExtra']]]]]]]],[[4],[[5],[[5],[1,'^onTouchMove']],[[4],[[5],[[4],[[5],[1,'onTouchMove']]]]]]]],[[4],[[5],[[5],[1,'^onTouchCancel']],[[4],[[5],[[4],[[5],[1,'onTouchCancel']]]]]]]],[[4],[[5],[[5],[1,'^onDoubleTap']],[[4],[[5],[[4],[[5],[1,'openLandscape']]]]]]]],[[4],[[5],[[5],[1,'^updateSetting']],[[4],[[5],[[4],[[5],[1,'updateSetting']]]]]]]]])
Z([3,'mins'])
Z([[7],[3,'chartHeight']])
Z([[2,'?:'],[[7],[3,'landscape']],[1,false],[[2,'!'],[[2,'&&'],[[6],[[7],[3,'setting']],[3,'minsSetting']],[[6],[[6],[[7],[3,'setting']],[3,'minsSetting']],[3,'showIndicator']]]]])
Z([[7],[3,'isAuctionTime']])
Z([[7],[3,'isTrading']])
Z([[7],[3,'isWaitingForTrading']])
Z(z[16])
Z(z[17])
Z(z[18])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'setting']],[3,'minsSetting']],[[6],[[6],[[7],[3,'setting']],[3,'minsSetting']],[3,'showAuction']]],[[7],[3,'hasAuctionMarket']]])
Z([[7],[3,'skin']])
Z([3,'456cfe59-4'])
Z([[7],[3,'chartWidth']])
Z([[6],[[7],[3,'tabVisited']],[3,'fiveMins']])
Z(z[19])
Z(z[3])
Z(z[4])
Z(z[4])
Z(z[4])
Z(z[4])
Z(z[4])
Z(z[45])
Z(z[46])
Z(z[47])
Z([[2,'!'],[[2,'==='],[[7],[3,'tabKey']],[1,'fiveMins']]])
Z(z[49])
Z([3,'fiveMins'])
Z(z[51])
Z(z[52])
Z(z[16])
Z(z[17])
Z(z[18])
Z(z[60])
Z([3,'456cfe59-5'])
Z(z[62])
Z([[6],[[7],[3,'tabVisited']],[3,'kline']])
Z([[7],[3,'added']])
Z(z[19])
Z(z[3])
Z(z[4])
Z(z[4])
Z(z[4])
Z(z[4])
Z(z[4])
Z(z[4])
Z(z[45])
Z(z[46])
Z(z[47])
Z([[2,'!'],[[6],[[7],[3,'$root']],[3,'g0']]])
Z([[4],[[5],[[5],[[5],[[5],[[5],[[5],[[4],[[5],[[5],[1,'^handleExtra']],[[4],[[5],[[4],[[5],[1,'handleExtra']]]]]]]],[[4],[[5],[[5],[1,'^onTouchMove']],[[4],[[5],[[4],[[5],[1,'onTouchMove']]]]]]]],[[4],[[5],[[5],[1,'^onTouchCancel']],[[4],[[5],[[4],[[5],[1,'onTouchCancel']]]]]]]],[[4],[[5],[[5],[1,'^onDoubleTap']],[[4],[[5],[[4],[[5],[1,'openLandscape']]]]]]]],[[4],[[5],[[5],[1,'^updateSetting']],[[4],[[5],[[4],[[5],[1,'updateSetting']]]]]]]],[[4],[[5],[[5],[1,'^onPinch']],[[4],[[5],[[4],[[5],[1,'onPinch']]]]]]]]])
Z([3,'kline'])
Z([[6],[[7],[3,'setting']],[3,'miFq']])
Z(z[51])
Z([[7],[3,'isAccountOpen']])
Z([[7],[3,'kType']])
Z(z[16])
Z(z[17])
Z([[6],[[7],[3,'setting']],[3,'miGap']])
Z([[6],[[7],[3,'setting']],[3,'miIndicatorCount']])
Z([[6],[[7],[3,'setting']],[3,'miIsShowChip']])
Z([[6],[[7],[3,'setting']],[3,'miMaTypes']])
Z([[6],[[7],[3,'setting']],[3,'miMagicNine']])
Z([[6],[[7],[3,'setting']],[3,'miMainIndicator']])
Z([[6],[[7],[3,'setting']],[3,'miSupportPressureLine']])
Z([[6],[[7],[3,'setting']],[3,'miTradeline']])
Z([[6],[[7],[3,'setting']],[3,'miTrendline']])
Z([[6],[[7],[3,'setting']],[3,'miYkstyle']])
Z(z[18])
Z(z[60])
Z([3,'456cfe59-6'])
Z(z[62])
Z([[7],[3,'showSideArea']])
Z([3,'side-area _div data-v-595f0daa'])
Z(z[48])
Z([3,'sideArea'])
Z(z[3])
Z(z[51])
Z(z[14])
Z(z[16])
Z(z[17])
Z([[7],[3,'quote']])
Z(z[18])
Z([[2,'+'],[[2,'+'],[1,'opacity:'],[[2,'?:'],[[7],[3,'pageReady']],[1,1],[1,0]]],[1,';']])
Z([3,'456cfe59-7'])
Z([[4],[[5],[[5],[[5],[[5],[[5],[1,'_div']],[1,'data-v-595f0daa']],[1,'vue-ref']],[1,'bar-area']],[[2,'?:'],[[7],[3,'landscape']],[1,''],[1,'portrait']]]])
Z([3,'tabbar'])
Z(z[135])
Z(z[132])
Z([3,'tab-bar _div data-v-595f0daa'])
Z([3,'items-wrapper _div data-v-595f0daa'])
Z([[2,'&&'],[[7],[3,'isMoreKline']],[1,'padding-right: 0']])
Z([3,'__i0__'])
Z([3,'tab'])
Z([[7],[3,'tabs']])
Z([3,'key'])
Z(z[4])
Z([[4],[[5],[[5],[[5],[[5],[1,'tab-item']],[1,'_div']],[1,'data-v-595f0daa']],[[2,'?:'],[[2,'==='],[[7],[3,'tabKey']],[[6],[[7],[3,'tab']],[3,'key']]],[1,'selected'],[1,'']]]])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e0']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([[8],'tab',[[7],[3,'tab']]])
Z([3,'tab-item-inner _div data-v-595f0daa'])
Z([a,[[2,'+'],[[2,'+'],[1,''],[[6],[[7],[3,'tab']],[3,'value']]],[1,'']]])
Z([[7],[3,'showMoreTabs']])
Z(z[4])
Z([[4],[[5],[[5],[[5],[[5],[[5],[1,'tab-item']],[1,'_div']],[1,'data-v-595f0daa']],[1,'vue-ref']],[[2,'?:'],[[7],[3,'moreTabSelected']],[1,'selected'],[1,'']]]])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e1']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'moreTabItem'])
Z(z[155])
Z(z[149])
Z([a,[[2,'+'],[[2,'+'],[1,''],[[2,'?:'],[[7],[3,'moreTabSelected']],[[7],[3,'moreTabName']],[1,'更多']]],[1,'']]])
Z([3,'triangle _div data-v-595f0daa'])
Z(z[2])
Z(z[4])
Z([3,'tab-item setting-width _div data-v-595f0daa'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'goSetting']],[[4],[[5],[1,true]]]]]]]]]]])
Z(z[149])
Z([3,'setting-icon _img data-v-595f0daa'])
Z([3,'https://st.gtimg.com/design/bc5c2fc88cc336de5867a2b098d36cb2.png'])
Z([[7],[3,'isMoreKline']])
Z(z[139])
Z([1,'padding-left: 0'])
Z([3,'__i1__'])
Z(z[142])
Z([[7],[3,'yearNames']])
Z(z[144])
Z(z[4])
Z(z[146])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e2']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z(z[148])
Z(z[149])
Z([a,z[150][1]])
Z([[7],[3,'initSelector']])
Z(z[3])
Z(z[14])
Z([1,true])
Z([3,'456cfe59-8'])
Z([[4],[[5],[1,'default']]])
Z(z[180])
Z(z[3])
Z(z[45])
Z([3,'selector'])
Z([[7],[3,'tabKey']])
Z([[7],[3,'moreTabs']])
Z(z[16])
Z(z[60])
Z([3,'more'])
Z([[2,'+'],[[2,'+'],[1,'456cfe59-9'],[1,',']],[1,'456cfe59-8']])
Z([[7],[3,'showSettingPopup']])
Z(z[3])
Z(z[4])
Z(z[4])
Z(z[4])
Z(z[14])
Z([[4],[[5],[[5],[[5],[[4],[[5],[[5],[1,'^closeSetting']],[[4],[[5],[[4],[[5],[1,'closeSetting']]]]]]]],[[4],[[5],[[5],[1,'^updateSetting']],[[4],[[5],[[4],[[5],[1,'updateSetting']]]]]]]],[[4],[[5],[[5],[1,'^switchChart']],[[4],[[5],[[4],[[5],[1,'switchChart']]]]]]]]])
Z([[7],[3,'hasAuctionMarket']])
Z(z[103])
Z([[7],[3,'isSupportChip']])
Z(z[17])
Z(z[47])
Z([[7],[3,'showTradeDetail']])
Z(z[19])
Z(z[190])
Z([3,'456cfe59-10'])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_8=true;
var x=['./pages/quote/components/mini-hq-chart/chart/Composition.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_8_1()
var ePF=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var bQF=_v()
_(ePF,bQF)
if(_oz(z,2,e,s,gg)){bQF.wxVkey=1
var xSF=_mz(z,'news-bar',['bind:__l',3,'bind:changeShowNewsBar',1,'class',2,'data-custom-hidden',3,'data-event-opts',4,'symbol',5,'vueId',6],[],e,s,gg)
_(bQF,xSF)
}
var oTF=_mz(z,'view',['class',10,'hidden',1,'style',2],[],e,s,gg)
var fUF=_mz(z,'mins-bar',['bind:__l',13,'class',1,'data-custom-hidden',2,'landscape',3,'market',4,'scode',5,'stockType',6,'vueId',7],[],e,s,gg)
_(oTF,fUF)
var cVF=_mz(z,'kline-bar',['bind:__l',21,'class',1,'data-custom-hidden',2,'landscape',3,'market',4,'scode',5,'stockType',6,'vueId',7],[],e,s,gg)
_(oTF,cVF)
_(ePF,oTF)
var hWF=_mz(z,'view',['class',29,'style',1],[],e,s,gg)
var cYF=_mz(z,'view',['class',31,'style',1],[],e,s,gg)
var t3F=_n('slot')
_rz(z,t3F,'name',33,e,s,gg)
_(cYF,t3F)
var e4F=_mz(z,'scoped-slots-redBag',['bind:__l',34,'class',1,'minsOptions',2],[],e,s,gg)
_(cYF,e4F)
var oZF=_v()
_(cYF,oZF)
if(_oz(z,37,e,s,gg)){oZF.wxVkey=1
var b5F=_mz(z,'mins',['assertStockType',38,'bind:__l',1,'bind:handleExtra',2,'bind:onDoubleTap',3,'bind:onTouchCancel',4,'bind:onTouchMove',5,'bind:updateSetting',6,'class',7,'currency',8,'customSetting',9,'data-custom-hidden',10,'data-event-opts',11,'data-ref',12,'height',13,'hideIndicator',14,'isAuctionTime',15,'isTrading',16,'isWaitingForTrading',17,'landscape',18,'market',19,'scode',20,'showAuction',21,'skin',22,'vueId',23,'width',24],[],e,s,gg)
_(oZF,b5F)
}
var l1F=_v()
_(cYF,l1F)
if(_oz(z,63,e,s,gg)){l1F.wxVkey=1
var o6F=_mz(z,'five-mins',['assertStockType',64,'bind:__l',1,'bind:handleExtra',2,'bind:onDoubleTap',3,'bind:onTouchCancel',4,'bind:onTouchMove',5,'bind:updateSetting',6,'class',7,'currency',8,'customSetting',9,'data-custom-hidden',10,'data-event-opts',11,'data-ref',12,'height',13,'hideIndicator',14,'landscape',15,'market',16,'scode',17,'skin',18,'vueId',19,'width',20],[],e,s,gg)
_(l1F,o6F)
}
var a2F=_v()
_(cYF,a2F)
if(_oz(z,85,e,s,gg)){a2F.wxVkey=1
var x7F=_mz(z,'kline',['added',86,'assertStockType',1,'bind:__l',2,'bind:handleExtra',3,'bind:onDoubleTap',4,'bind:onPinch',5,'bind:onTouchCancel',6,'bind:onTouchMove',7,'bind:updateSetting',8,'class',9,'currency',10,'customSetting',11,'data-custom-hidden',12,'data-event-opts',13,'data-ref',14,'fqType',15,'height',16,'isAccountOpen',17,'kType',18,'landscape',19,'market',20,'miGap',21,'miIndicatorCount',22,'miIsShowChip',23,'miMaTypes',24,'miMagicNine',25,'miMainIndicator',26,'miSupportPressureLine',27,'miTradeline',28,'miTrendline',29,'miYkstyle',30,'scode',31,'skin',32,'vueId',33,'width',34],[],e,s,gg)
_(a2F,x7F)
}
oZF.wxXCkey=1
oZF.wxXCkey=3
l1F.wxXCkey=1
l1F.wxXCkey=3
a2F.wxXCkey=1
a2F.wxXCkey=3
_(hWF,cYF)
var oXF=_v()
_(hWF,oXF)
if(_oz(z,121,e,s,gg)){oXF.wxVkey=1
var o8F=_mz(z,'view',['class',122,'hidden',1,'id',2],[],e,s,gg)
var f9F=_mz(z,'trade-detail',['bind:__l',125,'chartHeight',1,'class',2,'landscape',3,'market',4,'quote',5,'scode',6,'style',7,'vueId',8],[],e,s,gg)
_(o8F,f9F)
_(oXF,o8F)
}
oXF.wxXCkey=1
oXF.wxXCkey=3
_(ePF,hWF)
var c0F=_mz(z,'view',['class',134,'data-ref',1,'id',2,'style',3],[],e,s,gg)
var hAG=_n('view')
_rz(z,hAG,'class',138,e,s,gg)
var oDG=_mz(z,'view',['class',139,'style',1],[],e,s,gg)
var tGG=_v()
_(oDG,tGG)
var eHG=function(oJG,bIG,xKG,gg){
var fMG=_mz(z,'view',['catchtap',145,'class',1,'data-event-opts',2,'data-event-params',3],[],oJG,bIG,gg)
var cNG=_n('view')
_rz(z,cNG,'class',149,oJG,bIG,gg)
var hOG=_oz(z,150,oJG,bIG,gg)
_(cNG,hOG)
_(fMG,cNG)
_(xKG,fMG)
return xKG
}
tGG.wxXCkey=2
_2z(z,143,eHG,e,s,gg,tGG,'tab','__i0__','key')
var lEG=_v()
_(oDG,lEG)
if(_oz(z,151,e,s,gg)){lEG.wxVkey=1
var oPG=_mz(z,'view',['catchtap',152,'class',1,'data-event-opts',2,'data-ref',3,'id',4],[],e,s,gg)
var cQG=_n('view')
_rz(z,cQG,'class',157,e,s,gg)
var oRG=_oz(z,158,e,s,gg)
_(cQG,oRG)
var lSG=_n('view')
_rz(z,lSG,'class',159,e,s,gg)
_(cQG,lSG)
_(oPG,cQG)
_(lEG,oPG)
}
var aFG=_v()
_(oDG,aFG)
if(_oz(z,160,e,s,gg)){aFG.wxVkey=1
var aTG=_mz(z,'view',['bindtap',161,'class',1,'data-event-opts',2],[],e,s,gg)
var tUG=_n('view')
_rz(z,tUG,'class',164,e,s,gg)
var eVG=_mz(z,'image',['class',165,'src',1],[],e,s,gg)
_(tUG,eVG)
_(aTG,tUG)
_(aFG,aTG)
}
lEG.wxXCkey=1
aFG.wxXCkey=1
_(hAG,oDG)
var oBG=_v()
_(hAG,oBG)
if(_oz(z,167,e,s,gg)){oBG.wxVkey=1
var bWG=_mz(z,'view',['class',168,'style',1],[],e,s,gg)
var oXG=_v()
_(bWG,oXG)
var xYG=function(f1G,oZG,c2G,gg){
var o4G=_mz(z,'view',['catchtap',174,'class',1,'data-event-opts',2,'data-event-params',3],[],f1G,oZG,gg)
var c5G=_n('view')
_rz(z,c5G,'class',178,f1G,oZG,gg)
var o6G=_oz(z,179,f1G,oZG,gg)
_(c5G,o6G)
_(o4G,c5G)
_(c2G,o4G)
return c2G
}
oXG.wxXCkey=2
_2z(z,172,xYG,e,s,gg,oXG,'tab','__i1__','key')
_(oBG,bWG)
}
var cCG=_v()
_(hAG,cCG)
if(_oz(z,180,e,s,gg)){cCG.wxVkey=1
var l7G=_mz(z,'root-portal',['bind:__l',181,'class',1,'enable',2,'vueId',3,'vueSlots',4],[],e,s,gg)
var a8G=_v()
_(l7G,a8G)
if(_oz(z,186,e,s,gg)){a8G.wxVkey=1
var t9G=_mz(z,'selector',['bind:__l',187,'class',1,'data-ref',2,'indicator',3,'indicators',4,'landscape',5,'skin',6,'type',7,'vueId',8],[],e,s,gg)
_(a8G,t9G)
}
a8G.wxXCkey=1
a8G.wxXCkey=3
_(cCG,l7G)
}
oBG.wxXCkey=1
cCG.wxXCkey=1
cCG.wxXCkey=3
_(c0F,hAG)
_(ePF,c0F)
var oRF=_v()
_(ePF,oRF)
if(_oz(z,196,e,s,gg)){oRF.wxVkey=1
var e0G=_mz(z,'setting-popup',['bind:__l',197,'bind:closeSetting',1,'bind:switchChart',2,'bind:updateSetting',3,'class',4,'data-event-opts',5,'hasAuctionMarket',6,'isAccountOpen',7,'isSupportChip',8,'market',9,'setting',10,'showTradeDetail',11,'stockType',12,'tabKey',13,'vueId',14],[],e,s,gg)
_(oRF,e0G)
}
bQF.wxXCkey=1
bQF.wxXCkey=3
oRF.wxXCkey=1
oRF.wxXCkey=3
_(r,ePF)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/quote/components/mini-hq-chart/chart/Composition.wxml'] = [$gwx6_XC_8, './pages/quote/components/mini-hq-chart/chart/Composition.wxml'];else __wxAppCode__['pages/quote/components/mini-hq-chart/chart/Composition.wxml'] = $gwx6_XC_8( './pages/quote/components/mini-hq-chart/chart/Composition.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/quote/components/mini-hq-chart/chart/Composition.wxss'] = setCssToHead([".",[1],"composition-wrapper.",[1],"data-v-595f0daa{left:0;margin:0 auto;position:relative;right:0;width:100%}\n.",[1],"composition-wrapper.",[1],"landscape-wrapper.",[1],"data-v-595f0daa{margin-top:3.2vmin}\n.",[1],"composition-wrapper.",[1],"landscape-wrapper .",[1],"bar-area.",[1],"data-v-595f0daa{margin-top:0}\n.",[1],"composition-wrapper.",[1],"landscape-wrapper .",[1],"bar-area .",[1],"tab-bar .",[1],"items-wrapper.",[1],"data-v-595f0daa{justify-content:space-around;padding:0 4vmin}\n.",[1],"composition-wrapper.",[1],"landscape-wrapper .",[1],"data-bar.",[1],"data-v-595f0daa{margin-left:.533vmin}\n.",[1],"composition-wrapper.",[1],"landscape-wrapper .",[1],"chart-area.",[1],"data-v-595f0daa{display:flex;flex-direction:row;justify-content:center;padding-top:0}\n.",[1],"composition-wrapper.",[1],"landscape-wrapper .",[1],"chart-area .",[1],"side-area .",[1],"trade-detail.",[1],"data-v-595f0daa{height:100%;padding-left:3.2vmin;width:35.2vmin}\n.",[1],"composition-wrapper.",[1],"landscape-wrapper .",[1],"chart-area .",[1],"side-area .",[1],"tool-box.",[1],"data-v-595f0daa{border:.133vmin solid var(--border-light);border-radius:2.133vmin;display:flex;flex-direction:column;height:100%;margin-left:3.2vmin;width:22.933vmin}\n.",[1],"composition-wrapper.",[1],"landscape-wrapper .",[1],"chart-area .",[1],"side-area .",[1],"tool-box .",[1],"item.",[1],"data-v-595f0daa{align-items:center;color:var(--color-midgray-1);display:flex;flex:1;font-size:2.933vmin;font-weight:400;justify-content:center;line-height:4.133vmin;max-height:10vmin;position:relative}\n.",[1],"composition-wrapper.",[1],"landscape-wrapper .",[1],"chart-area .",[1],"side-area .",[1],"tool-box .",[1],"item.",[1],"active.",[1],"data-v-595f0daa{color:var(--color-primary-1);font-weight:500}\n.",[1],"composition-wrapper.",[1],"landscape-wrapper .",[1],"chart-area .",[1],"side-area .",[1],"tool-box .",[1],"item.",[1],"data-v-595f0daa:after{background-color:var(--border-light);bottom:0;content:\x22\x22;height:.133vmin;left:3.2vmin;position:absolute;right:3.2vmin}\n.",[1],"composition-wrapper.",[1],"landscape-wrapper .",[1],"chart-area .",[1],"side-area .",[1],"tool-box .",[1],"item.",[1],"data-v-595f0daa:last-child:after{display:none}\n.",[1],"composition-wrapper.",[1],"landscape-wrapper .",[1],"chart-area .",[1],"canvas-area.",[1],"data-v-595f0daa{border-top:.133vmin solid #e9ebf0}\n.",[1],"composition-wrapper .",[1],"bar-area.",[1],"data-v-595f0daa{height:9.6vmin;margin-top:2.667vmin;position:relative;width:100%}\n.",[1],"composition-wrapper .",[1],"bar-area.",[1],"portrait.",[1],"data-v-595f0daa{height:6.4vmin;margin:1.6vmin auto 0;width:93.6vmin}\n.",[1],"composition-wrapper .",[1],"bar-area.",[1],"data-v-595f0daa:after{bottom:0;content:\x22\x22;left:0;position:absolute;right:0;z-index:1}\n.",[1],"composition-wrapper .",[1],"bar-area .",[1],"tab-bar.",[1],"data-v-595f0daa{align-items:center;display:flex;height:100%;width:100%}\n.",[1],"composition-wrapper .",[1],"bar-area .",[1],"tab-bar .",[1],"items-wrapper.",[1],"data-v-595f0daa{box-sizing:border-box;display:flex;justify-content:space-between;padding-right:1.333vmin;width:100%}\n.",[1],"composition-wrapper .",[1],"bar-area .",[1],"tab-bar .",[1],"tab-item.",[1],"data-v-595f0daa{align-items:center;color:var(--color-midgray-1);display:flex;flex:1;font-size:3.2vmin;height:6.4vmin;justify-content:center}\n.",[1],"composition-wrapper .",[1],"bar-area .",[1],"tab-bar .",[1],"tab-item .",[1],"tab-item-inner.",[1],"data-v-595f0daa{align-items:center;display:flex;height:6.4vmin;justify-content:center;width:11.733vmin}\n.",[1],"composition-wrapper .",[1],"bar-area .",[1],"tab-bar .",[1],"tab-item.",[1],"setting-width .",[1],"tab-item-inner.",[1],"data-v-595f0daa{height:6.4vmin;width:6.4vmin}\n.",[1],"composition-wrapper .",[1],"bar-area .",[1],"tab-bar .",[1],"tab-item.",[1],"setting-width .",[1],"tab-item-inner .",[1],"setting-icon.",[1],"data-v-595f0daa{height:4.267vmin;width:4.267vmin}\n.",[1],"composition-wrapper .",[1],"bar-area .",[1],"tab-bar .",[1],"tab-item.",[1],"selected .",[1],"tab-item-inner.",[1],"data-v-595f0daa{background-color:var(--border-light);border-radius:1.067vmin;color:var(--text-color-2);font-weight:500;position:relative}\n.",[1],"composition-wrapper .",[1],"bar-area .",[1],"tab-bar .",[1],"tab-item.",[1],"selected .",[1],"tab-item-inner.",[1],"data-v-595f0daa:after{background-color:var(--color-primary-1);border-radius:.533vmin;bottom:.533vmin;box-sizing:border-box;content:\x22\x22;display:none;height:.8vmin;left:50%;position:absolute;transform:translateX(-50%);width:calc(100% - 3.333vmin)}\n.",[1],"composition-wrapper .",[1],"bar-area .",[1],"tab-bar .",[1],"tab-item .",[1],"triangle.",[1],"data-v-595f0daa{border-bottom:0 solid transparent;border-left:1.067vmin solid transparent;border-right:1.067vmin solid transparent;border-top-style:solid;border-top-width:1.067vmin;height:0;margin-left:1.067vmin;margin-top:.4vmin;width:0}\n.",[1],"composition-wrapper .",[1],"news-bar.",[1],"data-v-595f0daa{left:0;margin:0 auto;position:absolute;right:0;top:0;width:93.6vmin}\n.",[1],"composition-wrapper .",[1],"data-bar.",[1],"data-v-595f0daa{background-color:var(--fill-2);height:6.4vmin;left:0;position:absolute;top:0}\n.",[1],"composition-wrapper .",[1],"data-bar.",[1],"noflowTop.",[1],"data-v-595f0daa{top:-6.4vmin}\n.",[1],"composition-wrapper .",[1],"chart-area.",[1],"data-v-595f0daa{display:flex;padding-top:0}\n.",[1],"composition-wrapper .",[1],"chart-area.",[1],"hasNewsBar.",[1],"data-v-595f0daa{padding-top:6.4vmin}\n.",[1],"composition-wrapper .",[1],"chart-area .",[1],"canvas-area.",[1],"data-v-595f0daa{padding:0 .533vmin;position:relative}\n.",[1],"composition-wrapper .",[1],"chart-area .",[1],"side-area.",[1],"data-v-595f0daa{flex:1;height:100%}\n.",[1],"composition-wrapper .",[1],"chart-area .",[1],"side-area .",[1],"trade-detail.",[1],"data-v-595f0daa{height:100%;padding-left:.533vmin}\n.",[1],"skin-dark .",[1],"bar-area .",[1],"tab-bar .",[1],"tab-item.",[1],"selected.",[1],"data-v-595f0daa{background-color:#000}\n@media screen and (orientation:landscape) and (min-width:1000px) and (max-width:1200px){.",[1],"composition-wrapper.",[1],"landscape-wrapper .",[1],"bar-area .",[1],"tab-bar .",[1],"tab-item-inner.",[1],"data-v-595f0daa{font-size:18px;width:70px}\n}",],undefined,{path:"./pages/quote/components/mini-hq-chart/chart/Composition.wxss"});
}$gwx6_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_9 || [];
function gz$gwx6_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_div'])
Z([[2,'+'],[[2,'+'],[[2,'+'],[1,'width:'],[[2,'+'],[[7],[3,'width']],[1,'px']]],[1,';']],[[2,'+'],[[2,'+'],[1,'height:'],[[2,'+'],[[7],[3,'height']],[1,'px']]],[1,';']]])
Z([[2,'&&'],[[7],[3,'options']],[[2,'!'],[[7],[3,'noData']]]])
Z([3,'__l'])
Z([3,'__e'])
Z(z[4])
Z(z[4])
Z(z[4])
Z(z[4])
Z(z[4])
Z(z[4])
Z([3,'vue-ref'])
Z([[4],[[5],[[5],[[5],[[5],[[5],[[5],[[5],[[4],[[5],[[5],[1,'^onTouchMove']],[[4],[[5],[[4],[[5],[1,'onTouchMove']]]]]]]],[[4],[[5],[[5],[1,'^onTouchCancle']],[[4],[[5],[[4],[[5],[1,'onTouchCancel']]]]]]]],[[4],[[5],[[5],[1,'^onDoubleTap']],[[4],[[5],[[4],[[5],[1,'onDoubleTap']]]]]]]],[[4],[[5],[[5],[1,'^onBarTap']],[[4],[[5],[[4],[[5],[1,'onBarTap']]]]]]]],[[4],[[5],[[5],[1,'^getInitData']],[[4],[[5],[[4],[[5],[1,'getInitData']]]]]]]],[[4],[[5],[[5],[1,'^onTap']],[[4],[[5],[[4],[[5],[1,'onTap']]]]]]]],[[4],[[5],[[5],[1,'^error']],[[4],[[5],[[4],[[5],[1,'reportException']]]]]]]]])
Z([3,'chart'])
Z([[7],[3,'height']])
Z(z[13])
Z([[7],[3,'options']])
Z([3,'fmins'])
Z([3,'2ad11ee6-1'])
Z([[7],[3,'width']])
Z([[7],[3,'dataStatus']])
Z(z[3])
Z(z[4])
Z([[4],[[5],[[4],[[5],[[5],[1,'^handleError']],[[4],[[5],[[4],[[5],[1,'retryData']]]]]]]]])
Z(z[20])
Z([3,'2ad11ee6-2'])
Z([[7],[3,'noData']])
Z(z[3])
Z([[7],[3,'status']])
Z([3,'2ad11ee6-3'])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_9=true;
var x=['./pages/quote/components/mini-hq-chart/chart/FiveMins.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_9_1()
var oBH=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var xCH=_v()
_(oBH,xCH)
if(_oz(z,2,e,s,gg)){xCH.wxVkey=1
var cFH=_mz(z,'mins',['bind:__l',3,'bind:error',1,'bind:getInitData',2,'bind:onBarTap',3,'bind:onDoubleTap',4,'bind:onTap',5,'bind:onTouchCancle',6,'bind:onTouchMove',7,'class',8,'data-event-opts',9,'data-ref',10,'height',11,'id',12,'options',13,'type',14,'vueId',15,'width',16],[],e,s,gg)
_(xCH,cFH)
}
var oDH=_v()
_(oBH,oDH)
if(_oz(z,20,e,s,gg)){oDH.wxVkey=1
var hGH=_mz(z,'st-status',['bind:__l',21,'bind:handleError',1,'data-event-opts',2,'type',3,'vueId',4],[],e,s,gg)
_(oDH,hGH)
}
var fEH=_v()
_(oBH,fEH)
if(_oz(z,26,e,s,gg)){fEH.wxVkey=1
var oHH=_mz(z,'no-data',['bind:__l',27,'status',1,'vueId',2],[],e,s,gg)
_(fEH,oHH)
}
xCH.wxXCkey=1
xCH.wxXCkey=3
oDH.wxXCkey=1
oDH.wxXCkey=3
fEH.wxXCkey=1
fEH.wxXCkey=3
_(r,oBH)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/quote/components/mini-hq-chart/chart/FiveMins.wxml'] = [$gwx6_XC_9, './pages/quote/components/mini-hq-chart/chart/FiveMins.wxml'];else __wxAppCode__['pages/quote/components/mini-hq-chart/chart/FiveMins.wxml'] = $gwx6_XC_9( './pages/quote/components/mini-hq-chart/chart/FiveMins.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/quote/components/mini-hq-chart/chart/FiveMins.wxss'] = setCssToHead([],undefined,{path:"./pages/quote/components/mini-hq-chart/chart/FiveMins.wxss"});
}$gwx6_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_10 || [];
function gz$gwx6_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_div'])
Z([[2,'+'],[[2,'+'],[[2,'+'],[1,'width:'],[[2,'+'],[[7],[3,'width']],[1,'px']]],[1,';']],[[2,'+'],[[2,'+'],[1,'height:'],[[2,'+'],[[7],[3,'height']],[1,'px']]],[1,';']]])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'options']],[[2,'!'],[[7],[3,'dataStatus']]]],[[2,'!'],[[7],[3,'noData']]]])
Z([3,'__l'])
Z([3,'__e'])
Z(z[4])
Z(z[4])
Z(z[4])
Z(z[4])
Z(z[4])
Z(z[4])
Z(z[4])
Z(z[4])
Z(z[4])
Z(z[4])
Z(z[4])
Z(z[4])
Z(z[4])
Z(z[4])
Z(z[4])
Z([3,'vue-ref'])
Z([[4],[[5],[[5],[[5],[[5],[[5],[[5],[[5],[[5],[[5],[[5],[[5],[[5],[[5],[[5],[[5],[[5],[[4],[[5],[[5],[1,'^onTouchMove']],[[4],[[5],[[4],[[5],[1,'onTouchMove']]]]]]]],[[4],[[5],[[5],[1,'^onTouchCancle']],[[4],[[5],[[4],[[5],[1,'onTouchCancel']]]]]]]],[[4],[[5],[[5],[1,'^onTouchEnd']],[[4],[[5],[[4],[[5],[1,'onTouchEnd']]]]]]]],[[4],[[5],[[5],[1,'^onChange']],[[4],[[5],[[4],[[5],[1,'onSwitchIndicator']]]]]]]],[[4],[[5],[[5],[1,'^onPopup']],[[4],[[5],[[4],[[5],[1,'onPopup']]]]]]]],[[4],[[5],[[5],[1,'^onBarTap']],[[4],[[5],[[4],[[5],[1,'onBarTap']]]]]]]],[[4],[[5],[[5],[1,'^onTipTap']],[[4],[[5],[[4],[[5],[1,'onTipTap']]]]]]]],[[4],[[5],[[5],[1,'^getMore']],[[4],[[5],[[4],[[5],[1,'getMore']]]]]]]],[[4],[[5],[[5],[1,'^onChipSwitch']],[[4],[[5],[[4],[[5],[1,'onChipSwitch']]]]]]]],[[4],[[5],[[5],[1,'^onAreaSwitch']],[[4],[[5],[[4],[[5],[1,'onAreaSwitch']]]]]]]],[[4],[[5],[[5],[1,'^onDoubleTap']],[[4],[[5],[[4],[[5],[1,'onDoubleTap']]]]]]]],[[4],[[5],[[5],[1,'^getInitData']],[[4],[[5],[[4],[[5],[1,'getInitData']]]]]]]],[[4],[[5],[[5],[1,'^onPinch']],[[4],[[5],[[4],[[5],[1,'onPinch']]]]]]]],[[4],[[5],[[5],[1,'^onTap']],[[4],[[5],[[4],[[5],[1,'onTap']]]]]]]],[[4],[[5],[[5],[1,'^error']],[[4],[[5],[[4],[[5],[1,'reportException']]]]]]]],[[4],[[5],[[5],[1,'^onSwipeX']],[[4],[[5],[[4],[[5],[1,'onSwipeX']]]]]]]]])
Z([3,'chart'])
Z([[7],[3,'height']])
Z(z[22])
Z([[7],[3,'options']])
Z([[7],[3,'landscape']])
Z([3,'33932204-1'])
Z([[7],[3,'width']])
Z([[7],[3,'dataStatus']])
Z(z[3])
Z(z[4])
Z([[4],[[5],[[4],[[5],[[5],[1,'^handleError']],[[4],[[5],[[4],[[5],[1,'retryData']]]]]]]]])
Z(z[29])
Z([3,'33932204-2'])
Z([[7],[3,'noData']])
Z(z[3])
Z([[7],[3,'status']])
Z([3,'33932204-3'])
Z([[7],[3,'initSelector']])
Z(z[3])
Z(z[20])
Z([3,'selector'])
Z([[7],[3,'indicator']])
Z([[7],[3,'selectorIndicators']])
Z([[7],[3,'skin']])
Z([3,'kline'])
Z([3,'33932204-4'])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_10=true;
var x=['./pages/quote/components/mini-hq-chart/chart/Kline.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_10_1()
var oJH=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var lKH=_v()
_(oJH,lKH)
if(_oz(z,2,e,s,gg)){lKH.wxVkey=1
var bOH=_mz(z,'kline',['bind:__l',3,'bind:error',1,'bind:getInitData',2,'bind:getMore',3,'bind:onAreaSwitch',4,'bind:onBarTap',5,'bind:onChange',6,'bind:onChipSwitch',7,'bind:onDoubleTap',8,'bind:onPinch',9,'bind:onPopup',10,'bind:onSwipeX',11,'bind:onTap',12,'bind:onTipTap',13,'bind:onTouchCancle',14,'bind:onTouchEnd',15,'bind:onTouchMove',16,'class',17,'data-event-opts',18,'data-ref',19,'height',20,'id',21,'options',22,'splitLayer',23,'vueId',24,'width',25],[],e,s,gg)
_(lKH,bOH)
}
var aLH=_v()
_(oJH,aLH)
if(_oz(z,29,e,s,gg)){aLH.wxVkey=1
var oPH=_mz(z,'st-status',['bind:__l',30,'bind:handleError',1,'data-event-opts',2,'type',3,'vueId',4],[],e,s,gg)
_(aLH,oPH)
}
var tMH=_v()
_(oJH,tMH)
if(_oz(z,35,e,s,gg)){tMH.wxVkey=1
var xQH=_mz(z,'no-data',['bind:__l',36,'status',1,'vueId',2],[],e,s,gg)
_(tMH,xQH)
}
var eNH=_v()
_(oJH,eNH)
if(_oz(z,39,e,s,gg)){eNH.wxVkey=1
var oRH=_mz(z,'selector',['bind:__l',40,'class',1,'data-ref',2,'indicator',3,'indicators',4,'skin',5,'type',6,'vueId',7],[],e,s,gg)
_(eNH,oRH)
}
lKH.wxXCkey=1
lKH.wxXCkey=3
aLH.wxXCkey=1
aLH.wxXCkey=3
tMH.wxXCkey=1
tMH.wxXCkey=3
eNH.wxXCkey=1
eNH.wxXCkey=3
_(r,oJH)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/quote/components/mini-hq-chart/chart/Kline.wxml'] = [$gwx6_XC_10, './pages/quote/components/mini-hq-chart/chart/Kline.wxml'];else __wxAppCode__['pages/quote/components/mini-hq-chart/chart/Kline.wxml'] = $gwx6_XC_10( './pages/quote/components/mini-hq-chart/chart/Kline.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/quote/components/mini-hq-chart/chart/Kline.wxss'] = setCssToHead([],undefined,{path:"./pages/quote/components/mini-hq-chart/chart/Kline.wxss"});
}$gwx6_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_11 || [];
function gz$gwx6_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'mins-chart-container _div'])
Z([[2,'+'],[[2,'+'],[[2,'+'],[1,'width:'],[[2,'+'],[[7],[3,'width']],[1,'px']]],[1,';']],[[2,'+'],[[2,'+'],[1,'height:'],[[2,'+'],[[7],[3,'height']],[1,'px']]],[1,';']]])
Z([[2,'&&'],[[7],[3,'options']],[[2,'!'],[[7],[3,'noData']]]])
Z([3,'__l'])
Z([3,'__e'])
Z(z[4])
Z(z[4])
Z(z[4])
Z(z[4])
Z(z[4])
Z(z[4])
Z(z[4])
Z(z[4])
Z(z[4])
Z([3,'vue-ref'])
Z([[4],[[5],[[5],[[5],[[5],[[5],[[5],[[5],[[5],[[5],[[5],[[4],[[5],[[5],[1,'^onTouchMove']],[[4],[[5],[[4],[[5],[1,'onTouchMove']]]]]]]],[[4],[[5],[[5],[1,'^onTouchCancle']],[[4],[[5],[[4],[[5],[1,'onTouchCancel']]]]]]]],[[4],[[5],[[5],[1,'^onChange']],[[4],[[5],[[4],[[5],[1,'onSwitchIndicator']]]]]]]],[[4],[[5],[[5],[1,'^onPopup']],[[4],[[5],[[4],[[5],[1,'onPopup']]]]]]]],[[4],[[5],[[5],[1,'^onBarTap']],[[4],[[5],[[4],[[5],[1,'onBarTap']]]]]]]],[[4],[[5],[[5],[1,'^onTipTap']],[[4],[[5],[[4],[[5],[1,'onTipTap']]]]]]]],[[4],[[5],[[5],[1,'^onTap']],[[4],[[5],[[4],[[5],[1,'onTap']]]]]]]],[[4],[[5],[[5],[1,'^onDoubleTap']],[[4],[[5],[[4],[[5],[1,'onDoubleTap']]]]]]]],[[4],[[5],[[5],[1,'^getInitData']],[[4],[[5],[[4],[[5],[1,'getInitData']]]]]]]],[[4],[[5],[[5],[1,'^error']],[[4],[[5],[[4],[[5],[1,'reportException']]]]]]]]])
Z([3,'chart'])
Z([[7],[3,'height']])
Z(z[16])
Z([[7],[3,'options']])
Z([3,'mins'])
Z([3,'323d2af8-1'])
Z([[7],[3,'width']])
Z([[7],[3,'dataStatus']])
Z(z[3])
Z(z[4])
Z([[4],[[5],[[4],[[5],[[5],[1,'^handleError']],[[4],[[5],[[4],[[5],[1,'retryData']]]]]]]]])
Z([1,false])
Z(z[23])
Z([3,'323d2af8-2'])
Z([[7],[3,'noData']])
Z(z[3])
Z([[7],[3,'status']])
Z([3,'323d2af8-3'])
Z([[7],[3,'initSelector']])
Z(z[3])
Z(z[14])
Z([3,'selector'])
Z([[7],[3,'indicator']])
Z([[7],[3,'indicators']])
Z([[7],[3,'landscape']])
Z([[7],[3,'skin']])
Z(z[20])
Z([3,'323d2af8-4'])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_11=true;
var x=['./pages/quote/components/mini-hq-chart/chart/Mins.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_11_1()
var cTH=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var hUH=_v()
_(cTH,hUH)
if(_oz(z,2,e,s,gg)){hUH.wxVkey=1
var lYH=_mz(z,'mins',['bind:__l',3,'bind:error',1,'bind:getInitData',2,'bind:onBarTap',3,'bind:onChange',4,'bind:onDoubleTap',5,'bind:onPopup',6,'bind:onTap',7,'bind:onTipTap',8,'bind:onTouchCancle',9,'bind:onTouchMove',10,'class',11,'data-event-opts',12,'data-ref',13,'height',14,'id',15,'options',16,'type',17,'vueId',18,'width',19],[],e,s,gg)
_(hUH,lYH)
}
var oVH=_v()
_(cTH,oVH)
if(_oz(z,23,e,s,gg)){oVH.wxVkey=1
var aZH=_mz(z,'st-status',['bind:__l',24,'bind:handleError',1,'data-event-opts',2,'showErrorImg',3,'type',4,'vueId',5],[],e,s,gg)
_(oVH,aZH)
}
var cWH=_v()
_(cTH,cWH)
if(_oz(z,30,e,s,gg)){cWH.wxVkey=1
var t1H=_mz(z,'no-data',['bind:__l',31,'status',1,'vueId',2],[],e,s,gg)
_(cWH,t1H)
}
var oXH=_v()
_(cTH,oXH)
if(_oz(z,34,e,s,gg)){oXH.wxVkey=1
var e2H=_mz(z,'selector',['bind:__l',35,'class',1,'data-ref',2,'indicator',3,'indicators',4,'landscape',5,'skin',6,'type',7,'vueId',8],[],e,s,gg)
_(oXH,e2H)
}
hUH.wxXCkey=1
hUH.wxXCkey=3
oVH.wxXCkey=1
oVH.wxXCkey=3
cWH.wxXCkey=1
cWH.wxXCkey=3
oXH.wxXCkey=1
oXH.wxXCkey=3
_(r,cTH)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/quote/components/mini-hq-chart/chart/Mins.wxml'] = [$gwx6_XC_11, './pages/quote/components/mini-hq-chart/chart/Mins.wxml'];else __wxAppCode__['pages/quote/components/mini-hq-chart/chart/Mins.wxml'] = $gwx6_XC_11( './pages/quote/components/mini-hq-chart/chart/Mins.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/quote/components/mini-hq-chart/chart/Mins.wxss'] = setCssToHead([],undefined,{path:"./pages/quote/components/mini-hq-chart/chart/Mins.wxss"});
}$gwx6_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_12 || [];
function gz$gwx6_XC_12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_12_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_12_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'__e'])
Z([3,'chart-setting-popup _div data-v-5ccb7bff'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e0']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z(z[0])
Z(z[0])
Z([[4],[[5],[[5],[[5],[1,'_div']],[1,'data-v-5ccb7bff']],[1,'background-mask']]])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'touchmove']],[[4],[[5],[[4],[[5],[[5],[1,'closeSetting']],[[4],[[5],[1,'$event']]]]]]]]]],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e1']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z(z[0])
Z(z[0])
Z([[4],[[5],[[5],[[5],[[5],[1,'_div']],[1,'data-v-5ccb7bff']],[1,'popup-content']],[[2,'?:'],[[7],[3,'showContent']],[1,'up'],[1,'down']]]])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'touchmove']],[[4],[[5],[[4],[[5],[[5],[1,'e2']],[[4],[[5],[1,'$event']]]]]]]]]],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e3']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'setting-title _div data-v-5ccb7bff'])
Z([[7],[3,'showTech']])
Z([3,'tech-title _div data-v-5ccb7bff'])
Z([3,'技术指标'])
Z(z[0])
Z([3,'back-region _span data-v-5ccb7bff'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e4']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'back-arrow _img data-v-5ccb7bff'])
Z([3,'https://st.gtimg.com/design/fa886c11576ac6c40b3a985c8d27b241.png'])
Z([3,'tab-container _ul data-v-5ccb7bff'])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'tabs']])
Z([3,'value'])
Z(z[0])
Z([[4],[[5],[[5],[[5],[[5],[1,'_li']],[1,'data-v-5ccb7bff']],[1,'tab-item']],[[2,'&&'],[[2,'=='],[[7],[3,'curTab']],[[7],[3,'index']]],[1,'activemini']]]])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'changeTab']],[[4],[[5],[[7],[3,'index']]]]]]]]]]]])
Z([a,[[2,'+'],[[2,'+'],[1,''],[[6],[[7],[3,'item']],[3,'text']]],[1,'']]])
Z(z[0])
Z([3,'close-Region _span data-v-5ccb7bff'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e5']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'close _img data-v-5ccb7bff'])
Z([3,'https://st.gtimg.com/design/a630c61e7e3a3434c5bd12c549773987.png'])
Z([3,'setting-content _div data-v-5ccb7bff'])
Z([[2,'!=='],[[7],[3,'curTab']],[1,'init']])
Z(z[0])
Z([3,'\x27swiper-height\x27 data-v-5ccb7bff'])
Z([[7],[3,'curTab']])
Z([[4],[[5],[[4],[[5],[[5],[1,'change']],[[4],[[5],[[4],[[5],[[5],[1,'changeTabSwiper']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'250'])
Z([[6],[[7],[3,'events']],[3,'touchend']])
Z([[6],[[7],[3,'events']],[3,'touchmove']])
Z([[6],[[7],[3,'events']],[3,'touchstart']])
Z([3,'slide-content-one data-v-5ccb7bff'])
Z([3,'left'])
Z([3,'item-set _div data-v-5ccb7bff'])
Z([3,'item-title _div data-v-5ccb7bff'])
Z([3,'成交量'])
Z([3,'set-switch _div data-v-5ccb7bff'])
Z(z[0])
Z([[7],[3,'cjlChecked']])
Z([3,'swicth-default data-v-5ccb7bff'])
Z([3,'#E63535'])
Z([[4],[[5],[[4],[[5],[[5],[1,'change']],[[4],[[5],[[4],[[5],[[5],[1,'changeSwitchSet']],[[4],[[5],[1,'indicate']]]]]]]]]]])
Z([[7],[3,'showTradeDetail']])
Z(z[46])
Z(z[47])
Z([3,'五档明细'])
Z(z[49])
Z(z[0])
Z([[7],[3,'fiveChecked']])
Z(z[52])
Z(z[53])
Z([[4],[[5],[[4],[[5],[[5],[1,'change']],[[4],[[5],[[4],[[5],[[5],[1,'changeSwitchSet']],[[4],[[5],[1,'five']]]]]]]]]]])
Z([[7],[3,'hasAuctionMarket']])
Z(z[46])
Z(z[47])
Z([3,'集合竞价'])
Z([3,'time _span data-v-5ccb7bff'])
Z([a,[[7],[3,'auctionTimeText']]])
Z(z[49])
Z(z[0])
Z([[7],[3,'auctionChecked']])
Z(z[52])
Z(z[53])
Z([[4],[[5],[[4],[[5],[[5],[1,'change']],[[4],[[5],[[4],[[5],[[5],[1,'changeSwitchSet']],[[4],[[5],[1,'price']]]]]]]]]]])
Z(z[41])
Z(z[42])
Z(z[43])
Z([3,'slide-content-two data-v-5ccb7bff'])
Z([3,'right'])
Z([3,'kline-set-content _div data-v-5ccb7bff'])
Z([3,'item-first-line _div data-v-5ccb7bff'])
Z([[7],[3,'isSupportChip']])
Z(z[0])
Z([[4],[[5],[[5],[[5],[[5],[1,'_div']],[1,'data-v-5ccb7bff']],[1,'switch-item-gt']],[[2,'&&'],[[7],[3,'cmfbChecked']],[1,'gt-active']]]])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'changeSwitchSet']],[[4],[[5],[1,'cmfb']]]]]]]]]]])
Z([3,'icon-img _img data-v-5ccb7bff'])
Z([[2,'?:'],[[7],[3,'cmfbChecked']],[[6],[[6],[[7],[3,'switchTypes']],[1,0]],[3,'iconActive']],[[6],[[6],[[7],[3,'switchTypes']],[1,0]],[3,'iconDefault']]])
Z([3,'big-icon-text _div data-v-5ccb7bff'])
Z([a,[[6],[[6],[[7],[3,'switchTypes']],[1,0]],[3,'text']]])
Z(z[0])
Z([[4],[[5],[[5],[[5],[[5],[1,'_div']],[1,'data-v-5ccb7bff']],[1,'switch-item-gt']],[[2,'&&'],[[7],[3,'trendLineChecked']],[1,'gt-active']]]])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'changeSwitchSet']],[[4],[[5],[1,'tline']]]]]]]]]]])
Z(z[88])
Z([[2,'?:'],[[7],[3,'trendLineChecked']],[[6],[[6],[[7],[3,'switchTypes']],[1,1]],[3,'iconActive']],[[6],[[6],[[7],[3,'switchTypes']],[1,1]],[3,'iconDefault']]])
Z(z[90])
Z([a,[[6],[[6],[[7],[3,'switchTypes']],[1,1]],[3,'text']]])
Z(z[0])
Z([[4],[[5],[[5],[[5],[[5],[1,'_div']],[1,'data-v-5ccb7bff']],[1,'switch-item-gt']],[[2,'&&'],[[7],[3,'supportPresureChecked']],[1,'gt-active']]]])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'changeSwitchSet']],[[4],[[5],[1,'zypos']]]]]]]]]]])
Z(z[88])
Z([[2,'?:'],[[7],[3,'supportPresureChecked']],[[6],[[6],[[7],[3,'switchTypes']],[1,2]],[3,'iconActive']],[[6],[[6],[[7],[3,'switchTypes']],[1,2]],[3,'iconDefault']]])
Z(z[90])
Z([a,[[6],[[6],[[7],[3,'switchTypes']],[1,2]],[3,'text']]])
Z([[7],[3,'isAccountOpen']])
Z(z[0])
Z([[4],[[5],[[5],[[5],[[5],[1,'_div']],[1,'data-v-5ccb7bff']],[1,'switch-item-gt']],[[2,'&&'],[[7],[3,'magicNineChecked']],[1,'gt-active']]]])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'changeSwitchSet']],[[4],[[5],[1,'magicNine']]]]]]]]]]])
Z(z[88])
Z([[2,'?:'],[[7],[3,'magicNineChecked']],[[6],[[6],[[7],[3,'switchTypes']],[1,3]],[3,'iconActive']],[[6],[[6],[[7],[3,'switchTypes']],[1,3]],[3,'iconDefault']]])
Z(z[90])
Z([a,[[6],[[6],[[7],[3,'switchTypes']],[1,3]],[3,'text']]])
Z([[2,'&&'],[[7],[3,'isAccountOpen']],[[7],[3,'suportTradeLine']]])
Z(z[0])
Z([[4],[[5],[[5],[[5],[[5],[1,'_div']],[1,'data-v-5ccb7bff']],[1,'switch-item-gt']],[[2,'&&'],[[7],[3,'tradeLineChecked']],[1,'gt-active']]]])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'changeSwitchSet']],[[4],[[5],[1,'trandeLine']]]]]]]]]]])
Z(z[88])
Z([[2,'?:'],[[7],[3,'tradeLineChecked']],[[6],[[6],[[7],[3,'switchTypes']],[1,4]],[3,'iconActive']],[[6],[[6],[[7],[3,'switchTypes']],[1,4]],[3,'iconDefault']]])
Z(z[90])
Z([a,[[6],[[6],[[7],[3,'switchTypes']],[1,4]],[3,'text']]])
Z([3,'split-line _div data-v-5ccb7bff'])
Z([3,'item-set kset _div data-v-5ccb7bff'])
Z(z[47])
Z([3,'复权类型'])
Z([3,'fuquan _div data-v-5ccb7bff'])
Z([3,'__i0__'])
Z(z[22])
Z([[7],[3,'fqTypes']])
Z(z[24])
Z(z[0])
Z([[4],[[5],[[5],[[5],[[5],[1,'_div']],[1,'data-v-5ccb7bff']],[1,'fq-tag']],[[2,'&&'],[[2,'==='],[[7],[3,'miFq']],[[6],[[7],[3,'item']],[3,'value']]],[1,'active']]]])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'changefq']],[[4],[[5],[1,'$0']]]],[[4],[[5],[[4],[[5],[[4],[[5],[[5],[[5],[[5],[1,'fqTypes']],[1,'value']],[[6],[[7],[3,'item']],[3,'value']]],[1,'value']]]]]]]]]]]]]]])
Z([a,z[28][1]])
Z(z[123])
Z(z[47])
Z([3,'K线样式'])
Z([3,'k-style _div data-v-5ccb7bff'])
Z([3,'__i1__'])
Z(z[22])
Z([[7],[3,'ykTypes']])
Z([3,'text'])
Z(z[0])
Z([[4],[[5],[[5],[[5],[[5],[1,'_div']],[1,'data-v-5ccb7bff']],[1,'ks-item']],[[2,'&&'],[[2,'==='],[[7],[3,'ykStyle']],[[6],[[7],[3,'item']],[3,'value']]],[1,'active']]]])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'changeYkStyle']],[[4],[[5],[1,'$0']]]],[[4],[[5],[[4],[[5],[[4],[[5],[[5],[[5],[[5],[1,'ykTypes']],[1,'text']],[[6],[[7],[3,'item']],[3,'text']]],[1,'value']]]]]]]]]]]]]]])
Z([3,'k-icon _img data-v-5ccb7bff'])
Z([[2,'?:'],[[2,'==='],[[7],[3,'ykStyle']],[[6],[[7],[3,'item']],[3,'value']]],[[6],[[7],[3,'item']],[3,'iconActive']],[[6],[[7],[3,'item']],[3,'iconDefault']]])
Z([a,z[28][1]])
Z(z[123])
Z(z[47])
Z([3,'跳空缺口'])
Z(z[49])
Z(z[0])
Z([[7],[3,'gapChecked']])
Z(z[52])
Z(z[53])
Z([[4],[[5],[[4],[[5],[[5],[1,'change']],[[4],[[5],[[4],[[5],[[5],[1,'changeSwitchSet']],[[4],[[5],[1,'gap']]]]]]]]]]])
Z(z[0])
Z(z[123])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'changeTab']],[[4],[[5],[1,2]]]]]]]]]]])
Z([3,'item-title _span data-v-5ccb7bff'])
Z(z[14])
Z([3,'right-arraw-tech _img data-v-5ccb7bff'])
Z([3,'https://st.gtimg.com/design/4b086d28acbe500b68d927b9c5506b8e.png'])
Z(z[41])
Z(z[42])
Z(z[43])
Z(z[80])
Z(z[81])
Z(z[82])
Z([3,'data-v-5ccb7bff'])
Z([3,'true'])
Z([3,'indicator-outer _div data-v-5ccb7bff'])
Z([3,'indicator-title _div data-v-5ccb7bff'])
Z([3,'主图指标'])
Z([3,'main-indicator _div data-v-5ccb7bff'])
Z([3,'__i2__'])
Z(z[22])
Z([[7],[3,'mainIndicatorType']])
Z([3,'*this'])
Z(z[0])
Z([[4],[[5],[[5],[[5],[[5],[1,'_div']],[1,'data-v-5ccb7bff']],[1,'indicator-item']],[[2,'&&'],[[2,'==='],[[7],[3,'mainIndicator']],[[7],[3,'item']]],[1,'active']]]])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'changeMainIndicator']],[[4],[[5],[1,'$0']]]],[[4],[[5],[[4],[[5],[[4],[[5],[[5],[[5],[1,'mainIndicatorType']],[1,'']],[[7],[3,'__i2__']]]]]]]]]]]]]]]])
Z([a,[[2,'+'],[[2,'+'],[1,''],[[7],[3,'item']]],[1,'']]])
Z([[2,'==='],[[7],[3,'mainIndicator']],[1,'MA']])
Z([3,'avarage-line-title _div data-v-5ccb7bff'])
Z([3,'MA均线'])
Z(z[185])
Z([3,'scroll-ma data-v-5ccb7bff'])
Z(z[172])
Z([3,'avarage-line-choice _div data-v-5ccb7bff'])
Z([3,'spaceStart _div data-v-5ccb7bff'])
Z(z[21])
Z(z[22])
Z([[7],[3,'maSets']])
Z([3,'color'])
Z(z[0])
Z([[4],[[5],[[5],[[5],[[5],[1,'_div']],[1,'data-v-5ccb7bff']],[1,'ma-item']],[[2,'&&'],[[2,'&&'],[[2,'==='],[[7],[3,'index']],[[7],[3,'curKey']]],[[7],[3,'curShow']]],[1,'choose']]]])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'chooseMa']],[[4],[[5],[[7],[3,'index']]]]]]]]]]]])
Z([[2,'+'],[[2,'+'],[[2,'+'],[[2,'+'],[1,'color:'],[[2,'?:'],[[6],[[7],[3,'item']],[3,'show']],[[6],[[7],[3,'item']],[3,'color']],[1,'#98A0B3']]],[1,';']],[[2,'+'],[[2,'+'],[1,'background:'],[[2,'?:'],[[2,'&&'],[[2,'==='],[[7],[3,'index']],[[7],[3,'curKey']]],[[7],[3,'curShow']]],[[6],[[7],[3,'item']],[3,'bkColor']],[1,'#fff']]],[1,';']]],[[2,'+'],[[2,'+'],[1,'border-color:'],[[2,'?:'],[[2,'&&'],[[2,'==='],[[7],[3,'index']],[[7],[3,'curKey']]],[[7],[3,'curShow']]],[[6],[[7],[3,'item']],[3,'borderColor']],[1,'#DCDFE6']]],[1,';']]])
Z([a,[[2,'+'],[[2,'+'],[1,'MA'],[[6],[[7],[3,'item']],[3,'value']]],[1,'']]])
Z([3,'spaceEnd _div data-v-5ccb7bff'])
Z(z[185])
Z([3,'ma-count _div data-v-5ccb7bff'])
Z(z[0])
Z([3,'check-outer _div data-v-5ccb7bff'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e6']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'__l'])
Z([[7],[3,'curShow']])
Z(z[171])
Z([3,'1e4fa0fd-1'])
Z([3,'_span data-v-5ccb7bff'])
Z([[2,'+'],[[2,'+'],[1,'color:'],[[2,'?:'],[[7],[3,'curShow']],[1,'#262E40'],[1,'#98A0B3']]],[1,';']])
Z([3,'显示'])
Z([3,'slide-outer _div data-v-5ccb7bff'])
Z(z[0])
Z([3,'reduce _img data-v-5ccb7bff'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'reduce']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'https://st.gtimg.com/design/7df3cb9bc35562b0f8e7a7d2dcda2efc.png'])
Z([3,'min _div data-v-5ccb7bff'])
Z([3,'1'])
Z([3,'slide-count _div data-v-5ccb7bff'])
Z(z[53])
Z([3,'#E9EBF0'])
Z(z[0])
Z([1,18])
Z([3,'slide-set data-v-5ccb7bff'])
Z([[4],[[5],[[4],[[5],[[5],[1,'change']],[[4],[[5],[[4],[[5],[[5],[1,'changeSlide']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([1,250])
Z([1,1])
Z([1,false])
Z([[7],[3,'curValue']])
Z([3,'max _div data-v-5ccb7bff'])
Z([3,'250'])
Z(z[0])
Z([3,'add _img data-v-5ccb7bff'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'add']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'https://st.gtimg.com/design/6c8e050afb5c35442e6f79653d0eecbf.png'])
Z([3,'split-line-two _div data-v-5ccb7bff'])
Z([3,'side-pic _div data-v-5ccb7bff'])
Z([3,'sidepic-titlt _div data-v-5ccb7bff'])
Z([3,'副图数量'])
Z([3,'count-choice _div data-v-5ccb7bff'])
Z(z[0])
Z([[4],[[5],[[5],[[5],[[5],[1,'_div']],[1,'data-v-5ccb7bff']],[1,'gene']],[[2,'&&'],[[2,'==='],[[7],[3,'indicatorCount']],[1,1]],[1,'active']]]])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e7']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z(z[221])
Z(z[0])
Z([[4],[[5],[[5],[[5],[[5],[1,'_div']],[1,'data-v-5ccb7bff']],[1,'gene']],[[2,'&&'],[[2,'==='],[[7],[3,'indicatorCount']],[1,2]],[1,'active']]]])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e8']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'2'])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_12=true;
var x=['./pages/quote/components/mini-hq-chart/chart/SettingPopup.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_12_1()
var o4H=_mz(z,'view',['catchtap',0,'class',1,'data-event-opts',1],[],e,s,gg)
var x5H=_mz(z,'view',['bindtouchmove',3,'catchtap',1,'class',2,'data-event-opts',3],[],e,s,gg)
_(o4H,x5H)
var o6H=_mz(z,'view',['catchtap',7,'catchtouchmove',1,'class',2,'data-event-opts',3],[],e,s,gg)
var f7H=_n('view')
_rz(z,f7H,'class',11,e,s,gg)
var c8H=_v()
_(f7H,c8H)
if(_oz(z,12,e,s,gg)){c8H.wxVkey=1
var h9H=_n('view')
_rz(z,h9H,'class',13,e,s,gg)
var o0H=_oz(z,14,e,s,gg)
_(h9H,o0H)
var cAI=_mz(z,'label',['catchtap',15,'class',1,'data-event-opts',2],[],e,s,gg)
var oBI=_mz(z,'image',['class',18,'src',1],[],e,s,gg)
_(cAI,oBI)
_(h9H,cAI)
_(c8H,h9H)
}
else{c8H.wxVkey=2
var lCI=_n('view')
_rz(z,lCI,'class',20,e,s,gg)
var aDI=_v()
_(lCI,aDI)
var tEI=function(bGI,eFI,oHI,gg){
var oJI=_mz(z,'view',['bindtap',25,'class',1,'data-event-opts',2],[],bGI,eFI,gg)
var fKI=_oz(z,28,bGI,eFI,gg)
_(oJI,fKI)
_(oHI,oJI)
return oHI
}
aDI.wxXCkey=2
_2z(z,23,tEI,e,s,gg,aDI,'item','index','value')
_(c8H,lCI)
}
var cLI=_mz(z,'label',['catchtap',29,'class',1,'data-event-opts',2],[],e,s,gg)
var hMI=_mz(z,'image',['class',32,'src',1],[],e,s,gg)
_(cLI,hMI)
_(f7H,cLI)
c8H.wxXCkey=1
_(o6H,f7H)
var oNI=_n('view')
_rz(z,oNI,'class',34,e,s,gg)
var cOI=_v()
_(oNI,cOI)
if(_oz(z,35,e,s,gg)){cOI.wxVkey=1
var oPI=_mz(z,'swiper',['bindchange',36,'class',1,'current',2,'data-event-opts',3,'duration',4],[],e,s,gg)
var lQI=_mz(z,'swiper-item',['bindtouchend',41,'bindtouchmove',1,'bindtouchstart',2,'class',3,'data-direction',4],[],e,s,gg)
var eTI=_n('view')
_rz(z,eTI,'class',46,e,s,gg)
var bUI=_n('view')
_rz(z,bUI,'class',47,e,s,gg)
var oVI=_oz(z,48,e,s,gg)
_(bUI,oVI)
_(eTI,bUI)
var xWI=_n('view')
_rz(z,xWI,'class',49,e,s,gg)
var oXI=_mz(z,'switch',['bindchange',50,'checked',1,'class',2,'color',3,'data-event-opts',4],[],e,s,gg)
_(xWI,oXI)
_(eTI,xWI)
_(lQI,eTI)
var aRI=_v()
_(lQI,aRI)
if(_oz(z,55,e,s,gg)){aRI.wxVkey=1
var fYI=_n('view')
_rz(z,fYI,'class',56,e,s,gg)
var cZI=_n('view')
_rz(z,cZI,'class',57,e,s,gg)
var h1I=_oz(z,58,e,s,gg)
_(cZI,h1I)
_(fYI,cZI)
var o2I=_n('view')
_rz(z,o2I,'class',59,e,s,gg)
var c3I=_mz(z,'switch',['bindchange',60,'checked',1,'class',2,'color',3,'data-event-opts',4],[],e,s,gg)
_(o2I,c3I)
_(fYI,o2I)
_(aRI,fYI)
}
var tSI=_v()
_(lQI,tSI)
if(_oz(z,65,e,s,gg)){tSI.wxVkey=1
var o4I=_n('view')
_rz(z,o4I,'class',66,e,s,gg)
var l5I=_n('view')
_rz(z,l5I,'class',67,e,s,gg)
var a6I=_oz(z,68,e,s,gg)
_(l5I,a6I)
var t7I=_n('label')
_rz(z,t7I,'class',69,e,s,gg)
var e8I=_oz(z,70,e,s,gg)
_(t7I,e8I)
_(l5I,t7I)
_(o4I,l5I)
var b9I=_n('view')
_rz(z,b9I,'class',71,e,s,gg)
var o0I=_mz(z,'switch',['bindchange',72,'checked',1,'class',2,'color',3,'data-event-opts',4],[],e,s,gg)
_(b9I,o0I)
_(o4I,b9I)
_(tSI,o4I)
}
aRI.wxXCkey=1
tSI.wxXCkey=1
_(oPI,lQI)
var xAJ=_mz(z,'swiper-item',['bindtouchend',77,'bindtouchmove',1,'bindtouchstart',2,'class',3,'data-direction',4],[],e,s,gg)
var oBJ=_n('view')
_rz(z,oBJ,'class',82,e,s,gg)
var fCJ=_n('view')
_rz(z,fCJ,'class',83,e,s,gg)
var cDJ=_v()
_(fCJ,cDJ)
if(_oz(z,84,e,s,gg)){cDJ.wxVkey=1
var cGJ=_mz(z,'view',['bindtap',85,'class',1,'data-event-opts',2],[],e,s,gg)
var oHJ=_mz(z,'image',['class',88,'src',1],[],e,s,gg)
_(cGJ,oHJ)
var lIJ=_n('view')
_rz(z,lIJ,'class',90,e,s,gg)
var aJJ=_oz(z,91,e,s,gg)
_(lIJ,aJJ)
_(cGJ,lIJ)
_(cDJ,cGJ)
}
var tKJ=_mz(z,'view',['bindtap',92,'class',1,'data-event-opts',2],[],e,s,gg)
var eLJ=_mz(z,'image',['class',95,'src',1],[],e,s,gg)
_(tKJ,eLJ)
var bMJ=_n('view')
_rz(z,bMJ,'class',97,e,s,gg)
var oNJ=_oz(z,98,e,s,gg)
_(bMJ,oNJ)
_(tKJ,bMJ)
_(fCJ,tKJ)
var xOJ=_mz(z,'view',['bindtap',99,'class',1,'data-event-opts',2],[],e,s,gg)
var oPJ=_mz(z,'image',['class',102,'src',1],[],e,s,gg)
_(xOJ,oPJ)
var fQJ=_n('view')
_rz(z,fQJ,'class',104,e,s,gg)
var cRJ=_oz(z,105,e,s,gg)
_(fQJ,cRJ)
_(xOJ,fQJ)
_(fCJ,xOJ)
var hEJ=_v()
_(fCJ,hEJ)
if(_oz(z,106,e,s,gg)){hEJ.wxVkey=1
var hSJ=_mz(z,'view',['bindtap',107,'class',1,'data-event-opts',2],[],e,s,gg)
var oTJ=_mz(z,'image',['class',110,'src',1],[],e,s,gg)
_(hSJ,oTJ)
var cUJ=_n('view')
_rz(z,cUJ,'class',112,e,s,gg)
var oVJ=_oz(z,113,e,s,gg)
_(cUJ,oVJ)
_(hSJ,cUJ)
_(hEJ,hSJ)
}
var oFJ=_v()
_(fCJ,oFJ)
if(_oz(z,114,e,s,gg)){oFJ.wxVkey=1
var lWJ=_mz(z,'view',['bindtap',115,'class',1,'data-event-opts',2],[],e,s,gg)
var aXJ=_mz(z,'image',['class',118,'src',1],[],e,s,gg)
_(lWJ,aXJ)
var tYJ=_n('view')
_rz(z,tYJ,'class',120,e,s,gg)
var eZJ=_oz(z,121,e,s,gg)
_(tYJ,eZJ)
_(lWJ,tYJ)
_(oFJ,lWJ)
}
cDJ.wxXCkey=1
hEJ.wxXCkey=1
oFJ.wxXCkey=1
_(oBJ,fCJ)
var b1J=_n('view')
_rz(z,b1J,'class',122,e,s,gg)
_(oBJ,b1J)
var o2J=_n('view')
_rz(z,o2J,'class',123,e,s,gg)
var x3J=_n('view')
_rz(z,x3J,'class',124,e,s,gg)
var o4J=_oz(z,125,e,s,gg)
_(x3J,o4J)
_(o2J,x3J)
var f5J=_n('view')
_rz(z,f5J,'class',126,e,s,gg)
var c6J=_v()
_(f5J,c6J)
var h7J=function(c9J,o8J,o0J,gg){
var aBK=_mz(z,'view',['bindtap',131,'class',1,'data-event-opts',2],[],c9J,o8J,gg)
var tCK=_oz(z,134,c9J,o8J,gg)
_(aBK,tCK)
_(o0J,aBK)
return o0J
}
c6J.wxXCkey=2
_2z(z,129,h7J,e,s,gg,c6J,'item','__i0__','value')
_(o2J,f5J)
_(oBJ,o2J)
var eDK=_n('view')
_rz(z,eDK,'class',135,e,s,gg)
var bEK=_n('view')
_rz(z,bEK,'class',136,e,s,gg)
var oFK=_oz(z,137,e,s,gg)
_(bEK,oFK)
_(eDK,bEK)
var xGK=_n('view')
_rz(z,xGK,'class',138,e,s,gg)
var oHK=_v()
_(xGK,oHK)
var fIK=function(hKK,cJK,oLK,gg){
var oNK=_mz(z,'view',['bindtap',143,'class',1,'data-event-opts',2],[],hKK,cJK,gg)
var lOK=_mz(z,'image',['class',146,'src',1],[],hKK,cJK,gg)
_(oNK,lOK)
var aPK=_oz(z,148,hKK,cJK,gg)
_(oNK,aPK)
_(oLK,oNK)
return oLK
}
oHK.wxXCkey=2
_2z(z,141,fIK,e,s,gg,oHK,'item','__i1__','text')
_(eDK,xGK)
_(oBJ,eDK)
var tQK=_n('view')
_rz(z,tQK,'class',149,e,s,gg)
var eRK=_n('view')
_rz(z,eRK,'class',150,e,s,gg)
var bSK=_oz(z,151,e,s,gg)
_(eRK,bSK)
_(tQK,eRK)
var oTK=_n('view')
_rz(z,oTK,'class',152,e,s,gg)
var xUK=_mz(z,'switch',['bindchange',153,'checked',1,'class',2,'color',3,'data-event-opts',4],[],e,s,gg)
_(oTK,xUK)
_(tQK,oTK)
_(oBJ,tQK)
var oVK=_mz(z,'view',['bindtap',158,'class',1,'data-event-opts',2],[],e,s,gg)
var fWK=_n('label')
_rz(z,fWK,'class',161,e,s,gg)
var cXK=_oz(z,162,e,s,gg)
_(fWK,cXK)
_(oVK,fWK)
var hYK=_mz(z,'image',['class',163,'src',1],[],e,s,gg)
_(oVK,hYK)
_(oBJ,oVK)
_(xAJ,oBJ)
_(oPI,xAJ)
var oZK=_mz(z,'swiper-item',['bindtouchend',165,'bindtouchmove',1,'bindtouchstart',2,'class',3,'data-direction',4],[],e,s,gg)
var c1K=_n('view')
_rz(z,c1K,'class',170,e,s,gg)
var o2K=_mz(z,'scroll-view',['class',171,'scrollY',1],[],e,s,gg)
var e6K=_n('view')
_rz(z,e6K,'class',173,e,s,gg)
var b7K=_n('view')
_rz(z,b7K,'class',174,e,s,gg)
var o8K=_oz(z,175,e,s,gg)
_(b7K,o8K)
_(e6K,b7K)
var x9K=_n('view')
_rz(z,x9K,'class',176,e,s,gg)
var o0K=_v()
_(x9K,o0K)
var fAL=function(hCL,cBL,oDL,gg){
var oFL=_mz(z,'view',['bindtap',181,'class',1,'data-event-opts',2],[],hCL,cBL,gg)
var lGL=_oz(z,184,hCL,cBL,gg)
_(oFL,lGL)
_(oDL,oFL)
return oDL
}
o0K.wxXCkey=2
_2z(z,179,fAL,e,s,gg,o0K,'item','__i2__','*this')
_(e6K,x9K)
_(o2K,e6K)
var l3K=_v()
_(o2K,l3K)
if(_oz(z,185,e,s,gg)){l3K.wxVkey=1
var aHL=_n('view')
_rz(z,aHL,'class',186,e,s,gg)
var tIL=_oz(z,187,e,s,gg)
_(aHL,tIL)
_(l3K,aHL)
}
var a4K=_v()
_(o2K,a4K)
if(_oz(z,188,e,s,gg)){a4K.wxVkey=1
var eJL=_mz(z,'scroll-view',['class',189,'scrollX',1],[],e,s,gg)
var bKL=_n('view')
_rz(z,bKL,'class',191,e,s,gg)
var oLL=_n('view')
_rz(z,oLL,'class',192,e,s,gg)
_(bKL,oLL)
var xML=_v()
_(bKL,xML)
var oNL=function(cPL,fOL,hQL,gg){
var cSL=_mz(z,'view',['bindtap',197,'class',1,'data-event-opts',2,'style',3],[],cPL,fOL,gg)
var oTL=_oz(z,201,cPL,fOL,gg)
_(cSL,oTL)
_(hQL,cSL)
return hQL
}
xML.wxXCkey=2
_2z(z,195,oNL,e,s,gg,xML,'item','index','color')
var lUL=_n('view')
_rz(z,lUL,'class',202,e,s,gg)
_(bKL,lUL)
_(eJL,bKL)
_(a4K,eJL)
}
var t5K=_v()
_(o2K,t5K)
if(_oz(z,203,e,s,gg)){t5K.wxVkey=1
var aVL=_n('view')
_rz(z,aVL,'class',204,e,s,gg)
var tWL=_mz(z,'view',['catchtap',205,'class',1,'data-event-opts',2],[],e,s,gg)
var eXL=_mz(z,'circle-check-vue',['bind:__l',208,'checked',1,'class',2,'vueId',3],[],e,s,gg)
_(tWL,eXL)
var bYL=_mz(z,'label',['class',212,'style',1],[],e,s,gg)
var oZL=_oz(z,214,e,s,gg)
_(bYL,oZL)
_(tWL,bYL)
_(aVL,tWL)
var x1L=_n('view')
_rz(z,x1L,'class',215,e,s,gg)
var o2L=_mz(z,'image',['bindtap',216,'class',1,'data-event-opts',2,'src',3],[],e,s,gg)
_(x1L,o2L)
var f3L=_n('view')
_rz(z,f3L,'class',220,e,s,gg)
var c4L=_oz(z,221,e,s,gg)
_(f3L,c4L)
_(x1L,f3L)
var h5L=_n('view')
_rz(z,h5L,'class',222,e,s,gg)
var o6L=_mz(z,'slider',['activeColor',223,'backgroundColor',1,'bindchange',2,'blockSize',3,'class',4,'data-event-opts',5,'max',6,'min',7,'showValue',8,'value',9],[],e,s,gg)
_(h5L,o6L)
_(x1L,h5L)
var c7L=_n('view')
_rz(z,c7L,'class',233,e,s,gg)
var o8L=_oz(z,234,e,s,gg)
_(c7L,o8L)
_(x1L,c7L)
var l9L=_mz(z,'image',['bindtap',235,'class',1,'data-event-opts',2,'src',3],[],e,s,gg)
_(x1L,l9L)
_(aVL,x1L)
_(t5K,aVL)
}
var a0L=_n('view')
_rz(z,a0L,'class',239,e,s,gg)
_(o2K,a0L)
var tAM=_n('view')
_rz(z,tAM,'class',240,e,s,gg)
var eBM=_n('view')
_rz(z,eBM,'class',241,e,s,gg)
var bCM=_oz(z,242,e,s,gg)
_(eBM,bCM)
_(tAM,eBM)
var oDM=_n('view')
_rz(z,oDM,'class',243,e,s,gg)
var xEM=_mz(z,'view',['catchtap',244,'class',1,'data-event-opts',2],[],e,s,gg)
var oFM=_oz(z,247,e,s,gg)
_(xEM,oFM)
_(oDM,xEM)
var fGM=_mz(z,'view',['catchtap',248,'class',1,'data-event-opts',2],[],e,s,gg)
var cHM=_oz(z,251,e,s,gg)
_(fGM,cHM)
_(oDM,fGM)
_(tAM,oDM)
_(o2K,tAM)
l3K.wxXCkey=1
a4K.wxXCkey=1
t5K.wxXCkey=1
t5K.wxXCkey=3
_(c1K,o2K)
_(oZK,c1K)
_(oPI,oZK)
_(cOI,oPI)
}
cOI.wxXCkey=1
cOI.wxXCkey=3
_(o6H,oNI)
_(o4H,o6H)
_(r,o4H)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_12";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/quote/components/mini-hq-chart/chart/SettingPopup.wxml'] = [$gwx6_XC_12, './pages/quote/components/mini-hq-chart/chart/SettingPopup.wxml'];else __wxAppCode__['pages/quote/components/mini-hq-chart/chart/SettingPopup.wxml'] = $gwx6_XC_12( './pages/quote/components/mini-hq-chart/chart/SettingPopup.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/quote/components/mini-hq-chart/chart/SettingPopup.wxss'] = setCssToHead([".",[1],"chart-setting-popup .",[1],"background-mask.",[1],"data-v-5ccb7bff{bottom:0;box-sizing:border-box;height:100%;left:0;position:fixed;right:0;top:0;width:100%;z-index:10000}\n.",[1],"chart-setting-popup .",[1],"background-mask.",[1],"in.",[1],"data-v-5ccb7bff{animation:comein-data-v-5ccb7bff .3s ease forwards}\n@keyframes comein-data-v-5ccb7bff{from{background:transparent}\nto{background:rgba(0,0,0,.4)}\n}.",[1],"chart-setting-popup .",[1],"background-mask.",[1],"out.",[1],"data-v-5ccb7bff{animation:comeout-data-v-5ccb7bff .3s ease forwards}\n@keyframes comeout-data-v-5ccb7bff{from{background:rgba(0,0,0,.4)}\nto{background:transparent}\n}.",[1],"chart-setting-popup .",[1],"popup-content.",[1],"data-v-5ccb7bff{background:#fff;border-top-left-radius:2.133vmin;border-top-right-radius:2.133vmin;bottom:0;box-shadow:0 -2.667vmin 2.667vmin 0 rgba(0,0,0,.05);box-sizing:border-box;left:0;padding-top:4.267vmin;position:fixed;width:100%;z-index:10001}\n.",[1],"chart-setting-popup .",[1],"popup-content.",[1],"up.",[1],"data-v-5ccb7bff{animation:slide-up-data-v-5ccb7bff .3s ease-out forwards;transform:translateY(100%)}\n@keyframes slide-up-data-v-5ccb7bff{from{transform:translateY(100%)}\nto{transform:translateY(0)}\n}.",[1],"chart-setting-popup .",[1],"popup-content.",[1],"down.",[1],"data-v-5ccb7bff{animation:slide-down-data-v-5ccb7bff .3s ease-in forwards;transform:translateY(0)}\n@keyframes slide-down-data-v-5ccb7bff{from{transform:translateY(0)}\nto{transform:translateY(100%)}\n}.",[1],"chart-setting-popup .",[1],"popup-content .",[1],"setting-title.",[1],"data-v-5ccb7bff{position:relative;text-align:center;width:100%}\n.",[1],"chart-setting-popup .",[1],"popup-content .",[1],"setting-title .",[1],"close-Region.",[1],"data-v-5ccb7bff{align-items:flex-start;display:inline-block;display:flex;height:8vmin;justify-content:flex-end;padding-right:4.267vmin;padding-top:4vmin;position:absolute;right:0;top:-3.2vmin;width:8vmin}\n.",[1],"chart-setting-popup .",[1],"popup-content .",[1],"setting-title .",[1],"close.",[1],"data-v-5ccb7bff{height:4.267vmin;position:absolute;width:4.267vmin}\n.",[1],"chart-setting-popup .",[1],"popup-content .",[1],"setting-title .",[1],"tech-title.",[1],"data-v-5ccb7bff{align-items:center;color:#262e40;display:flex;font-size:4.267vmin;font-weight:500;height:7.2vmin;justify-content:center;position:relative;width:100%}\n.",[1],"chart-setting-popup .",[1],"popup-content .",[1],"setting-title .",[1],"tech-title .",[1],"back-region.",[1],"data-v-5ccb7bff{align-items:center;display:flex;height:7.2vmin;left:0;padding-left:3.2vmin;position:absolute;top:0;width:7.2vmin}\n.",[1],"chart-setting-popup .",[1],"popup-content .",[1],"setting-title .",[1],"tech-title .",[1],"back-arrow.",[1],"data-v-5ccb7bff{height:4.267vmin;width:4.267vmin}\n.",[1],"chart-setting-popup .",[1],"popup-content .",[1],"setting-title .",[1],"tab-container.",[1],"data-v-5ccb7bff{align-items:flex-start;background:var(--fill-2);box-sizing:border-box;color:var(--color-midgray-1);display:flex;font-size:4.267vmin;height:7.2vmin;justify-content:flex-start;padding:0 3.2vmin;position:relative;width:100%}\n.",[1],"chart-setting-popup .",[1],"popup-content .",[1],"setting-title .",[1],"tab-container .",[1],"tab-item.",[1],"data-v-5ccb7bff{align-items:flex-start;box-sizing:border-box;display:block;display:flex;height:7.2vmin;line-height:6vmin;margin-right:8.533vmin;position:relative}\n.",[1],"chart-setting-popup .",[1],"popup-content .",[1],"setting-title .",[1],"tab-container .",[1],"tab-item.",[1],"activemini.",[1],"data-v-5ccb7bff{color:var(--color-heavygray);font-weight:500}\n.",[1],"chart-setting-popup .",[1],"popup-content .",[1],"setting-title .",[1],"tab-container .",[1],"tab-item.",[1],"activemini.",[1],"data-v-5ccb7bff:after{background-color:var(--color-red);border-radius:.533vmin;bottom:-.8vmin;box-sizing:border-box;content:\x22\x22;height:.8vmin;left:50%;position:absolute;transform:translateX(-50%);width:3.2vmin}\n.",[1],"chart-setting-popup .",[1],"popup-content .",[1],"setting-content.",[1],"data-v-5ccb7bff{box-sizing:border-box;margin:1.067vmin auto 0;padding-top:3.2vmin;width:100vmin}\n.",[1],"chart-setting-popup .",[1],"popup-content .",[1],"setting-content .",[1],"swiper-height.",[1],"data-v-5ccb7bff{height:86.667vmin}\n.",[1],"chart-setting-popup .",[1],"popup-content .",[1],"setting-content .",[1],"swiper-min-height.",[1],"data-v-5ccb7bff{height:74.667vmin}\n.",[1],"chart-setting-popup .",[1],"popup-content .",[1],"setting-content .",[1],"slide-content-one.",[1],"data-v-5ccb7bff{box-sizing:border-box;padding:0 3.2vmin}\n.",[1],"chart-setting-popup .",[1],"popup-content .",[1],"setting-content .",[1],"item-set.",[1],"data-v-5ccb7bff{align-items:center;display:flex;height:8.533vmin;justify-content:space-between;margin-bottom:3.2vmin}\n.",[1],"chart-setting-popup .",[1],"popup-content .",[1],"setting-content .",[1],"item-set.",[1],"kset.",[1],"data-v-5ccb7bff{height:8.533vmin;margin-bottom:3.2vmin;padding:0 3.2vmin}\n.",[1],"chart-setting-popup .",[1],"popup-content .",[1],"setting-content .",[1],"item-set .",[1],"item-title.",[1],"data-v-5ccb7bff{align-items:center;color:#262e40;display:flex;font-size:4.267vmin;justify-content:flex-start}\n.",[1],"chart-setting-popup .",[1],"popup-content .",[1],"setting-content .",[1],"item-set .",[1],"item-title .",[1],"time.",[1],"data-v-5ccb7bff{color:#7a8499;font-size:3.733vmin;font-weight:400;margin-left:1.6vmin}\n.",[1],"chart-setting-popup .",[1],"popup-content .",[1],"setting-content .",[1],"item-set .",[1],"right-arraw-tech.",[1],"data-v-5ccb7bff{height:3.2vmin;width:3.2vmin}\n.",[1],"chart-setting-popup .",[1],"popup-content .",[1],"setting-content .",[1],"item-set .",[1],"set-switch.",[1],"data-v-5ccb7bff{height:6.4vmin;width:10.667vmin}\n.",[1],"chart-setting-popup .",[1],"popup-content .",[1],"setting-content .",[1],"item-set .",[1],"set-switch .",[1],"swicth-default.",[1],"data-v-5ccb7bff{transform:scale(.8);transform-origin:left top}\n.",[1],"chart-setting-popup .",[1],"popup-content .",[1],"setting-content .",[1],"item-set .",[1],"fuquan.",[1],"data-v-5ccb7bff{align-items:center;display:flex;justify-content:flex-end;width:52.267vmin}\n.",[1],"chart-setting-popup .",[1],"popup-content .",[1],"setting-content .",[1],"item-set .",[1],"fuquan .",[1],"fq-tag.",[1],"data-v-5ccb7bff{align-items:center;background:#fff;border:.2vmin solid #dcdfe6;border-radius:1.067vmin;color:#475166;display:flex;font-size:3.2vmin;height:8.533vmin;justify-content:center;margin-left:2.133vmin;width:16vmin}\n.",[1],"chart-setting-popup .",[1],"popup-content .",[1],"setting-content .",[1],"item-set .",[1],"fuquan .",[1],"fq-tag.",[1],"active.",[1],"data-v-5ccb7bff{background:rgba(230,53,53,.08);border:.2vmin solid rgba(230,53,53,.4);color:#e63535;font-weight:500}\n.",[1],"chart-setting-popup .",[1],"popup-content .",[1],"setting-content .",[1],"item-set .",[1],"fuquan .",[1],"fq-tag.",[1],"data-v-5ccb7bff:first-child{margin-left:0}\n.",[1],"chart-setting-popup .",[1],"popup-content .",[1],"setting-content .",[1],"item-set .",[1],"k-style.",[1],"data-v-5ccb7bff{align-items:center;display:flex;justify-content:space-between;width:52.267vmin}\n.",[1],"chart-setting-popup .",[1],"popup-content .",[1],"setting-content .",[1],"item-set .",[1],"k-style .",[1],"ks-item.",[1],"data-v-5ccb7bff{align-items:center;background:#fff;border:.2vmin solid #dcdfe6;border-radius:1.067vmin;color:#475166;display:flex;font-size:3.2vmin;height:8.533vmin;justify-content:center;width:25.067vmin}\n.",[1],"chart-setting-popup .",[1],"popup-content .",[1],"setting-content .",[1],"item-set .",[1],"k-style .",[1],"ks-item.",[1],"active.",[1],"data-v-5ccb7bff{background:rgba(230,53,53,.08);border:.2vmin solid rgba(230,53,53,.4);color:#e63535;font-weight:500}\n.",[1],"chart-setting-popup .",[1],"popup-content .",[1],"setting-content .",[1],"item-set .",[1],"k-style .",[1],"ks-item .",[1],"k-icon.",[1],"data-v-5ccb7bff{height:4.267vmin;margin-right:1.067vmin;width:4.267vmin}\n.",[1],"chart-setting-popup .",[1],"popup-content .",[1],"setting-content .",[1],"item-set.",[1],"data-v-5ccb7bff:last-child{margin-bottom:0}\n.",[1],"chart-setting-popup .",[1],"popup-content .",[1],"setting-content .",[1],"item-first-line.",[1],"data-v-5ccb7bff{align-items:center;box-sizing:border-box;display:flex;flex-wrap:wrap;justify-content:flex-start;padding:0 3.2vmin;width:100%}\n.",[1],"chart-setting-popup .",[1],"popup-content .",[1],"setting-content .",[1],"item-first-line .",[1],"switch-item-gt.",[1],"data-v-5ccb7bff{align-items:center;background:#f5f6fa;border-radius:1.067vmin;display:flex;flex-direction:column;font-size:3.2vmin;height:13.6vmin;justify-content:center;margin-bottom:2.133vmin;width:29.733vmin}\n.",[1],"chart-setting-popup .",[1],"popup-content .",[1],"setting-content .",[1],"item-first-line .",[1],"switch-item-gt .",[1],"icon-img.",[1],"data-v-5ccb7bff{height:5.333vmin;margin-bottom:.533vmin;width:5.333vmin}\n.",[1],"chart-setting-popup .",[1],"popup-content .",[1],"setting-content .",[1],"item-first-line .",[1],"switch-item-gt .",[1],"big-icon-text.",[1],"data-v-5ccb7bff{align-items:center;color:#262e40;display:flex;height:4.533vmin}\n.",[1],"chart-setting-popup .",[1],"popup-content .",[1],"setting-content .",[1],"item-first-line .",[1],"switch-item-gt.",[1],"data-v-5ccb7bff:nth-child(2),.",[1],"chart-setting-popup .",[1],"popup-content .",[1],"setting-content .",[1],"item-first-line .",[1],"switch-item-gt.",[1],"data-v-5ccb7bff:nth-child(5){margin-left:2.133vmin;margin-right:2.133vmin}\n.",[1],"chart-setting-popup .",[1],"popup-content .",[1],"setting-content .",[1],"item-first-line .",[1],"gt-active.",[1],"data-v-5ccb7bff{background:#fceded}\n.",[1],"chart-setting-popup .",[1],"popup-content .",[1],"setting-content .",[1],"item-first-line .",[1],"gt-active .",[1],"big-icon-text.",[1],"data-v-5ccb7bff{align-items:center;color:#e63535;display:flex;font-size:3.2vmin;font-weight:500;height:4.533vmin}\n.",[1],"chart-setting-popup .",[1],"popup-content .",[1],"setting-content .",[1],"split-line.",[1],"data-v-5ccb7bff{background:#e9ebf0;height:.133vmin;margin:1.067vmin 3.2vmin 3.2vmin}\n.",[1],"chart-setting-popup .",[1],"popup-content .",[1],"setting-content .",[1],"split-line-two.",[1],"data-v-5ccb7bff{background:#e9ebf0;height:.133vmin;margin:4.267vmin 3.2vmin 3.2vmin}\n.",[1],"chart-setting-popup .",[1],"popup-content .",[1],"avarage-line-title.",[1],"data-v-5ccb7bff{align-items:center;box-sizing:border-box;color:#7a8499;display:flex;font-size:3.2vmin;font-weight:400;height:3.733vmin;margin-top:3.2vmin;padding:0 3.2vmin}\n.",[1],"chart-setting-popup .",[1],"popup-content .",[1],"scroll-ma.",[1],"data-v-5ccb7bff{box-sizing:border-box;height:8.8vmin;margin-top:3.2vmin;overflow-y:auto;width:100%}\n.",[1],"chart-setting-popup .",[1],"popup-content .",[1],"scroll-ma .",[1],"avarage-line-choice.",[1],"data-v-5ccb7bff{align-items:center;box-sizing:border-box;display:flex;flex-direction:row;flex-wrap:nowrap;white-space:nowrap;width:100%}\n.",[1],"chart-setting-popup .",[1],"popup-content .",[1],"scroll-ma .",[1],"avarage-line-choice .",[1],"spaceStart.",[1],"data-v-5ccb7bff{flex-shrink:0;height:8.8vmin;width:3.2vmin}\n.",[1],"chart-setting-popup .",[1],"popup-content .",[1],"scroll-ma .",[1],"avarage-line-choice .",[1],"spaceEnd.",[1],"data-v-5ccb7bff{flex-shrink:0;height:8.533vmin;width:1.067vmin}\n.",[1],"chart-setting-popup .",[1],"popup-content .",[1],"scroll-ma .",[1],"avarage-line-choice .",[1],"ma-item.",[1],"data-v-5ccb7bff{align-items:center;border:.2vmin solid #dcdfe6;border-radius:1.067vmin;box-sizing:border-box;display:flex;flex-shrink:0;font-size:3.2vmin;font-weight:400;height:8.533vmin;justify-content:center;margin-right:2.133vmin;position:relative;width:14.933vmin}\n.",[1],"chart-setting-popup .",[1],"popup-content .",[1],"scroll-ma .",[1],"avarage-line-choice .",[1],"ma-item.",[1],"choose.",[1],"data-v-5ccb7bff{border-width:.2vmin;font-weight:500}\n.",[1],"chart-setting-popup .",[1],"popup-content .",[1],"indicator-outer.",[1],"data-v-5ccb7bff{margin:0 3.2vmin}\n.",[1],"chart-setting-popup .",[1],"popup-content .",[1],"indicator-outer .",[1],"indicator-title.",[1],"data-v-5ccb7bff{color:#262e40;font-size:4.267vmin;margin-bottom:3.2vmin}\n.",[1],"chart-setting-popup .",[1],"popup-content .",[1],"indicator-outer .",[1],"main-indicator.",[1],"data-v-5ccb7bff{box-sizing:border-box;display:flex;flex-direction:row;flex-wrap:wrap;height:19.2vmin;justify-content:flex-start}\n.",[1],"chart-setting-popup .",[1],"popup-content .",[1],"indicator-outer .",[1],"main-indicator .",[1],"indicator-item.",[1],"data-v-5ccb7bff{align-items:center;background:#fff;border:.2vmin solid #dcdfe6;border-radius:1.067vmin;box-sizing:border-box;color:#475166;display:flex;flex-shrink:0;font-size:3.2vmin;height:64x;justify-content:center;margin-bottom:2.133vmin;margin-right:2.133vmin;width:29.733vmin}\n.",[1],"chart-setting-popup .",[1],"popup-content .",[1],"indicator-outer .",[1],"main-indicator .",[1],"indicator-item.",[1],"active.",[1],"data-v-5ccb7bff{background:rgba(230,53,53,.08);border:.2vmin solid rgba(230,53,53,.4);color:#e63535;font-weight:500}\n.",[1],"chart-setting-popup .",[1],"popup-content .",[1],"indicator-outer .",[1],"main-indicator .",[1],"indicator-item.",[1],"data-v-5ccb7bff:nth-child(3){margin-right:0}\n.",[1],"chart-setting-popup .",[1],"popup-content .",[1],"indicator-outer .",[1],"main-indicator .",[1],"indicator-item.",[1],"data-v-5ccb7bff:nth-child(4),.",[1],"chart-setting-popup .",[1],"popup-content .",[1],"indicator-outer .",[1],"main-indicator .",[1],"indicator-item.",[1],"data-v-5ccb7bff:nth-child(5){margin-bottom:0}\n.",[1],"chart-setting-popup .",[1],"popup-content .",[1],"ma-count.",[1],"data-v-5ccb7bff{align-items:center;box-sizing:border-box;display:flex;height:6.4vmin;justify-content:space-between;margin-top:4.267vmin;padding:0 3.2vmin}\n.",[1],"chart-setting-popup .",[1],"popup-content .",[1],"ma-count .",[1],"check-outer.",[1],"data-v-5ccb7bff{align-items:center;box-sizing:border-box;color:#262e40;display:flex;font-size:3.733vmin;height:5.867vmin;justify-content:flex-start;margin-right:3.2vmin;width:14.4vmin}\n.",[1],"chart-setting-popup .",[1],"popup-content .",[1],"ma-count .",[1],"slide-outer.",[1],"data-v-5ccb7bff{align-items:center;box-sizing:border-box;display:flex;height:6.4vmin;justify-content:space-between;width:76vmin}\n.",[1],"chart-setting-popup .",[1],"popup-content .",[1],"ma-count .",[1],"slide-outer .",[1],"reduce.",[1],"data-v-5ccb7bff{flex-shrink:0;height:6.4vmin;margin-right:2.133vmin;width:6.4vmin}\n.",[1],"chart-setting-popup .",[1],"popup-content .",[1],"ma-count .",[1],"slide-outer .",[1],"min.",[1],"data-v-5ccb7bff{box-sizing:border-box;color:#98a0b3;font-size:3.733vmin;margin-right:2.133vmin}\n.",[1],"chart-setting-popup .",[1],"popup-content .",[1],"ma-count .",[1],"slide-outer .",[1],"slide-count.",[1],"data-v-5ccb7bff{align-items:center;display:flex;height:6.4vmin;justify-content:center;width:44.933vmin}\n.",[1],"chart-setting-popup .",[1],"popup-content .",[1],"ma-count .",[1],"slide-outer .",[1],"slide-count .",[1],"slide-set.",[1],"data-v-5ccb7bff{transform:scale(1.24);transform-origin:center;width:100%}\n.",[1],"chart-setting-popup .",[1],"popup-content .",[1],"ma-count .",[1],"slide-outer .",[1],"max.",[1],"data-v-5ccb7bff{box-sizing:border-box;color:#98a0b3;font-size:3.733vmin;margin-left:1.867vmin}\n.",[1],"chart-setting-popup .",[1],"popup-content .",[1],"ma-count .",[1],"slide-outer .",[1],"add.",[1],"data-v-5ccb7bff{flex-shrink:0;height:6.4vmin;margin-left:2.133vmin;width:6.4vmin}\n.",[1],"chart-setting-popup .",[1],"popup-content .",[1],"side-pic.",[1],"data-v-5ccb7bff{align-items:center;color:#262e40;display:flex;font-size:4.267vmin;justify-content:space-between;margin-top:4.267vmin;min-height:8.533vmin;padding:0 3.2vmin env(safe-area-inset-bottom)}\n.",[1],"chart-setting-popup .",[1],"popup-content .",[1],"count-choice.",[1],"data-v-5ccb7bff{display:flex;justify-content:space-between;width:34.133vmin}\n.",[1],"chart-setting-popup .",[1],"popup-content .",[1],"count-choice .",[1],"gene.",[1],"data-v-5ccb7bff{align-items:center;border:.2vmin solid #dcdfe6;border-radius:1.067vmin;color:#475166;display:flex;font-size:3.2vmin;height:8.533vmin;justify-content:center;width:16vmin}\n.",[1],"chart-setting-popup .",[1],"popup-content .",[1],"count-choice .",[1],"gene.",[1],"active.",[1],"data-v-5ccb7bff{background:rgba(230,53,53,.08);border:.2vmin solid rgba(230,53,53,.4);color:#e63535;font-weight:500}\n.",[1],"chart-setting-popup .",[1],"popup-content .",[1],"scroll-tech-high.",[1],"data-v-5ccb7bff{box-sizing:border-box;height:86.667vmin}\n.",[1],"chart-setting-popup .",[1],"popup-content .",[1],"scroll-tech-low.",[1],"data-v-5ccb7bff{box-sizing:border-box;height:74.667vmin}\n",],undefined,{path:"./pages/quote/components/mini-hq-chart/chart/SettingPopup.wxss"});
}$gwx6_XC_13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_13 || [];
function gz$gwx6_XC_13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_13_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_13_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[4],[[5],[[5],[[5],[[5],[1,'_div']],[1,'data-v-1ccbb172']],[1,'kline-bar']],[[2,'?:'],[[7],[3,'landscape']],[1,'kline-bar-mp'],[1,'']]]])
Z([3,'block _div data-v-1ccbb172'])
Z([3,'content _span data-v-1ccbb172'])
Z([a,[[6],[[7],[3,'formatData']],[3,'time']]])
Z(z[1])
Z([3,'开'])
Z(z[2])
Z([a,[[6],[[7],[3,'formatData']],[3,'jkj']]])
Z(z[1])
Z([3,'收'])
Z(z[2])
Z([a,[[6],[[7],[3,'formatData']],[3,'dqj']]])
Z(z[1])
Z([3,'幅'])
Z([[4],[[5],[[5],[[5],[[5],[1,'content']],[1,'_span']],[1,'data-v-1ccbb172']],[[6],[[7],[3,'formatData']],[3,'zdfClass']]]])
Z([a,[[6],[[7],[3,'formatData']],[3,'zdf']]])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_13_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_13_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_13=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_13=true;
var x=['./pages/quote/components/mini-hq-chart/components/KlineBar.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_13_1()
var oJM=_n('view')
_rz(z,oJM,'class',0,e,s,gg)
var cKM=_n('view')
_rz(z,cKM,'class',1,e,s,gg)
var oLM=_n('label')
_rz(z,oLM,'class',2,e,s,gg)
var lMM=_oz(z,3,e,s,gg)
_(oLM,lMM)
_(cKM,oLM)
_(oJM,cKM)
var aNM=_n('view')
_rz(z,aNM,'class',4,e,s,gg)
var tOM=_oz(z,5,e,s,gg)
_(aNM,tOM)
var ePM=_n('label')
_rz(z,ePM,'class',6,e,s,gg)
var bQM=_oz(z,7,e,s,gg)
_(ePM,bQM)
_(aNM,ePM)
_(oJM,aNM)
var oRM=_n('view')
_rz(z,oRM,'class',8,e,s,gg)
var xSM=_oz(z,9,e,s,gg)
_(oRM,xSM)
var oTM=_n('label')
_rz(z,oTM,'class',10,e,s,gg)
var fUM=_oz(z,11,e,s,gg)
_(oTM,fUM)
_(oRM,oTM)
_(oJM,oRM)
var cVM=_n('view')
_rz(z,cVM,'class',12,e,s,gg)
var hWM=_oz(z,13,e,s,gg)
_(cVM,hWM)
var oXM=_n('label')
_rz(z,oXM,'class',14,e,s,gg)
var cYM=_oz(z,15,e,s,gg)
_(oXM,cYM)
_(cVM,oXM)
_(oJM,cVM)
_(r,oJM)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_13";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/quote/components/mini-hq-chart/components/KlineBar.wxml'] = [$gwx6_XC_13, './pages/quote/components/mini-hq-chart/components/KlineBar.wxml'];else __wxAppCode__['pages/quote/components/mini-hq-chart/components/KlineBar.wxml'] = $gwx6_XC_13( './pages/quote/components/mini-hq-chart/components/KlineBar.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/quote/components/mini-hq-chart/components/KlineBar.wxss'] = setCssToHead([".",[1],"color-equal.",[1],"data-v-1ccbb172{color:var(--color-gray)!important}\n.",[1],"color-rise.",[1],"data-v-1ccbb172{color:var(--color-rise)!important}\n.",[1],"color-drop.",[1],"data-v-1ccbb172{color:var(--color-drop)!important}\n.",[1],"kline-bar.",[1],"data-v-1ccbb172{align-items:center;background-color:#f5f6fa;border-radius:.533vmin;box-sizing:border-box;display:flex;font-size:3.2vmin;height:100%;justify-content:flex-start;padding:1.067vmin 2.133vmin;white-space:nowrap;width:100%}\n.",[1],"kline-bar .",[1],"block.",[1],"data-v-1ccbb172{align-items:center;color:#7a8499;display:flex;justify-content:flex-start;margin-right:4.267vmin;width:20%}\n.",[1],"kline-bar .",[1],"block.",[1],"data-v-1ccbb172:first-child{width:30%}\n.",[1],"kline-bar .",[1],"block .",[1],"corner.",[1],"data-v-1ccbb172{font-size:2.4vmin;margin-top:-.667vmin}\n.",[1],"kline-bar .",[1],"block .",[1],"content.",[1],"data-v-1ccbb172{color:var(--color-heavygray);font-weight:500;margin-left:1.333vmin}\n.",[1],"kline-bar.",[1],"kline-bar-mp.",[1],"data-v-1ccbb172{font-size:3.2vmin;padding:1.067vmin 2.133vmin}\n.",[1],"kline-bar.",[1],"kline-bar-mp .",[1],"block.",[1],"data-v-1ccbb172{margin-right:0;width:15%}\n.",[1],"kline-bar.",[1],"kline-bar-mp .",[1],"block.",[1],"data-v-1ccbb172:first-child{width:20%}\n",],undefined,{path:"./pages/quote/components/mini-hq-chart/components/KlineBar.wxss"});
}$gwx6_XC_14=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_14 || [];
function gz$gwx6_XC_14_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_14_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_14_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_14_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[4],[[5],[[5],[[5],[[5],[1,'_div']],[1,'data-v-fd53379c']],[1,'mins-bar']],[[2,'?:'],[[7],[3,'landscape']],[1,'mins-bar-mp'],[1,'']]]])
Z([[6],[[7],[3,'formatData']],[3,'auction']])
Z([3,'data-v-fd53379c'])
Z([3,'auction-time _div data-v-fd53379c'])
Z([a,[[6],[[7],[3,'formatData']],[3,'time']]])
Z([3,'auction-text-main-p _div data-v-fd53379c'])
Z([3,'价'])
Z([3,'auction-text-right _span data-v-fd53379c'])
Z([3,'竞'])
Z([3,'auction-price-count _div data-v-fd53379c'])
Z([a,[[6],[[7],[3,'formatData']],[3,'price']]])
Z([3,'auction-zdf _div data-v-fd53379c'])
Z([3,'幅'])
Z([[4],[[5],[[5],[[5],[[5],[1,'_span']],[1,'data-v-fd53379c']],[1,'auction-zdf-count']],[[6],[[7],[3,'formatData']],[3,'zdClass']]]])
Z([a,[[6],[[7],[3,'formatData']],[3,'zdf']]])
Z([3,'auction-text-main-l _div data-v-fd53379c'])
Z([3,'量'])
Z(z[7])
Z([3,'匹配'])
Z(z[9])
Z([a,[[6],[[7],[3,'formatData']],[3,'volumeMatch']]])
Z(z[15])
Z(z[16])
Z(z[7])
Z([3,'未配'])
Z(z[9])
Z([a,[[6],[[7],[3,'formatData']],[3,'volumeUnmatch']]])
Z(z[2])
Z([3,'block _div data-v-fd53379c'])
Z([a,z[4][1]])
Z(z[28])
Z(z[6])
Z([3,'content _span data-v-fd53379c'])
Z([a,z[10][1]])
Z(z[28])
Z(z[12])
Z([[4],[[5],[[5],[[5],[[5],[1,'content']],[1,'_span']],[1,'data-v-fd53379c']],[[6],[[7],[3,'formatData']],[3,'zdClass']]]])
Z([a,z[14][1]])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_14_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_14_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_14=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_14=true;
var x=['./pages/quote/components/mini-hq-chart/components/MinsBar.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_14_1()
var l1M=_n('view')
_rz(z,l1M,'class',0,e,s,gg)
var a2M=_v()
_(l1M,a2M)
if(_oz(z,1,e,s,gg)){a2M.wxVkey=1
var t3M=_n('view')
_rz(z,t3M,'class',3,e,s,gg)
var e4M=_oz(z,4,e,s,gg)
_(t3M,e4M)
_(a2M,t3M)
var b5M=_n('view')
_rz(z,b5M,'class',5,e,s,gg)
var o6M=_oz(z,6,e,s,gg)
_(b5M,o6M)
var x7M=_n('label')
_rz(z,x7M,'class',7,e,s,gg)
var o8M=_oz(z,8,e,s,gg)
_(x7M,o8M)
_(b5M,x7M)
_(a2M,b5M)
var f9M=_n('view')
_rz(z,f9M,'class',9,e,s,gg)
var c0M=_oz(z,10,e,s,gg)
_(f9M,c0M)
_(a2M,f9M)
var hAN=_n('view')
_rz(z,hAN,'class',11,e,s,gg)
var oBN=_oz(z,12,e,s,gg)
_(hAN,oBN)
var cCN=_n('label')
_rz(z,cCN,'class',13,e,s,gg)
var oDN=_oz(z,14,e,s,gg)
_(cCN,oDN)
_(hAN,cCN)
_(a2M,hAN)
var lEN=_n('view')
_rz(z,lEN,'class',15,e,s,gg)
var aFN=_oz(z,16,e,s,gg)
_(lEN,aFN)
var tGN=_n('label')
_rz(z,tGN,'class',17,e,s,gg)
var eHN=_oz(z,18,e,s,gg)
_(tGN,eHN)
_(lEN,tGN)
_(a2M,lEN)
var bIN=_n('view')
_rz(z,bIN,'class',19,e,s,gg)
var oJN=_oz(z,20,e,s,gg)
_(bIN,oJN)
_(a2M,bIN)
var xKN=_n('view')
_rz(z,xKN,'class',21,e,s,gg)
var oLN=_oz(z,22,e,s,gg)
_(xKN,oLN)
var fMN=_n('label')
_rz(z,fMN,'class',23,e,s,gg)
var cNN=_oz(z,24,e,s,gg)
_(fMN,cNN)
_(xKN,fMN)
_(a2M,xKN)
var hON=_n('view')
_rz(z,hON,'class',25,e,s,gg)
var oPN=_oz(z,26,e,s,gg)
_(hON,oPN)
_(a2M,hON)
}
else{a2M.wxVkey=2
var cQN=_n('view')
_rz(z,cQN,'class',28,e,s,gg)
var oRN=_oz(z,29,e,s,gg)
_(cQN,oRN)
_(a2M,cQN)
var lSN=_n('view')
_rz(z,lSN,'class',30,e,s,gg)
var aTN=_oz(z,31,e,s,gg)
_(lSN,aTN)
var tUN=_n('label')
_rz(z,tUN,'class',32,e,s,gg)
var eVN=_oz(z,33,e,s,gg)
_(tUN,eVN)
_(lSN,tUN)
_(a2M,lSN)
var bWN=_n('view')
_rz(z,bWN,'class',34,e,s,gg)
var oXN=_oz(z,35,e,s,gg)
_(bWN,oXN)
var xYN=_n('label')
_rz(z,xYN,'class',36,e,s,gg)
var oZN=_oz(z,37,e,s,gg)
_(xYN,oZN)
_(bWN,xYN)
_(a2M,bWN)
}
a2M.wxXCkey=1
_(r,l1M)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_14";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_14();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/quote/components/mini-hq-chart/components/MinsBar.wxml'] = [$gwx6_XC_14, './pages/quote/components/mini-hq-chart/components/MinsBar.wxml'];else __wxAppCode__['pages/quote/components/mini-hq-chart/components/MinsBar.wxml'] = $gwx6_XC_14( './pages/quote/components/mini-hq-chart/components/MinsBar.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/quote/components/mini-hq-chart/components/MinsBar.wxss'] = setCssToHead([".",[1],"color-equal.",[1],"data-v-fd53379c{color:var(--color-gray)!important}\n.",[1],"color-rise.",[1],"data-v-fd53379c{color:var(--color-rise)!important}\n.",[1],"color-drop.",[1],"data-v-fd53379c{color:var(--color-drop)!important}\n.",[1],"mins-bar.",[1],"data-v-fd53379c{align-items:center;background-color:#f5f6fa;border-radius:.533vmin;box-sizing:border-box;display:flex;font-size:3.2vmin;height:100%;justify-content:flex-start;padding:1.067vmin 2.133vmin;white-space:nowrap;width:100%}\n.",[1],"mins-bar .",[1],"block.",[1],"data-v-fd53379c{align-items:center;color:var(--color-gray);display:flex;width:25%}\n.",[1],"mins-bar .",[1],"block.",[1],"data-v-fd53379c:first-child{color:var(--color-heavygray);font-weight:500;width:18%}\n.",[1],"mins-bar .",[1],"block .",[1],"corner.",[1],"data-v-fd53379c{font-size:2.4vmin;margin-top:-.667vmin}\n.",[1],"mins-bar .",[1],"block .",[1],"content.",[1],"data-v-fd53379c{color:var(--color-heavygray);font-weight:500;margin-left:1.333vmin}\n.",[1],"mins-bar.",[1],"mins-bar-mp.",[1],"data-v-fd53379c{font-size:3.2vmin;padding:1.067vmin 2.133vmin;top:-9.6vmin}\n.",[1],"mins-bar.",[1],"mins-bar-mp .",[1],"block.",[1],"data-v-fd53379c{width:15%}\n.",[1],"mins-bar.",[1],"mins-bar-mp .",[1],"block.",[1],"data-v-fd53379c:first-child{width:12%}\n.",[1],"mins-bar .",[1],"auction-time.",[1],"data-v-fd53379c{color:#262e40;font-weight:500;margin-right:2.133vmin}\n.",[1],"mins-bar .",[1],"auction-text-main-p.",[1],"data-v-fd53379c,.",[1],"mins-bar .",[1],"auction-time.",[1],"data-v-fd53379c{align-items:center;display:flex;font-size:3.2vmin;height:4.533vmin;justify-content:space-between}\n.",[1],"mins-bar .",[1],"auction-text-main-p.",[1],"data-v-fd53379c{color:#7a8499;flex-shrink:0;font-weight:400;margin-right:1.067vmin;position:relative;width:5.333vmin}\n.",[1],"mins-bar .",[1],"auction-text-main-p .",[1],"auction-text-right.",[1],"data-v-fd53379c{color:#7a8499;font-size:2.133vmin;position:absolute;right:0;top:0}\n.",[1],"mins-bar .",[1],"auction-price-count.",[1],"data-v-fd53379c{color:#262e40;font-weight:500}\n.",[1],"mins-bar .",[1],"auction-price-count.",[1],"data-v-fd53379c,.",[1],"mins-bar .",[1],"auction-zdf.",[1],"data-v-fd53379c{align-items:center;display:flex;font-size:3.2vmin;height:4.533vmin;justify-content:space-between;margin-right:2.133vmin}\n.",[1],"mins-bar .",[1],"auction-zdf.",[1],"data-v-fd53379c{color:#7a8499;font-weight:400}\n.",[1],"mins-bar .",[1],"auction-zdf .",[1],"auction-zdf-count.",[1],"data-v-fd53379c{font-weight:500;margin-left:1.067vmin}\n.",[1],"mins-bar .",[1],"auction-text-main-l.",[1],"data-v-fd53379c{align-items:center;color:#7a8499;display:flex;flex-shrink:0;font-size:3.2vmin;height:4.533vmin;justify-content:space-between;margin-right:1.067vmin;position:relative;width:7.467vmin}\n.",[1],"mins-bar .",[1],"auction-text-main-l .",[1],"auction-text-right.",[1],"data-v-fd53379c{font-size:2.133vmin;position:absolute;right:0;top:0}\n",],undefined,{path:"./pages/quote/components/mini-hq-chart/components/MinsBar.wxss"});
}$gwx6_XC_15=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_15 || [];
function gz$gwx6_XC_15_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_15_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_15_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_15_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'empty-chart-content _div data-v-178c9658'])
Z([3,'empty-content-inner _div data-v-178c9658'])
Z([3,'empty-content-media _div data-v-178c9658'])
Z([3,'sp-line _span data-v-178c9658'])
Z([3,'empty-content-text _div data-v-178c9658'])
Z([a,[[2,'+'],[[2,'+'],[1,''],[[7],[3,'tipText']]],[1,'']]])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_15_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_15_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_15=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_15=true;
var x=['./pages/quote/components/mini-hq-chart/components/NoData.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_15_1()
var c2N=_n('view')
_rz(z,c2N,'class',0,e,s,gg)
var h3N=_n('view')
_rz(z,h3N,'class',1,e,s,gg)
var o4N=_n('view')
_rz(z,o4N,'class',2,e,s,gg)
var c5N=_n('label')
_rz(z,c5N,'class',3,e,s,gg)
_(o4N,c5N)
_(h3N,o4N)
var o6N=_n('view')
_rz(z,o6N,'class',4,e,s,gg)
var l7N=_oz(z,5,e,s,gg)
_(o6N,l7N)
_(h3N,o6N)
_(c2N,h3N)
_(r,c2N)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_15";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_15();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/quote/components/mini-hq-chart/components/NoData.wxml'] = [$gwx6_XC_15, './pages/quote/components/mini-hq-chart/components/NoData.wxml'];else __wxAppCode__['pages/quote/components/mini-hq-chart/components/NoData.wxml'] = $gwx6_XC_15( './pages/quote/components/mini-hq-chart/components/NoData.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/quote/components/mini-hq-chart/components/NoData.wxss'] = setCssToHead([".",[1],"empty-chart-content.",[1],"data-v-178c9658{align-items:center;border-bottom:.133vmin solid #e9ebf0;border-top:.133vmin solid #e9ebf0;display:flex;height:100%;justify-content:center;width:100%}\n.",[1],"empty-chart-content .",[1],"empty-content-inner.",[1],"data-v-178c9658{align-items:center;background-color:#f5f6fa;border:.133vmin solid #dcdfe6;border-radius:1.067vmin;color:#7a8499;display:flex;font-size:3.733vmin;justify-content:space-around;padding:2.667vmin 6.4vmin;text-align:center}\n.",[1],"empty-chart-content .",[1],"empty-content-inner .",[1],"empty-content-media.",[1],"data-v-178c9658{align-items:center;border:.533vmin solid #98a0b3;border-radius:50%;display:flex;height:3.2vmin;justify-content:space-around;margin-right:1.6vmin;width:3.2vmin}\n.",[1],"empty-chart-content .",[1],"empty-content-inner .",[1],"empty-content-media .",[1],"sp-line.",[1],"data-v-178c9658{background-color:#98a0b3;border:.267vmin solid #98a0b3;height:0;transform:rotate(-45deg);width:3.2vmin}\n",],undefined,{path:"./pages/quote/components/mini-hq-chart/components/NoData.wxss"});
}$gwx6_XC_16=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_16 || [];
function gz$gwx6_XC_16_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_16_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_16_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_16_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'__e'])
Z(z[0])
Z([[4],[[5],[[5],[[5],[[5],[1,'mask-wrapper']],[1,'_div']],[1,'data-v-103a93df']],[[2,'?:'],[[2,'==='],[[7],[3,'skin']],[1,'dark']],[1,'skin-dark'],[1,'']]]])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'touchmove']],[[4],[[5],[[4],[[5],[[5],[1,'e0']],[[4],[[5],[1,'$event']]]]]]]]]],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e1']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([[2,'!'],[[6],[[7],[3,'popup']],[3,'show']]])
Z([[2,'+'],[[2,'+'],[1,'opacity:'],[[2,'?:'],[[6],[[7],[3,'popup']],[3,'ready']],[1,1],[1,0]]],[1,';']])
Z(z[0])
Z([[4],[[5],[[5],[[5],[[5],[[5],[1,'popup-wrapper']],[1,'_div']],[1,'data-v-103a93df']],[1,'vue-ref']],[[2,'?:'],[[7],[3,'landscape']],[1,'popup-wrapper-landscape'],[1,'']]]])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e2']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'popup'])
Z(z[9])
Z([[2,'+'],[[2,'+'],[[2,'+'],[1,'top:'],[[2,'+'],[[6],[[7],[3,'popup']],[3,'top']],[1,'px']]],[1,';']],[[2,'+'],[[2,'+'],[1,'left:'],[[2,'+'],[[6],[[7],[3,'popup']],[3,'left']],[1,'px']]],[1,';']]])
Z([[4],[[5],[[5],[[5],[[5],[1,'triangle-up']],[1,'_img']],[1,'data-v-103a93df']],[[2,'?:'],[[2,'==='],[[7],[3,'type']],[1,'more']],[1,'triangle-right'],[1,'triangle-left']]]])
Z([[2,'!'],[[6],[[7],[3,'popup']],[3,'flip']]])
Z([[7],[3,'arrowImage']])
Z([[4],[[5],[[5],[[5],[[5],[1,'option-wrapper']],[1,'data-v-103a93df']],[1,'vue-ref']],[[7],[3,'optionClass']]]])
Z([3,'popupScroll'])
Z([1,true])
Z([[2,'+'],[[2,'+'],[[2,'+'],[1,'max-height:'],[[6],[[7],[3,'popup']],[3,'optionMaxHeight']]],[1,';']],[[2,'+'],[[2,'+'],[1,'background:'],[1,'#fff']],[1,';']]])
Z([[4],[[5],[[5],[[5],[1,'_div']],[1,'data-v-103a93df']],[[2,'?:'],[[6],[[7],[3,'popup']],[3,'flip']],[1,'flip'],[1,'']]]])
Z([3,'__i0__'])
Z([3,'item'])
Z([[7],[3,'indicators']])
Z([3,'key'])
Z(z[0])
Z([[4],[[5],[[5],[[5],[[5],[1,'item']],[1,'_div']],[1,'data-v-103a93df']],[[2,'?:'],[[2,'==='],[[7],[3,'indicator']],[[6],[[7],[3,'item']],[3,'key']]],[1,'item-selected'],[1,'']]]])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e3']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([[8],'item',[[7],[3,'item']]])
Z([a,[[6],[[7],[3,'item']],[3,'value']]])
Z([3,'seperate-line _div data-v-103a93df'])
Z([[4],[[5],[[5],[[5],[[5],[1,'triangle-down']],[1,'_img']],[1,'data-v-103a93df']],[[2,'?:'],[[2,'==='],[[7],[3,'type']],[1,'more']],[1,'triangle-right'],[1,'triangle-left']]]])
Z([[2,'!'],[[2,'!'],[[6],[[7],[3,'popup']],[3,'flip']]]])
Z(z[14])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_16_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_16_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_16=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_16=true;
var x=['./pages/quote/components/mini-hq-chart/components/Selector.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_16_1()
var t9N=_mz(z,'view',['bindtap',0,'catchtouchmove',1,'class',1,'data-event-opts',2,'hidden',3,'style',4],[],e,s,gg)
var e0N=_mz(z,'view',['catchtap',6,'class',1,'data-event-opts',2,'data-ref',3,'id',4,'style',5],[],e,s,gg)
var bAO=_mz(z,'image',['class',12,'hidden',1,'src',2],[],e,s,gg)
_(e0N,bAO)
var oBO=_mz(z,'scroll-view',['class',15,'data-ref',1,'scrollY',2,'style',3],[],e,s,gg)
var xCO=_n('view')
_rz(z,xCO,'class',19,e,s,gg)
var oDO=_v()
_(xCO,oDO)
var fEO=function(hGO,cFO,oHO,gg){
var oJO=_mz(z,'view',['bindtap',24,'class',1,'data-event-opts',2,'data-event-params',3],[],hGO,cFO,gg)
var lKO=_oz(z,28,hGO,cFO,gg)
_(oJO,lKO)
_(oHO,oJO)
var aLO=_n('view')
_rz(z,aLO,'class',29,hGO,cFO,gg)
_(oHO,aLO)
return oHO
}
oDO.wxXCkey=2
_2z(z,22,fEO,e,s,gg,oDO,'item','__i0__','key')
_(oBO,xCO)
_(e0N,oBO)
var tMO=_mz(z,'image',['class',30,'hidden',1,'src',2],[],e,s,gg)
_(e0N,tMO)
_(t9N,e0N)
_(r,t9N)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_16";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_16();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/quote/components/mini-hq-chart/components/Selector.wxml'] = [$gwx6_XC_16, './pages/quote/components/mini-hq-chart/components/Selector.wxml'];else __wxAppCode__['pages/quote/components/mini-hq-chart/components/Selector.wxml'] = $gwx6_XC_16( './pages/quote/components/mini-hq-chart/components/Selector.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/quote/components/mini-hq-chart/components/Selector.wxss'] = setCssToHead([".",[1],"mask-wrapper.",[1],"data-v-103a93df{background:rgba(0,0,0,.4);bottom:0;left:0;position:fixed;right:0;top:0;z-index:99999}\n.",[1],"mask-wrapper .",[1],"popup-wrapper.",[1],"data-v-103a93df{display:flex;flex-direction:column;position:absolute}\n.",[1],"mask-wrapper .",[1],"popup-wrapper .",[1],"triangle-down.",[1],"data-v-103a93df{height:2.133vmin;transform:rotate(180deg);width:5.333vmin}\n.",[1],"mask-wrapper .",[1],"popup-wrapper .",[1],"triangle-up.",[1],"data-v-103a93df{height:2.133vmin;width:5.333vmin}\n.",[1],"mask-wrapper .",[1],"popup-wrapper .",[1],"triangle-left.",[1],"data-v-103a93df{margin-left:4vmin}\n.",[1],"mask-wrapper .",[1],"popup-wrapper .",[1],"triangle-right.",[1],"data-v-103a93df{margin-left:28vmin}\n.",[1],"mask-wrapper .",[1],"popup-wrapper .",[1],"option-wrapper.",[1],"data-v-103a93df{background-color:#fff;border-radius:1.333vmin;box-sizing:border-box;display:block;overflow:scroll;padding:0 4vmin;width:37.333vmin}\n.",[1],"mask-wrapper .",[1],"popup-wrapper .",[1],"option-wrapper .",[1],"item-wrapper.",[1],"data-v-103a93df{margin-top:8.8vmin}\n.",[1],"mask-wrapper .",[1],"popup-wrapper .",[1],"option-wrapper .",[1],"item-wrapper.",[1],"flip.",[1],"data-v-103a93df{margin-bottom:8.8vmin;margin-top:0}\n.",[1],"mask-wrapper .",[1],"popup-wrapper .",[1],"option-wrapper .",[1],"item.",[1],"data-v-103a93df{align-items:center;color:#262e40;display:flex;font-size:3.733vmin;height:11.733vmin;justify-content:center}\n.",[1],"mask-wrapper .",[1],"popup-wrapper .",[1],"option-wrapper .",[1],"item-selected.",[1],"data-v-103a93df{color:red!important;font-weight:700}\n.",[1],"mask-wrapper .",[1],"popup-wrapper .",[1],"option-wrapper .",[1],"seperate-line.",[1],"data-v-103a93df{background-color:#e9ebf0;height:.267vmin;transform:scaleY(.5);width:100%}\n.",[1],"mask-wrapper .",[1],"popup-wrapper .",[1],"option-wrapper .",[1],"seperate-line.",[1],"data-v-103a93df:last-child{display:none}\n.",[1],"mask-wrapper .",[1],"popup-wrapper .",[1],"option-wrapper-mins.",[1],"data-v-103a93df{height:35.2vmin}\n.",[1],"mask-wrapper .",[1],"popup-wrapper .",[1],"option-wrapper-kline.",[1],"data-v-103a93df{height:58.667vmin}\n.",[1],"mask-wrapper .",[1],"popup-wrapper .",[1],"option-wrapper-kline-main.",[1],"data-v-103a93df{height:60.667vmin}\n.",[1],"mask-wrapper .",[1],"popup-wrapper-landscape .",[1],"option-wrapper.",[1],"data-v-103a93df{border-radius:1.333vmin;box-sizing:border-box;max-height:56.667vmin;padding:0 4vmin;width:37.333vmin}\n.",[1],"mask-wrapper .",[1],"popup-wrapper-landscape .",[1],"option-wrapper .",[1],"item.",[1],"data-v-103a93df{font-size:3.733vmin;height:11.733vmin}\n.",[1],"mask-wrapper .",[1],"popup-wrapper-landscape .",[1],"option-wrapper .",[1],"seperate-line.",[1],"data-v-103a93df{height:.533vmin}\n.",[1],"mask-wrapper .",[1],"popup-wrapper-landscape .",[1],"triangle-down.",[1],"data-v-103a93df,.",[1],"mask-wrapper .",[1],"popup-wrapper-landscape .",[1],"triangle-up.",[1],"data-v-103a93df{height:2.133vmin;width:5.333vmin}\n.",[1],"mask-wrapper .",[1],"popup-wrapper-landscape .",[1],"triangle-right.",[1],"data-v-103a93df{margin-left:28vmin}\n.",[1],"mask-wrapper .",[1],"popup-wrapper .",[1],"popup-item-title.",[1],"data-v-103a93df{align-content:center;align-items:center;background-color:#f5f6fa;border-top-left-radius:1.333vmin;border-top-right-radius:1.333vmin;display:flex;font-size:3.2vmin;height:8.8vmin;justify-content:center;left:0;position:absolute;top:0;width:100%}\n.",[1],"mask-wrapper .",[1],"popup-wrapper .",[1],"popup-item-title .",[1],"icon-tip.",[1],"data-v-103a93df{height:3.467vmin;padding:.667vmin;width:3.467vmin}\n.",[1],"mask-wrapper .",[1],"popup-wrapper .",[1],"popup-item-title.",[1],"isFlip.",[1],"data-v-103a93df{border-bottom-left-radius:1.333vmin;border-bottom-right-radius:1.333vmin;border-top-left-radius:0;border-top-right-radius:0;bottom:0;top:auto}\n",],undefined,{path:"./pages/quote/components/mini-hq-chart/components/Selector.wxss"});
}$gwx6_XC_17=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_17 || [];
function gz$gwx6_XC_17_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_17_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_17_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_17_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'skeleton _div'])
Z([3,'info vc _div'])
Z([3,'info-title _div'])
Z([a,[[7],[3,'stockName']]])
Z([3,'info-subtitle _div'])
Z([a,[[2,'+'],[[7],[3,'scode']],[[6],[[4],[[5],[[5],[1,'.SZ']],[1,'.SH']]],[[7],[3,'market']]]]])
Z([3,'_div'])
Z([3,'row-1 vc _div'])
Z([3,'progress-bar flex _div'])
Z([3,'progress-bar-item _span'])
Z([[2,'+'],[[2,'+'],[[2,'+'],[1,'text-aligh:'],[1,'left']],[1,';']],[[2,'+'],[[2,'+'],[1,'width:'],[1,'50%']],[1,';']]])
Z(z[9])
Z([[2,'+'],[[2,'+'],[[2,'+'],[1,'text-aligh:'],[1,'right']],[1,';']],[[2,'+'],[[2,'+'],[1,'width:'],[1,'50%']],[1,';']]])
Z([3,'box flex _div'])
Z([3,'ul flex-1 _div'])
Z([3,'li flex-1 flex-between _div'])
Z([3,'flex-center _div'])
Z([3,'red _span'])
Z([3,'买'])
Z([3,'bule-bg label _i'])
Z([3,'1'])
Z([3,'flex-1 flex-between _div'])
Z([3,'trans-info-btn btn-1 _span'])
Z([3,'--'])
Z([3,'trans-info-btn btn-2 align-r _span'])
Z([3,'-'])
Z(z[14])
Z(z[15])
Z(z[21])
Z([3,'trans-info-btn btn-2 align-l _span'])
Z(z[25])
Z([3,'trans-info-btn btn-1 align-r _span'])
Z(z[23])
Z(z[16])
Z([3,'orange-bg label _i'])
Z(z[20])
Z([3,'green _span'])
Z([3,'卖'])
Z([3,'row-2 flex-between _div'])
Z([3,'text _div'])
Z([3,'价格'])
Z([3,'row-right flex-between _div'])
Z([3,'stepper-button minus _div'])
Z([3,'stepper-button plus _div'])
Z([3,'row-3 vc _div'])
Z([3,'flex-between _div'])
Z(z[39])
Z([3,'数量'])
Z(z[41])
Z(z[42])
Z(z[43])
Z([3,'max-info flex-between _div'])
Z([3,'label _div'])
Z([a,[[2,'+'],[[2,'?:'],[[2,'==='],[[7],[3,'entrustType']],[1,'sell']],[1,'持仓可卖'],[1,'现金可买']],[1,'：--']]])
Z([3,'flex _div'])
Z([3,'quick-amount border--surround _div'])
Z([3,'全仓'])
Z(z[55])
Z([3,'1/2'])
Z(z[55])
Z([3,'1/3'])
Z(z[55])
Z([3,'1/4'])
Z([3,'row-4 flex-between _div'])
Z(z[39])
Z([3,'金额'])
Z([3,'total-money _div'])
Z([3,'￥ 0.00'])
Z([3,'btns _div'])
Z([[4],[[5],[[2,'?:'],[[2,'==='],[[7],[3,'entrustType']],[1,'sell']],[1,'sell'],[1,'buy']]]])
Z([a,[[2,'?:'],[[2,'==='],[[7],[3,'entrustType']],[1,'sell']],[1,'卖出'],[1,'买入']]])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_17_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_17_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_17=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_17=true;
var x=['./pages/quote/components/trade-skeleton.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_17_1()
var bOO=_n('view')
_rz(z,bOO,'class',0,e,s,gg)
var oPO=_n('view')
_rz(z,oPO,'class',1,e,s,gg)
var xQO=_n('view')
_rz(z,xQO,'class',2,e,s,gg)
var oRO=_oz(z,3,e,s,gg)
_(xQO,oRO)
_(oPO,xQO)
var fSO=_n('view')
_rz(z,fSO,'class',4,e,s,gg)
var cTO=_oz(z,5,e,s,gg)
_(fSO,cTO)
_(oPO,fSO)
_(bOO,oPO)
var hUO=_n('view')
_rz(z,hUO,'class',6,e,s,gg)
var oVO=_n('view')
_rz(z,oVO,'class',7,e,s,gg)
var cWO=_n('view')
_rz(z,cWO,'class',8,e,s,gg)
var oXO=_mz(z,'label',['class',9,'style',1],[],e,s,gg)
_(cWO,oXO)
var lYO=_mz(z,'label',['class',11,'style',1],[],e,s,gg)
_(cWO,lYO)
_(oVO,cWO)
var aZO=_n('view')
_rz(z,aZO,'class',13,e,s,gg)
var t1O=_n('view')
_rz(z,t1O,'class',14,e,s,gg)
var e2O=_n('view')
_rz(z,e2O,'class',15,e,s,gg)
var b3O=_n('view')
_rz(z,b3O,'class',16,e,s,gg)
var o4O=_n('label')
_rz(z,o4O,'class',17,e,s,gg)
var x5O=_oz(z,18,e,s,gg)
_(o4O,x5O)
_(b3O,o4O)
var o6O=_n('view')
_rz(z,o6O,'class',19,e,s,gg)
var f7O=_oz(z,20,e,s,gg)
_(o6O,f7O)
_(b3O,o6O)
_(e2O,b3O)
var c8O=_n('view')
_rz(z,c8O,'class',21,e,s,gg)
var h9O=_n('label')
_rz(z,h9O,'class',22,e,s,gg)
var o0O=_oz(z,23,e,s,gg)
_(h9O,o0O)
_(c8O,h9O)
var cAP=_n('label')
_rz(z,cAP,'class',24,e,s,gg)
var oBP=_oz(z,25,e,s,gg)
_(cAP,oBP)
_(c8O,cAP)
_(e2O,c8O)
_(t1O,e2O)
_(aZO,t1O)
var lCP=_n('view')
_rz(z,lCP,'class',26,e,s,gg)
var aDP=_n('view')
_rz(z,aDP,'class',27,e,s,gg)
var tEP=_n('view')
_rz(z,tEP,'class',28,e,s,gg)
var eFP=_n('label')
_rz(z,eFP,'class',29,e,s,gg)
var bGP=_oz(z,30,e,s,gg)
_(eFP,bGP)
_(tEP,eFP)
var oHP=_n('label')
_rz(z,oHP,'class',31,e,s,gg)
var xIP=_oz(z,32,e,s,gg)
_(oHP,xIP)
_(tEP,oHP)
_(aDP,tEP)
var oJP=_n('view')
_rz(z,oJP,'class',33,e,s,gg)
var fKP=_n('view')
_rz(z,fKP,'class',34,e,s,gg)
var cLP=_oz(z,35,e,s,gg)
_(fKP,cLP)
_(oJP,fKP)
var hMP=_n('label')
_rz(z,hMP,'class',36,e,s,gg)
var oNP=_oz(z,37,e,s,gg)
_(hMP,oNP)
_(oJP,hMP)
_(aDP,oJP)
_(lCP,aDP)
_(aZO,lCP)
_(oVO,aZO)
_(hUO,oVO)
var cOP=_n('view')
_rz(z,cOP,'class',38,e,s,gg)
var oPP=_n('view')
_rz(z,oPP,'class',39,e,s,gg)
var lQP=_oz(z,40,e,s,gg)
_(oPP,lQP)
_(cOP,oPP)
var aRP=_n('view')
_rz(z,aRP,'class',41,e,s,gg)
var tSP=_n('view')
_rz(z,tSP,'class',42,e,s,gg)
_(aRP,tSP)
var eTP=_n('view')
_rz(z,eTP,'class',43,e,s,gg)
_(aRP,eTP)
_(cOP,aRP)
_(hUO,cOP)
var bUP=_n('view')
_rz(z,bUP,'class',44,e,s,gg)
var oVP=_n('view')
_rz(z,oVP,'class',45,e,s,gg)
var xWP=_n('view')
_rz(z,xWP,'class',46,e,s,gg)
var oXP=_oz(z,47,e,s,gg)
_(xWP,oXP)
_(oVP,xWP)
var fYP=_n('view')
_rz(z,fYP,'class',48,e,s,gg)
var cZP=_n('view')
_rz(z,cZP,'class',49,e,s,gg)
_(fYP,cZP)
var h1P=_n('view')
_rz(z,h1P,'class',50,e,s,gg)
_(fYP,h1P)
_(oVP,fYP)
_(bUP,oVP)
var o2P=_n('view')
_rz(z,o2P,'class',51,e,s,gg)
var c3P=_n('view')
_rz(z,c3P,'class',52,e,s,gg)
var o4P=_oz(z,53,e,s,gg)
_(c3P,o4P)
_(o2P,c3P)
var l5P=_n('view')
_rz(z,l5P,'class',54,e,s,gg)
var a6P=_n('view')
_rz(z,a6P,'class',55,e,s,gg)
var t7P=_oz(z,56,e,s,gg)
_(a6P,t7P)
_(l5P,a6P)
var e8P=_n('view')
_rz(z,e8P,'class',57,e,s,gg)
var b9P=_oz(z,58,e,s,gg)
_(e8P,b9P)
_(l5P,e8P)
var o0P=_n('view')
_rz(z,o0P,'class',59,e,s,gg)
var xAQ=_oz(z,60,e,s,gg)
_(o0P,xAQ)
_(l5P,o0P)
var oBQ=_n('view')
_rz(z,oBQ,'class',61,e,s,gg)
var fCQ=_oz(z,62,e,s,gg)
_(oBQ,fCQ)
_(l5P,oBQ)
_(o2P,l5P)
_(bUP,o2P)
_(hUO,bUP)
var cDQ=_n('view')
_rz(z,cDQ,'class',63,e,s,gg)
var hEQ=_n('view')
_rz(z,hEQ,'class',64,e,s,gg)
var oFQ=_oz(z,65,e,s,gg)
_(hEQ,oFQ)
_(cDQ,hEQ)
var cGQ=_n('view')
_rz(z,cGQ,'class',66,e,s,gg)
var oHQ=_oz(z,67,e,s,gg)
_(cGQ,oHQ)
_(cDQ,cGQ)
_(hUO,cDQ)
var lIQ=_n('view')
_rz(z,lIQ,'class',68,e,s,gg)
var aJQ=_n('button')
_rz(z,aJQ,'class',69,e,s,gg)
var tKQ=_oz(z,70,e,s,gg)
_(aJQ,tKQ)
_(lIQ,aJQ)
_(hUO,lIQ)
_(bOO,hUO)
_(r,bOO)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_17";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_17();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/quote/components/trade-skeleton.wxml'] = [$gwx6_XC_17, './pages/quote/components/trade-skeleton.wxml'];else __wxAppCode__['pages/quote/components/trade-skeleton.wxml'] = $gwx6_XC_17( './pages/quote/components/trade-skeleton.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/quote/components/trade-skeleton.wxss'] = setCssToHead([".",[1],"flex-between{justify-content:space-between}\n.",[1],"flex-between,.",[1],"flex-center{align-items:center;display:flex}\n.",[1],"flex-center{justify-content:center}\n.",[1],"skeleton{background-color:#fff;border-top-left-radius:8px;border-top-right-radius:8px;left:0;min-height:calc(",[0,758]," + env(safe-area-inset-bottom));overflow:hidden;position:absolute;right:0;top:0;z-index:0}\n.",[1],"skeleton .",[1],"vc{display:flex;flex-direction:column;justify-content:center}\n.",[1],"info{height:",[0,110],";text-align:center}\n.",[1],"info .",[1],"info-title{color:var(--text-color-1);font-size:",[0,32],";font-weight:500;line-height:",[0,45],"}\n.",[1],"info .",[1],"info-subtitle{color:var(--text-color-4);font-size:",[0,24],";line-height:",[0,29],"}\n.",[1],"row-right{width:",[0,352],"}\n.",[1],"row-right .",[1],"stepper-button{background-color:var(--fill-1);border-radius:",[0,8],";height:",[0,56],";width:",[0,56],"}\n.",[1],"row-right .",[1],"stepper-button.",[1],"minus{background-image:url(\x22data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjIiIGhlaWdodD0iMjIiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHBhdGggZD0iTTAgMTFhMS41IDEuNSAwIDAgMSAxLjUtMS41aDE5YTEuNSAxLjUgMCAwIDEgMCAzaC0xOUExLjUgMS41IDAgMCAxIDAgMTFaIiBmaWxsPSIjNDc1MTY2Ii8+PC9zdmc+\x22)}\n.",[1],"row-right .",[1],"stepper-button.",[1],"minus,.",[1],"row-right .",[1],"stepper-button.",[1],"plus{background-position:50%;background-repeat:no-repeat;background-size:",[0,24],"}\n.",[1],"row-right .",[1],"stepper-button.",[1],"plus{background-image:url(\x22data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjIiIGhlaWdodD0iMjIiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHBhdGggZmlsbC1ydWxlPSJldmVub2RkIiBjbGlwLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik0xMyAxLjVhMS41IDEuNSAwIDEgMC0zIDBWOUgxLjVhMS41IDEuNSAwIDAgMCAwIDNIMTB2OC41YTEuNSAxLjUgMCAwIDAgMyAwVjEyaDcuNWExLjUgMS41IDAgMCAwIDAtM0gxM1YxLjVaIiBmaWxsPSIjNDc1MTY2Ii8+PC9zdmc+\x22)}\n.",[1],"row-1{height:",[0,62],"}\n.",[1],"row-2{height:",[0,110],"}\n.",[1],"row-2,.",[1],"row-3{padding:0 ",[0,24],"}\n.",[1],"row-3{height:",[0,180],"}\n.",[1],"row-3 .",[1],"max-info{color:var(--text-color-4);font-size:",[0,24],";height:",[0,44],";line-height:",[0,44],";margin-top:",[0,34],"}\n.",[1],"row-3 .",[1],"max-info .",[1],"quick-amount{color:var(--text-color-1);height:",[0,44],";margin-left:",[0,20],";text-align:center;width:",[0,80],"}\n.",[1],"row-3 .",[1],"max-info .",[1],"border--surround{position:relative}\n.",[1],"row-3 .",[1],"max-info .",[1],"border--surround::after{border:1px solid #e9ebf0;border-radius:8px;bottom:0;box-sizing:border-box;content:\x22 \x22;left:0;pointer-events:none;position:absolute;right:0;top:0;transform-origin:center}\n@media (min-resolution:2dppx){.",[1],"row-3 .",[1],"max-info .",[1],"border--surround::after{bottom:-50%;left:-50%;right:-50%;top:-50%;transform:scale(.5) translateZ(0)}\n}@media (min-resolution:3dppx){.",[1],"row-3 .",[1],"max-info .",[1],"border--surround::after{bottom:-100%;left:-100%;right:-100%;top:-100%;transform:scale(.333) translateZ(0)}\n}.",[1],"row-4{align-items:center;display:flex;height:",[0,110],";justify-content:space-between;padding:0 ",[0,24],"}\n.",[1],"text{color:var(--text-color-2);font-size:",[0,28],";line-height:",[0,40],"}\n.",[1],"progress-bar{border-top-left-radius:",[0,8],";border-top-right-radius:",[0,8],";height:",[0,8],";margin:0 ",[0,26],";overflow:hidden}\n.",[1],"progress-bar .",[1],"progress-bar-item{display:inline-block;height:",[0,8],"}\n.",[1],"progress-bar .",[1],"progress-bar-item:nth-of-type(1){background:#eb5d5d;position:relative}\n.",[1],"progress-bar .",[1],"progress-bar-item:nth-of-type(1)::after{background:#fff;content:\x22\x22;height:",[0,8],";position:absolute;right:",[0,-2],";transform:skewX(-14deg);width:",[0,4],";z-index:1}\n.",[1],"progress-bar .",[1],"progress-bar-item:nth-of-type(2){background:#43b25c}\n.",[1],"box{border-bottom-left-radius:",[0,8],";border-bottom-right-radius:",[0,8],";font-size:",[0,24],";margin:0 ",[0,26],";overflow:hidden}\n.",[1],"ul .",[1],"li{box-sizing:border-box;height:",[0,54],"}\n.",[1],"ul .",[1],"li .",[1],"label{border-radius:",[0,4],";box-sizing:border-box;color:#fff;display:inline-block;font-size:",[0,22],";font-style:normal;height:",[0,28],";line-height:normal;text-align:center;width:",[0,28],"}\n.",[1],"ul .",[1],"li .",[1],"trans-info-btn{height:auto;line-height:normal}\n.",[1],"ul .",[1],"li .",[1],"trans-info-btn.",[1],"btn-1,.",[1],"ul .",[1],"li .",[1],"trans-info-btn.",[1],"btn-2{padding:0}\n.",[1],"ul:nth-of-type(1){margin-right:",[0,2],"}\n.",[1],"ul:nth-of-type(1) .",[1],"li{padding:",[0,14]," ",[0,24]," ",[0,14]," ",[0,8],"}\n.",[1],"ul:nth-of-type(1) .",[1],"li .",[1],"label{background:#eb5d5d;margin-left:",[0,8],";margin-right:",[0,12],"}\n.",[1],"ul:nth-of-type(1) .",[1],"li:nth-of-type(1){background:#fceded}\n.",[1],"ul:nth-of-type(2){margin-left:",[0,2],"}\n.",[1],"ul:nth-of-type(2) .",[1],"li{padding:",[0,14]," ",[0,8]," ",[0,14]," ",[0,24],"}\n.",[1],"ul:nth-of-type(2) .",[1],"li .",[1],"label{background:#43b25c;margin-left:",[0,12],";margin-right:",[0,8],"}\n.",[1],"ul:nth-of-type(2) .",[1],"li:nth-of-type(1){background:#f0f9f2}\n.",[1],"total-money{font-size:",[0,36],";font-weight:600;line-height:",[0,44],"}\n.",[1],"btns{padding:",[0,12]," ",[0,24]," ",[0,24],"}\n.",[1],"btns .",[1],"buy{background:var(--color-rise);color:#fff}\n.",[1],"btns .",[1],"sell{background:var(--color-drop);color:#fff}\n",],undefined,{path:"./pages/quote/components/trade-skeleton.wxss"});
}$gwx6_XC_18=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_18 || [];
function gz$gwx6_XC_18_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_18_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_18_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_18_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_div data-v-e96916f2'])
Z([3,'__l'])
Z([3,'data-v-e96916f2'])
Z([3,'2a0197d6-1'])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_18_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_18_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_18=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_18=true;
var x=['./pages/quote/empty.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_18_1()
var bMQ=_n('view')
_rz(z,bMQ,'class',0,e,s,gg)
var oNQ=_mz(z,'mp-privacy-dialog',['bind:__l',1,'class',1,'vueId',2],[],e,s,gg)
_(bMQ,oNQ)
_(r,bMQ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_18";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_18();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/quote/empty.wxml'] = [$gwx6_XC_18, './pages/quote/empty.wxml'];else __wxAppCode__['pages/quote/empty.wxml'] = $gwx6_XC_18( './pages/quote/empty.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/quote/empty.wxss'] = setCssToHead([],undefined,{path:"./pages/quote/empty.wxss"});
}$gwx6_XC_19=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_19 || [];
function gz$gwx6_XC_19_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_19_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_19_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_19_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'query']])
Z([3,'__e'])
Z([[4],[[5],[[5],[[5],[[5],[[5],[[5],[1,'detail-page']],[1,'_div']],[1,'data-v-3ab585ea']],[[2,'?:'],[[2,'==='],[[7],[3,'skin']],[1,'black']],[1,'skin-black'],[1,'']]],[[2,'?:'],[[7],[3,'isFromPyq']],[1,'pyq-mode'],[1,'']]],[[7],[3,'longPressModule']]]])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'silentSubscribe']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([[7],[3,'skin']])
Z([3,'__l'])
Z([3,'data-v-3ab585ea'])
Z([3,'7691e046-1'])
Z(z[5])
Z(z[1])
Z(z[6])
Z([[4],[[5],[[4],[[5],[[5],[1,'^getTopBarHeight']],[[4],[[5],[[4],[[5],[1,'getTopBarHeight']]]]]]]]])
Z([[7],[3,'fixTopbar']])
Z([[7],[3,'market']])
Z([[7],[3,'formattedCode']])
Z([[7],[3,'topBarShowPrice']])
Z([[7],[3,'compositeStatus']])
Z([[7],[3,'stockName']])
Z([[7],[3,'stockType']])
Z([3,'7691e046-2'])
Z([[2,'&&'],[[7],[3,'showTabs']],[[7],[3,'tabBarFixed']]])
Z([3,'tab-bar-wrapper tab-bar-wrapper-fixed _div data-v-3ab585ea'])
Z([[2,'+'],[[2,'+'],[1,'top:'],[[2,'+'],[[7],[3,'topBarHeight']],[1,'px']]],[1,';']])
Z([3,'tab-bar _div data-v-3ab585ea'])
Z([3,'key'])
Z([3,'val'])
Z([[7],[3,'tabs']])
Z(z[24])
Z([[6],[[7],[3,'val']],[3,'show']])
Z(z[1])
Z([[4],[[5],[[5],[[5],[[5],[1,'tab-item']],[1,'_div']],[1,'data-v-3ab585ea']],[[2,'?:'],[[2,'==='],[[7],[3,'key']],[[7],[3,'selectTab']]],[1,'selected'],[1,'']]]])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e0']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([[8],'key',[[7],[3,'key']]])
Z([a,[[6],[[7],[3,'val']],[3,'name']]])
Z([3,'linear-gradient _div data-v-3ab585ea'])
Z([3,'delivery-marquee-wzqxcx data-v-3ab585ea'])
Z(z[5])
Z(z[6])
Z([[2,'!'],[[2,'&&'],[[7],[3,'premoteMixin']],[[6],[[7],[3,'premoteMixin']],[3,'Marquee']]]])
Z([[6],[[7],[3,'premoteMixin']],[3,'Marquee']])
Z([3,'augmented'])
Z([3,'7691e046-3'])
Z([[4],[[5],[1,'default']]])
Z([[6],[[7],[3,'$root']],[3,'m0']])
Z([[2,'&&'],[[7],[3,'premoteMixin']],[[6],[[7],[3,'premoteMixin']],[3,'MarqueeDialogAdv']]])
Z(z[5])
Z(z[6])
Z([[6],[[6],[[7],[3,'$root']],[3,'m1']],[3,'isDialogShow']])
Z([[6],[[7],[3,'premoteMixin']],[3,'MarqueeDialogAdv']])
Z([[2,'+'],[[2,'+'],[1,'7691e046-4'],[1,',']],[1,'7691e046-3']])
Z(z[5])
Z(z[1])
Z(z[1])
Z(z[1])
Z(z[1])
Z([3,'js-quotation data-v-3ab585ea vue-ref'])
Z([[4],[[5],[[5],[[5],[[5],[[4],[[5],[[5],[1,'^onInitData']],[[4],[[5],[[4],[[5],[1,'onInitData']]]]]]]],[[4],[[5],[[5],[1,'^onUpdateData']],[[4],[[5],[[4],[[5],[1,'onUpdateData']]]]]]]],[[4],[[5],[[5],[1,'^heightChange']],[[4],[[5],[[4],[[5],[1,'getTabBarTop']]]]]]]],[[4],[[5],[[5],[1,'^needUserAgreementStatus']],[[4],[[5],[[4],[[5],[1,'onCheckUserAgreementStatus']]]]]]]]])
Z([3,'quotation'])
Z([[6],[[7],[3,'didAgreeUserAgreement']],[3,'value']])
Z(z[13])
Z([[7],[3,'panData']])
Z([[7],[3,'scode']])
Z([[7],[3,'showT0Tag']])
Z(z[4])
Z([3,'7691e046-5'])
Z([[2,'&&'],[[7],[3,'isSupportChart']],[[2,'||'],[[7],[3,'stockType']],[[7],[3,'dataReady']]]])
Z(z[5])
Z(z[1])
Z(z[1])
Z(z[1])
Z(z[1])
Z(z[1])
Z(z[1])
Z([3,'data-v-3ab585ea vue-ref'])
Z([[4],[[5],[[5],[[5],[[5],[[5],[[5],[[4],[[5],[[5],[1,'^moveChartTop']],[[4],[[5],[[4],[[5],[1,'moveChartTop']]]]]]]],[[4],[[5],[[5],[1,'^getMarketState']],[[4],[[5],[[4],[[5],[1,'getMarketState']]]]]]]],[[4],[[5],[[5],[1,'^getUSPanData']],[[4],[[5],[[4],[[5],[1,'getUSPanData']]]]]]]],[[4],[[5],[[5],[1,'^~getExtraInfo']],[[4],[[5],[[4],[[5],[[5],[1,'getExtraInfo']],[[4],[[5],[1,'$event']]]]]]]]]],[[4],[[5],[[5],[1,'^getZDP']],[[4],[[5],[[4],[[5],[1,'getZDP']]]]]]]],[[4],[[5],[[5],[1,'^openLandscape']],[[4],[[5],[[4],[[5],[1,'openLandscape']]]]]]]]])
Z([3,'chartWrapper'])
Z(z[13])
Z([[7],[3,'dataReady']])
Z([[7],[3,'queryTabKey']])
Z([[7],[3,'stockOverView']])
Z(z[61])
Z(z[4])
Z(z[18])
Z([3,'7691e046-6'])
Z([[2,'&&'],[[7],[3,'dataReady']],[[2,'!'],[[7],[3,'isSupportChart']]]])
Z([3,'chart-invalid _div data-v-3ab585ea'])
Z([3,'请升级最新版微信，查看K线走势'])
Z([[2,'&&'],[[7],[3,'dataReady']],[[7],[3,'showFund']]])
Z(z[5])
Z(z[1])
Z(z[1])
Z(z[73])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'^~loaded']],[[4],[[5],[[4],[[5],[[5],[1,'getTabBarTop']],[[4],[[5],[1,'$event']]]]]]]]]],[[4],[[5],[[5],[1,'longpress']],[[4],[[5],[[4],[[5],[[5],[1,'longPress']],[[4],[[5],[[5],[1,'smallfunRef']],[1,'$event']]]]]]]]]]])
Z([3,'smallfunRef'])
Z([[7],[3,'isTrading']])
Z([[7],[3,'isHS']])
Z([[7],[3,'isIndex']])
Z(z[61])
Z(z[17])
Z(z[13])
Z([3,'7691e046-7'])
Z([[2,'&&'],[[7],[3,'showTabs']],[[7],[3,'dataReady']]])
Z([3,'tab-area _div data-v-3ab585ea'])
Z([3,'tab-bar-wrapper _div data-v-3ab585ea'])
Z([3,'tabBar'])
Z([[2,'+'],[[2,'+'],[1,'opacity:'],[[2,'?:'],[[7],[3,'tabBarFixed']],[1,0],[1,1]]],[1,';']])
Z(z[23])
Z(z[24])
Z(z[25])
Z(z[26])
Z(z[24])
Z(z[28])
Z(z[1])
Z(z[30])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e1']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z(z[32])
Z([a,z[33][1]])
Z(z[26])
Z([3,'tab-content _div data-v-3ab585ea'])
Z([[7],[3,'tabLoading']])
Z([[4],[[5],[[5],[[5],[[5],[1,'tab-loading']],[1,'_div']],[1,'data-v-3ab585ea']],[[2,'?:'],[[2,'==='],[[7],[3,'tabStatus']],[1,'error']],[1,'error'],[1,'']]]])
Z([3,'status-wrapper _div data-v-3ab585ea'])
Z(z[5])
Z(z[1])
Z([3,'st-status data-v-3ab585ea'])
Z([[4],[[5],[[4],[[5],[[5],[1,'^handleError']],[[4],[[5],[[4],[[5],[1,'retryTab']]]]]]]]])
Z([[7],[3,'tabStatus']])
Z([3,'7691e046-8'])
Z(z[1])
Z(z[6])
Z([[7],[3,'currentSwiper']])
Z([[4],[[5],[[4],[[5],[[5],[1,'change']],[[4],[[5],[[4],[[5],[[5],[1,'changeSwiper']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'250'])
Z([[2,'+'],[[2,'+'],[[2,'+'],[1,'height:'],[[2,'+'],[[7],[3,'swiperHeight']],[1,'px']]],[1,';']],[[2,'+'],[[2,'+'],[1,'min-height:'],[1,'150px']],[1,';']]])
Z([[6],[[6],[[7],[3,'tabs']],[3,'news']],[3,'show']])
Z(z[6])
Z([3,'newsSwiper'])
Z([3,'news'])
Z([[6],[[6],[[7],[3,'tabs']],[3,'news']],[3,'visited']])
Z([3,'wzqxcx'])
Z(z[5])
Z(z[1])
Z(z[1])
Z(z[1])
Z(z[73])
Z([[4],[[5],[[5],[[5],[[4],[[5],[[5],[1,'^refreshTab']],[[4],[[5],[[4],[[5],[1,'refreshTab']]]]]]]],[[4],[[5],[[5],[1,'^loaded']],[[4],[[5],[[4],[[5],[1,'tabLoaded']]]]]]]],[[4],[[5],[[5],[1,'^recordScroollTop']],[[4],[[5],[[4],[[5],[1,'recordScroollTop']]]]]]]]])
Z(z[137])
Z([[2,'!'],[[6],[[6],[[7],[3,'tabs']],[3,'importevent']],[3,'show']]])
Z(z[96])
Z(z[13])
Z(z[61])
Z(z[4])
Z(z[17])
Z([3,'7691e046-9'])
Z(z[77])
Z([3,'comment-bottom _div data-v-3ab585ea'])
Z(z[1])
Z([3,'comment-title _div data-v-3ab585ea'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e2']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'_span data-v-3ab585ea'])
Z([3,'热门评论'])
Z([3,'small-right _img data-v-3ab585ea'])
Z([3,'https://st.gtimg.com/design/80cd189dae117e3f914c4d4f9f54879c.png'])
Z(z[5])
Z(z[73])
Z([[8],'id',[[7],[3,'symbol']]])
Z([1,2])
Z([3,'newsCommentList'])
Z([3,'stockmpdetail'])
Z([3,'7691e046-10'])
Z([[6],[[6],[[7],[3,'tabs']],[3,'importevent']],[3,'show']])
Z(z[6])
Z([3,'importeventSwiper'])
Z([3,'importevent'])
Z([[6],[[6],[[7],[3,'tabs']],[3,'importevent']],[3,'visited']])
Z(z[5])
Z(z[1])
Z(z[73])
Z([[4],[[5],[[4],[[5],[[5],[1,'^loaded']],[[4],[[5],[[4],[[5],[1,'tabLoaded']]]]]]]]])
Z(z[173])
Z(z[13])
Z(z[18])
Z([[7],[3,'symbol']])
Z([3,'7691e046-11'])
Z([[6],[[6],[[7],[3,'tabs']],[3,'fund']],[3,'show']])
Z(z[1])
Z(z[6])
Z([[4],[[5],[[4],[[5],[[5],[1,'touchmove']],[[4],[[5],[[4],[[5],[[5],[1,'stopTouchMove']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'fundSwiper'])
Z([3,'fund'])
Z([[2,'&&'],[[2,'&&'],[[6],[[6],[[7],[3,'tabs']],[3,'fund']],[3,'visited']],[[2,'!'],[[7],[3,'isHK']]]],[[2,'!'],[[7],[3,'isETF']]]])
Z(z[5])
Z(z[1])
Z(z[1])
Z(z[1])
Z(z[73])
Z([[4],[[5],[[5],[[5],[[4],[[5],[[5],[1,'^loaded']],[[4],[[5],[[4],[[5],[1,'tabLoaded']]]]]]]],[[4],[[5],[[5],[1,'^longPress']],[[4],[[5],[[4],[[5],[1,'longPress']]]]]]]],[[4],[[5],[[5],[1,'^canvasInfo']],[[4],[[5],[[4],[[5],[1,'canvasInfo']]]]]]]]])
Z(z[189])
Z([[7],[3,'isFund']])
Z(z[96])
Z(z[13])
Z([3,'2'])
Z(z[61])
Z(z[17])
Z(z[182])
Z(z[189])
Z(z[13])
Z([3,'10000'])
Z([3,'7691e046-12'])
Z([[2,'&&'],[[2,'&&'],[[6],[[6],[[7],[3,'tabs']],[3,'fund']],[3,'visited']],[[7],[3,'isHK']]],[[2,'!'],[[7],[3,'isWarrants']]]])
Z(z[5])
Z(z[1])
Z(z[6])
Z(z[178])
Z(z[182])
Z([3,'7691e046-13'])
Z([[2,'&&'],[[6],[[6],[[7],[3,'tabs']],[3,'fund']],[3,'visited']],[[7],[3,'isETF']]])
Z(z[5])
Z(z[1])
Z(z[73])
Z(z[178])
Z(z[189])
Z(z[182])
Z([3,'7691e046-14'])
Z([[6],[[6],[[7],[3,'tabs']],[3,'brief']],[3,'show']])
Z(z[1])
Z(z[6])
Z(z[187])
Z([3,'briefSwiper'])
Z([3,'brief'])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[6],[[6],[[7],[3,'tabs']],[3,'brief']],[3,'visited']],[[2,'!'],[[7],[3,'isFund']]]],[[2,'!=='],[[7],[3,'stockType']],[1,'ZQ-NHG']]],[[7],[3,'isHS']]])
Z(z[5])
Z(z[1])
Z(z[1])
Z(z[73])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'^loaded']],[[4],[[5],[[4],[[5],[1,'tabLoaded']]]]]]]],[[4],[[5],[[5],[1,'^refreshTab']],[[4],[[5],[[4],[[5],[1,'refreshTab']]]]]]]]])
Z(z[229])
Z([[2,'!=='],[[7],[3,'selectTab']],[1,'brief']])
Z(z[94])
Z(z[13])
Z([[7],[3,'mpscrollTop']])
Z(z[61])
Z(z[4])
Z(z[17])
Z(z[18])
Z([3,'7691e046-15'])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[6],[[6],[[7],[3,'tabs']],[3,'brief']],[3,'visited']],[[2,'!'],[[7],[3,'isFund']]]],[[2,'!=='],[[7],[3,'stockType']],[1,'ZQ-NHG']]],[[2,'||'],[[7],[3,'isHK']],[[7],[3,'isUS']]]],[[2,'!'],[[7],[3,'isWarrants']]]])
Z(z[5])
Z(z[1])
Z(z[1])
Z(z[6])
Z(z[235])
Z(z[237])
Z(z[13])
Z(z[61])
Z(z[4])
Z(z[17])
Z(z[18])
Z([3,'7691e046-16'])
Z([[2,'&&'],[[2,'&&'],[[6],[[6],[[7],[3,'tabs']],[3,'brief']],[3,'visited']],[[7],[3,'isFund']]],[[2,'!'],[[7],[3,'isETF']]]])
Z(z[5])
Z(z[1])
Z(z[1])
Z(z[6])
Z(z[235])
Z(z[4])
Z(z[182])
Z([3,'7691e046-17'])
Z([[2,'&&'],[[2,'&&'],[[6],[[6],[[7],[3,'tabs']],[3,'brief']],[3,'visited']],[[7],[3,'isFund']]],[[7],[3,'isETF']]])
Z(z[5])
Z(z[1])
Z(z[1])
Z(z[6])
Z(z[235])
Z(z[4])
Z(z[182])
Z([3,'7691e046-18'])
Z([[2,'&&'],[[6],[[6],[[7],[3,'tabs']],[3,'brief']],[3,'visited']],[[2,'==='],[[7],[3,'stockType']],[1,'ZQ-NHG']]])
Z(z[5])
Z(z[1])
Z(z[1])
Z(z[6])
Z(z[235])
Z(z[4])
Z(z[182])
Z([3,'7691e046-19'])
Z([[2,'&&'],[[6],[[6],[[7],[3,'tabs']],[3,'brief']],[3,'visited']],[[7],[3,'isWarrants']]])
Z(z[5])
Z(z[1])
Z(z[1])
Z(z[6])
Z(z[235])
Z(z[61])
Z(z[4])
Z(z[18])
Z([3,'7691e046-20'])
Z([[2,'&&'],[[6],[[6],[[7],[3,'tabs']],[3,'brief']],[3,'visited']],[[7],[3,'isFutures']]])
Z(z[5])
Z(z[1])
Z(z[1])
Z(z[6])
Z(z[235])
Z(z[4])
Z(z[18])
Z(z[182])
Z([3,'7691e046-21'])
Z([[2,'&&'],[[6],[[6],[[7],[3,'tabs']],[3,'brief']],[3,'visited']],[[2,'||'],[[7],[3,'isBJ']],[[7],[3,'isNq']]]])
Z(z[5])
Z(z[1])
Z(z[1])
Z(z[6])
Z(z[235])
Z(z[13])
Z(z[182])
Z([3,'7691e046-22'])
Z([[6],[[6],[[7],[3,'tabs']],[3,'asssets']],[3,'show']])
Z(z[6])
Z([3,'asssetsSwiper'])
Z([3,'asssets'])
Z([[6],[[6],[[7],[3,'tabs']],[3,'asssets']],[3,'visited']])
Z(z[5])
Z(z[1])
Z(z[1])
Z(z[6])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'^refreshTab']],[[4],[[5],[[4],[[5],[1,'refreshTab']]]]]]]],[[4],[[5],[[5],[1,'^loaded']],[[4],[[5],[[4],[[5],[1,'tabLoaded']]]]]]]]])
Z(z[94])
Z(z[13])
Z(z[61])
Z([3,'7691e046-23'])
Z([[6],[[6],[[7],[3,'tabs']],[3,'finance']],[3,'show']])
Z(z[1])
Z(z[6])
Z(z[187])
Z([3,'financeSwiper'])
Z([3,'finance'])
Z([[6],[[6],[[7],[3,'tabs']],[3,'finance']],[3,'visited']])
Z(z[5])
Z(z[1])
Z(z[1])
Z(z[6])
Z(z[235])
Z([[2,'!=='],[[7],[3,'selectTab']],[1,'finance']])
Z(z[13])
Z(z[61])
Z(z[4])
Z(z[17])
Z(z[18])
Z([3,'7691e046-24'])
Z([[6],[[6],[[7],[3,'tabs']],[3,'cfg']],[3,'show']])
Z(z[6])
Z([3,'cfgSwiper'])
Z([3,'cfg'])
Z([[2,'&&'],[[7],[3,'isIndex']],[[6],[[6],[[7],[3,'tabs']],[3,'cfg']],[3,'visited']]])
Z(z[5])
Z(z[1])
Z(z[1])
Z(z[1])
Z(z[1])
Z(z[73])
Z([[4],[[5],[[5],[[5],[[5],[[4],[[5],[[5],[1,'^getRankListHeight']],[[4],[[5],[[4],[[5],[1,'getRankListHeight']]]]]]]],[[4],[[5],[[5],[1,'^listCheckMore']],[[4],[[5],[[4],[[5],[1,'listCheckMore']]]]]]]],[[4],[[5],[[5],[1,'^loaded']],[[4],[[5],[[4],[[5],[1,'tabLoaded']]]]]]]],[[4],[[5],[[5],[1,'^refreshTab']],[[4],[[5],[[4],[[5],[1,'refreshTab']]]]]]]]])
Z(z[351])
Z(z[13])
Z(z[61])
Z(z[4])
Z([[7],[3,'indexRankType']])
Z([3,'7691e046-25'])
Z([[2,'&&'],[[6],[[6],[[7],[3,'tabs']],[3,'cfg']],[3,'visited']],[[7],[3,'isPlate']]])
Z(z[5])
Z(z[1])
Z(z[1])
Z(z[1])
Z(z[1])
Z(z[73])
Z(z[359])
Z(z[351])
Z(z[61])
Z(z[4])
Z([3,'7691e046-26'])
Z([[6],[[6],[[7],[3,'tabs']],[3,'innerfund']],[3,'show']])
Z(z[6])
Z([3,'innerfundSwiper'])
Z([3,'innerfund'])
Z([[6],[[6],[[7],[3,'tabs']],[3,'innerfund']],[3,'visited']])
Z(z[5])
Z(z[1])
Z(z[1])
Z(z[73])
Z(z[235])
Z(z[381])
Z(z[94])
Z(z[13])
Z(z[61])
Z(z[18])
Z(z[182])
Z([3,'7691e046-27'])
Z(z[101])
Z([3,'logo-wrapper _div data-v-3ab585ea'])
Z([3,'logo _img data-v-3ab585ea'])
Z([3,'https://st.gtimg.com/design/114b3ab0b5052774e13de00c771146a1.png'])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'==='],[[7],[3,'selectTab']],[1,'cfg']],[[7],[3,'showCounter']]],[[2,'>'],[[7],[3,'counterNum']],[1,0]]],[[2,'<='],[[7],[3,'counterNum']],[[7],[3,'counterLimit']]]])
Z([3,'counter-wrapper _div data-v-3ab585ea'])
Z([3,'counter-block _div data-v-3ab585ea'])
Z([3,'counter-blue _span data-v-3ab585ea'])
Z([a,[[7],[3,'counterNum']]])
Z([3,'counter-line _span data-v-3ab585ea'])
Z([3,'/'])
Z(z[159])
Z([a,[[7],[3,'counterLimit']]])
Z([[2,'&&'],[[2,'==='],[[7],[3,'selectTab']],[1,'mine']],[[7],[3,'showGoTop']]])
Z(z[1])
Z([3,'go-top _div data-v-3ab585ea'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'goTabTop']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'go-top-btn _div data-v-3ab585ea'])
Z([3,'回到扫雷顶部'])
Z([3,'go-top-img _img data-v-3ab585ea'])
Z([3,'https://st.gtimg.com/design/e68d554634be9ed0c34530ab1203dc42.png'])
Z([[2,'&&'],[[7],[3,'dataLazyReady']],[[7],[3,'isLoadTrade']]])
Z([3,'_div data-v-3ab585ea'])
Z(z[5])
Z(z[1])
Z(z[6])
Z([3,'border-top-left-radius: 16px;border-top-right-radius: 16px;overflow: initial;background-color: transparent;'])
Z([[4],[[5],[[4],[[5],[[5],[1,'^beforeleave']],[[4],[[5],[[4],[[5],[1,'handlePageCloseEmbeddedTrade']]]]]]]]])
Z(z[132])
Z([3,'background: rgba(0,0,0,0.4)'])
Z([3,'bottom'])
Z([[7],[3,'showEmbeddedTrade']])
Z([3,'7691e046-28'])
Z(z[42])
Z([3,'embedded-wrapper _div data-v-3ab585ea'])
Z([[2,'+'],[[2,'+'],[1,'min-height:'],[[2,'?:'],[[7],[3,'tradeMounted']],[1,'initial'],[1,'']]],[1,';']])
Z(z[5])
Z(z[6])
Z([[2,'!'],[[2,'!'],[[7],[3,'tradeMounted']]]])
Z([[7],[3,'embeddedEntrustType']])
Z(z[13])
Z(z[61])
Z(z[17])
Z([[2,'+'],[[2,'+'],[1,'7691e046-29'],[1,',']],[1,'7691e046-28']])
Z(z[5])
Z(z[1])
Z(z[1])
Z(z[1])
Z(z[1])
Z(z[73])
Z([[4],[[5],[[5],[[5],[[5],[[4],[[5],[[5],[1,'^mounted']],[[4],[[5],[[4],[[5],[1,'onTradeMounted']]]]]]]],[[4],[[5],[[5],[1,'^close']],[[4],[[5],[[4],[[5],[1,'onCloseEmbeddedTrade']]]]]]]],[[4],[[5],[[5],[1,'^toggleBrokerSuc']],[[4],[[5],[[4],[[5],[1,'onToggleBrokerSuc']]]]]]]],[[4],[[5],[[5],[1,'^showToggleBrokerPopup']],[[4],[[5],[[4],[[5],[1,'onShowToggleBrokerPopup']]]]]]]]])
Z([3,'embeddedTradeRef'])
Z([[6],[[7],[3,'stockOverView']],[3,'dqj']])
Z(z[434])
Z([3,'embeddedTrade'])
Z(z[13])
Z(z[17])
Z(z[61])
Z(z[426])
Z([[2,'+'],[[2,'+'],[1,'7691e046-30'],[1,',']],[1,'7691e046-28']])
Z(z[5])
Z(z[1])
Z(z[1])
Z(z[1])
Z(z[1])
Z(z[6])
Z([[2,'!'],[[7],[3,'showToggleBrokerPopup']]])
Z([[4],[[5],[[5],[[5],[[5],[[4],[[5],[[5],[1,'^toggleBroker']],[[4],[[5],[[4],[[5],[1,'onToggleBroker']]]]]]]],[[4],[[5],[[5],[1,'^close']],[[4],[[5],[[4],[[5],[1,'onCloseToggleBroker']]]]]]]],[[4],[[5],[[5],[1,'^return']],[[4],[[5],[[4],[[5],[1,'onReturnToggleBroker']]]]]]]],[[4],[[5],[[5],[1,'^statReort']],[[4],[[5],[[4],[[5],[1,'statReort']]]]]]]]])
Z([3,'7691e046-31'])
Z(z[5])
Z(z[6])
Z([[2,'!'],[[2,'&&'],[[7],[3,'premoteMixin']],[[6],[[7],[3,'premoteMixin']],[3,'BubbleMpwzqAll']]]])
Z([[6],[[7],[3,'premoteMixin']],[3,'BubbleMpwzqAll']])
Z([3,'7691e046-32'])
Z([3,'bottom-bar-hack _div data-v-3ab585ea'])
Z([3,'bottomBarHack'])
Z(z[77])
Z(z[5])
Z(z[1])
Z(z[1])
Z(z[1])
Z(z[1])
Z(z[1])
Z(z[73])
Z([[2,'!'],[[2,'&&'],[[2,'!'],[[7],[3,'showEmbeddedTrade']]],[[2,'!'],[[7],[3,'showToggleBrokerPopup']]]]])
Z([[4],[[5],[[5],[[5],[[5],[[5],[[4],[[5],[[5],[1,'^toggleAdded']],[[4],[[5],[[4],[[5],[1,'toggleAdded']]]]]]]],[[4],[[5],[[5],[1,'^showTradeEmbeddedComp']],[[4],[[5],[[4],[[5],[1,'onOpenEmbeddedTrade']]]]]]]],[[4],[[5],[[5],[1,'^needUserAgreementStatus']],[[4],[[5],[[4],[[5],[1,'onCheckUserAgreementStatus']]]]]]]],[[4],[[5],[[5],[1,'^openRemindPop']],[[4],[[5],[[4],[[5],[1,'openRemind']]]]]]]],[[4],[[5],[[5],[1,'^showMiniApply']],[[4],[[5],[[4],[[5],[1,'showMiniApply']]]]]]]]])
Z([3,'bottomBar'])
Z(z[58])
Z([[7],[3,'etfData']])
Z([[7],[3,'isFromPyq']])
Z(z[13])
Z(z[61])
Z(z[4])
Z([[7],[3,'stockAdded']])
Z(z[17])
Z([[7],[3,'stockStatus']])
Z(z[18])
Z([3,'7691e046-33'])
Z([[2,'&&'],[[7],[3,'dataLazyReady']],[[7],[3,'isInitiativeTask']]])
Z(z[5])
Z(z[6])
Z([3,'7691e046-34'])
Z(z[5])
Z(z[1])
Z(z[6])
Z([[4],[[5],[[4],[[5],[[5],[1,'^input']],[[4],[[5],[[4],[[5],[[5],[1,'__set_model']],[[4],[[5],[[5],[[5],[[5],[1,'']],[1,'showPrivacyPolicy']],[1,'$event']],[[4],[[5]]]]]]]]]]]]])
Z([[7],[3,'showPrivacyPolicy']])
Z([3,'7691e046-35'])
Z([[7],[3,'showRemindPop']])
Z(z[5])
Z(z[1])
Z(z[1])
Z(z[6])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'^subscribeStockRemind']],[[4],[[5],[[4],[[5],[1,'subscribeStockRemind']]]]]]]],[[4],[[5],[[5],[1,'^close']],[[4],[[5],[[4],[[5],[1,'handleCloseRemindPop']]]]]]]]])
Z(z[13])
Z([[7],[3,'pushPlate']])
Z(z[61])
Z(z[17])
Z(z[79])
Z(z[18])
Z(z[182])
Z([3,'7691e046-36'])
Z(z[5])
Z(z[1])
Z(z[6])
Z([[4],[[5],[[4],[[5],[[5],[1,'^close']],[[4],[[5],[[4],[[5],[1,'e3']]]]]]]]])
Z([[7],[3,'showFollowGuide']])
Z([3,'IKP00p000q012'])
Z([3,'7691e046-37'])
Z(z[5])
Z(z[1])
Z(z[6])
Z([[4],[[5],[[4],[[5],[[5],[1,'^close']],[[4],[[5],[[4],[[5],[1,'e4']]]]]]]]])
Z([[7],[3,'showSubscribeGuide']])
Z([3,'7691e046-38'])
Z(z[5])
Z(z[1])
Z(z[6])
Z([[4],[[5],[[4],[[5],[[5],[1,'^close']],[[4],[[5],[[4],[[5],[1,'e5']]]]]]]]])
Z([[7],[3,'showMainSwitch']])
Z([3,'7691e046-39'])
Z([[7],[3,'miniApplyWuji']])
Z([[6],[[7],[3,'miniApplyWujiConfig']],[3,'account_stat']])
Z(z[5])
Z(z[1])
Z(z[1])
Z(z[6])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'^miniapplyTotrade']],[[4],[[5],[[4],[[5],[1,'miniapplyTotrade']]]]]]]],[[4],[[5],[[5],[1,'^close']],[[4],[[5],[[4],[[5],[1,'closeMiniApply']]]]]]]]])
Z(z[40])
Z([[7],[3,'showMiniApplyFlag']])
Z([3,'7691e046-40'])
Z(z[42])
Z([[7],[3,'miniApplyWujiConfig']])
Z([[6],[[7],[3,'$root']],[3,'m2']])
Z([[6],[[7],[3,'$root']],[3,'m3']])
Z(z[5])
Z(z[1])
Z(z[1])
Z(z[6])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'^closeMiniApply']],[[4],[[5],[[4],[[5],[1,'closeMiniApply']]]]]]]],[[4],[[5],[[5],[1,'^setTradeStock']],[[4],[[5],[[4],[[5],[1,'setTradeStock']]]]]]]]])
Z([[7],[3,'isHK']])
Z([[7],[3,'isUS']])
Z([3,'mini-apply-slot'])
Z([[7],[3,'formattedSymbol']])
Z([[2,'+'],[[2,'+'],[1,'7691e046-41'],[1,',']],[1,'7691e046-40']])
Z([[6],[[7],[3,'miniApplyWujiConfig']],[3,'slot_config']])
Z([[7],[3,'showComEdit']])
Z(z[5])
Z(z[1])
Z(z[1])
Z(z[6])
Z([[7],[3,'comEditData']])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'^newComment']],[[4],[[5],[[4],[[5],[1,'onNewComment']]]]]]]],[[4],[[5],[[5],[1,'^hideComEdit']],[[4],[[5],[[4],[[5],[1,'onHideComEdit']]]]]]]]])
Z([[7],[3,'headimageurl']])
Z([3,'7691e046-42'])
Z([3,'delivery-bottom-banner data-v-3ab585ea'])
Z([[2,'&&'],[[7],[3,'premoteMixin']],[[6],[[7],[3,'premoteMixin']],[3,'GlobalBottomBanner']]])
Z(z[5])
Z(z[6])
Z([1,true])
Z([[6],[[7],[3,'premoteMixin']],[3,'GlobalBottomBanner']])
Z([3,'7691e046-43'])
Z([3,'delivery-guide-addstock data-v-3ab585ea'])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'showDeliveryGuideSubscibe']],[[7],[3,'premoteMixin']]],[[6],[[7],[3,'premoteMixin']],[3,'DeliveryGuideSubscribe']]])
Z(z[5])
Z(z[6])
Z([[6],[[7],[3,'premoteMixin']],[3,'DeliveryGuideSubscribe']])
Z([3,'7691e046-44'])
Z([[7],[3,'longPressModule']])
Z(z[5])
Z(z[1])
Z(z[6])
Z([[4],[[5],[[4],[[5],[[5],[1,'^onClickShare']],[[4],[[5],[[4],[[5],[1,'onClickShare']]]]]]]]])
Z([[7],[3,'shareBtnY']])
Z([3,'7691e046-45'])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_19_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_19_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_19=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_19=true;
var x=['./pages/quote/quote.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_19_1()
var oPQ=_v()
_(r,oPQ)
if(_oz(z,0,e,s,gg)){oPQ.wxVkey=1
var fQQ=_mz(z,'view',['bindtap',1,'class',1,'data-event-opts',2,'data-st-theme',3],[],e,s,gg)
var f5Q=_mz(z,'mp-privacy-dialog',['bind:__l',5,'class',1,'vueId',2],[],e,s,gg)
_(fQQ,f5Q)
var c6Q=_mz(z,'top-bar',['bind:__l',8,'bind:getTopBarHeight',1,'class',2,'data-event-opts',3,'isFixed',4,'market',5,'scode',6,'showPrice',7,'status',8,'stockName',9,'stockType',10,'vueId',11],[],e,s,gg)
_(fQQ,c6Q)
var cRQ=_v()
_(fQQ,cRQ)
if(_oz(z,20,e,s,gg)){cRQ.wxVkey=1
var h7Q=_mz(z,'view',['class',21,'style',1],[],e,s,gg)
var o8Q=_n('view')
_rz(z,o8Q,'class',23,e,s,gg)
var c9Q=_v()
_(o8Q,c9Q)
var o0Q=function(aBR,lAR,tCR,gg){
var bER=_v()
_(tCR,bER)
if(_oz(z,28,aBR,lAR,gg)){bER.wxVkey=1
var oFR=_mz(z,'view',['catchtap',29,'class',1,'data-event-opts',2,'data-event-params',3],[],aBR,lAR,gg)
var xGR=_oz(z,33,aBR,lAR,gg)
_(oFR,xGR)
_(bER,oFR)
}
bER.wxXCkey=1
return tCR
}
c9Q.wxXCkey=2
_2z(z,26,o0Q,e,s,gg,c9Q,'val','key','key')
_(h7Q,o8Q)
_(cRQ,h7Q)
}
var oHR=_n('view')
_rz(z,oHR,'class',34,e,s,gg)
var hKR=_n('view')
_rz(z,hKR,'class',35,e,s,gg)
var oLR=_mz(z,'marquee-wzqxcx',['bind:__l',36,'class',1,'data-custom-hidden',2,'premote',3,'scopedSlotsCompiler',4,'vueId',5,'vueSlots',6],[],e,s,gg)
var cMR=_v()
_(oLR,cMR)
if(_oz(z,43,e,s,gg)){cMR.wxVkey=1
var oNR=_v()
_(cMR,oNR)
if(_oz(z,44,e,s,gg)){oNR.wxVkey=1
var lOR=_mz(z,'marquee-dialog-adv',['bind:__l',45,'class',1,'isShow',2,'premote',3,'vueId',4],[],e,s,gg)
_(oNR,lOR)
}
oNR.wxXCkey=1
oNR.wxXCkey=3
}
cMR.wxXCkey=1
cMR.wxXCkey=3
_(hKR,oLR)
_(oHR,hKR)
var aPR=_mz(z,'mini-quotation',['bind:__l',50,'bind:heightChange',1,'bind:needUserAgreementStatus',2,'bind:onInitData',3,'bind:onUpdateData',4,'class',5,'data-event-opts',6,'data-ref',7,'didAgreeUserAgreement',8,'market',9,'panData',10,'scode',11,'showT0Tag',12,'skin',13,'vueId',14],[],e,s,gg)
_(oHR,aPR)
var fIR=_v()
_(oHR,fIR)
if(_oz(z,65,e,s,gg)){fIR.wxVkey=1
var tQR=_mz(z,'chart-wrapper',['bind:__l',66,'bind:getExtraInfo',1,'bind:getMarketState',2,'bind:getUSPanData',3,'bind:getZDP',4,'bind:moveChartTop',5,'bind:openLandscape',6,'class',7,'data-event-opts',8,'data-ref',9,'market',10,'pageReady',11,'queryTabKey',12,'quote',13,'scode',14,'skin',15,'stockType',16,'vueId',17],[],e,s,gg)
_(fIR,tQR)
}
var cJR=_v()
_(oHR,cJR)
if(_oz(z,84,e,s,gg)){cJR.wxVkey=1
var eRR=_n('view')
_rz(z,eRR,'class',85,e,s,gg)
var bSR=_oz(z,86,e,s,gg)
_(eRR,bSR)
_(cJR,eRR)
}
fIR.wxXCkey=1
fIR.wxXCkey=3
cJR.wxXCkey=1
_(fQQ,oHR)
var hSQ=_v()
_(fQQ,hSQ)
if(_oz(z,87,e,s,gg)){hSQ.wxVkey=1
var oTR=_mz(z,'small-fund',['bind:__l',88,'bind:loaded',1,'bindlongpress',2,'class',3,'data-event-opts',4,'data-ref',5,'isTrading',6,'ishs',7,'isindex',8,'scode',9,'stockName',10,'type',11,'vueId',12],[],e,s,gg)
_(hSQ,oTR)
}
var oTQ=_v()
_(fQQ,oTQ)
if(_oz(z,101,e,s,gg)){oTQ.wxVkey=1
var xUR=_n('view')
_rz(z,xUR,'class',102,e,s,gg)
var fWR=_mz(z,'view',['class',103,'id',1,'style',2],[],e,s,gg)
var cXR=_n('view')
_rz(z,cXR,'class',106,e,s,gg)
var hYR=_v()
_(cXR,hYR)
var oZR=function(o2R,c1R,l3R,gg){
var t5R=_v()
_(l3R,t5R)
if(_oz(z,111,o2R,c1R,gg)){t5R.wxVkey=1
var e6R=_mz(z,'view',['catchtap',112,'class',1,'data-event-opts',2,'data-event-params',3],[],o2R,c1R,gg)
var b7R=_oz(z,116,o2R,c1R,gg)
_(e6R,b7R)
_(t5R,e6R)
}
t5R.wxXCkey=1
return l3R
}
hYR.wxXCkey=2
_2z(z,109,oZR,e,s,gg,hYR,'val','key','key')
_(fWR,cXR)
_(xUR,fWR)
var oVR=_v()
_(xUR,oVR)
if(_oz(z,117,e,s,gg)){oVR.wxVkey=1
var o8R=_n('view')
_rz(z,o8R,'class',118,e,s,gg)
var x9R=_v()
_(o8R,x9R)
if(_oz(z,119,e,s,gg)){x9R.wxVkey=1
var o0R=_n('view')
_rz(z,o0R,'class',120,e,s,gg)
var fAS=_n('view')
_rz(z,fAS,'class',121,e,s,gg)
var cBS=_mz(z,'st-status',['bind:__l',122,'bind:handleError',1,'class',2,'data-event-opts',3,'type',4,'vueId',5],[],e,s,gg)
_(fAS,cBS)
_(o0R,fAS)
_(x9R,o0R)
}
var hCS=_mz(z,'swiper',['bindchange',128,'class',1,'current',2,'data-event-opts',3,'duration',4,'style',5],[],e,s,gg)
var oDS=_v()
_(hCS,oDS)
if(_oz(z,134,e,s,gg)){oDS.wxVkey=1
var oLS=_mz(z,'swiper-item',['class',135,'id',1,'itemId',2],[],e,s,gg)
var xMS=_v()
_(oLS,xMS)
if(_oz(z,138,e,s,gg)){xMS.wxVkey=1
var fOS=_mz(z,'merge-news',['app',139,'bind:__l',1,'bind:loaded',2,'bind:recordScroollTop',3,'bind:refreshTab',4,'class',5,'data-event-opts',6,'data-ref',7,'enableImportevent',8,'isIndex',9,'market',10,'scode',11,'skin',12,'stockName',13,'vueId',14],[],e,s,gg)
_(xMS,fOS)
}
var oNS=_v()
_(oLS,oNS)
if(_oz(z,154,e,s,gg)){oNS.wxVkey=1
var cPS=_n('view')
_rz(z,cPS,'class',155,e,s,gg)
var hQS=_mz(z,'view',['catchtap',156,'class',1,'data-event-opts',2],[],e,s,gg)
var oRS=_n('label')
_rz(z,oRS,'class',159,e,s,gg)
var cSS=_oz(z,160,e,s,gg)
_(oRS,cSS)
_(hQS,oRS)
var oTS=_mz(z,'image',['class',161,'src',1],[],e,s,gg)
_(hQS,oTS)
_(cPS,hQS)
var lUS=_mz(z,'stock-mp-detail-list',['bind:__l',163,'class',1,'configInfo',2,'countLimit',3,'data-ref',4,'pageType',5,'vueId',6],[],e,s,gg)
_(cPS,lUS)
_(oNS,cPS)
}
xMS.wxXCkey=1
xMS.wxXCkey=3
oNS.wxXCkey=1
oNS.wxXCkey=3
_(oDS,oLS)
}
var cES=_v()
_(hCS,cES)
if(_oz(z,170,e,s,gg)){cES.wxVkey=1
var aVS=_mz(z,'swiper-item',['class',171,'id',1,'itemId',2],[],e,s,gg)
var tWS=_v()
_(aVS,tWS)
if(_oz(z,174,e,s,gg)){tWS.wxVkey=1
var eXS=_mz(z,'import-event',['bind:__l',175,'bind:loaded',1,'class',2,'data-event-opts',3,'data-ref',4,'market',5,'stockType',6,'symbol',7,'vueId',8],[],e,s,gg)
_(tWS,eXS)
}
tWS.wxXCkey=1
tWS.wxXCkey=3
_(cES,aVS)
}
var oFS=_v()
_(hCS,oFS)
if(_oz(z,184,e,s,gg)){oFS.wxVkey=1
var bYS=_mz(z,'swiper-item',['bindtouchmove',185,'class',1,'data-event-opts',2,'id',3,'itemId',4],[],e,s,gg)
var oZS=_v()
_(bYS,oZS)
if(_oz(z,190,e,s,gg)){oZS.wxVkey=1
var f3S=_mz(z,'fund-hs',['bind:__l',191,'bind:canvasInfo',1,'bind:loaded',2,'bind:longPress',3,'class',4,'data-event-opts',5,'data-ref',6,'isFund',7,'isIndex',8,'market',9,'priceFixed',10,'scode',11,'stockName',12,'symbol',13,'tab',14,'type',15,'unit',16,'vueId',17],[],e,s,gg)
_(oZS,f3S)
}
var x1S=_v()
_(bYS,x1S)
if(_oz(z,209,e,s,gg)){x1S.wxVkey=1
var c4S=_mz(z,'fund-h-k',['bind:__l',210,'bind:loaded',1,'class',2,'data-event-opts',3,'symbol',4,'vueId',5],[],e,s,gg)
_(x1S,c4S)
}
var o2S=_v()
_(bYS,o2S)
if(_oz(z,216,e,s,gg)){o2S.wxVkey=1
var h5S=_mz(z,'fund-e-t-f',['bind:__l',217,'bind:loaded',1,'class',2,'data-event-opts',3,'data-ref',4,'symbol',5,'vueId',6],[],e,s,gg)
_(o2S,h5S)
}
oZS.wxXCkey=1
oZS.wxXCkey=3
x1S.wxXCkey=1
x1S.wxXCkey=3
o2S.wxXCkey=1
o2S.wxXCkey=3
_(oFS,bYS)
}
var lGS=_v()
_(hCS,lGS)
if(_oz(z,224,e,s,gg)){lGS.wxVkey=1
var o6S=_mz(z,'swiper-item',['bindtouchmove',225,'class',1,'data-event-opts',2,'id',3,'itemId',4],[],e,s,gg)
var c7S=_v()
_(o6S,c7S)
if(_oz(z,230,e,s,gg)){c7S.wxVkey=1
var xET=_mz(z,'brief-h-s',['bind:__l',231,'bind:loaded',1,'bind:refreshTab',2,'class',3,'data-event-opts',4,'data-ref',5,'hidden',6,'isTrading',7,'market',8,'mpscrollTop',9,'scode',10,'skin',11,'stockName',12,'stockType',13,'vueId',14],[],e,s,gg)
_(c7S,xET)
}
var o8S=_v()
_(o6S,o8S)
if(_oz(z,246,e,s,gg)){o8S.wxVkey=1
var oFT=_mz(z,'brief-h-k-u-s',['bind:__l',247,'bind:loaded',1,'bind:refreshTab',2,'class',3,'data-event-opts',4,'hidden',5,'market',6,'scode',7,'skin',8,'stockName',9,'stockType',10,'vueId',11],[],e,s,gg)
_(o8S,oFT)
}
var l9S=_v()
_(o6S,l9S)
if(_oz(z,259,e,s,gg)){l9S.wxVkey=1
var fGT=_mz(z,'brief-fund',['bind:__l',260,'bind:loaded',1,'bind:refreshTab',2,'class',3,'data-event-opts',4,'skin',5,'symbol',6,'vueId',7],[],e,s,gg)
_(l9S,fGT)
}
var a0S=_v()
_(o6S,a0S)
if(_oz(z,268,e,s,gg)){a0S.wxVkey=1
var cHT=_mz(z,'brief-e-t-f',['bind:__l',269,'bind:loaded',1,'bind:refreshTab',2,'class',3,'data-event-opts',4,'skin',5,'symbol',6,'vueId',7],[],e,s,gg)
_(a0S,cHT)
}
var tAT=_v()
_(o6S,tAT)
if(_oz(z,277,e,s,gg)){tAT.wxVkey=1
var hIT=_mz(z,'brief-debt',['bind:__l',278,'bind:loaded',1,'bind:refreshTab',2,'class',3,'data-event-opts',4,'skin',5,'symbol',6,'vueId',7],[],e,s,gg)
_(tAT,hIT)
}
var eBT=_v()
_(o6S,eBT)
if(_oz(z,286,e,s,gg)){eBT.wxVkey=1
var oJT=_mz(z,'brief-warran',['bind:__l',287,'bind:loaded',1,'bind:refreshTab',2,'class',3,'data-event-opts',4,'scode',5,'skin',6,'stockType',7,'vueId',8],[],e,s,gg)
_(eBT,oJT)
}
var bCT=_v()
_(o6S,bCT)
if(_oz(z,296,e,s,gg)){bCT.wxVkey=1
var cKT=_mz(z,'brief-contract',['bind:__l',297,'bind:loaded',1,'bind:refreshTab',2,'class',3,'data-event-opts',4,'skin',5,'stockType',6,'symbol',7,'vueId',8],[],e,s,gg)
_(bCT,cKT)
}
var oDT=_v()
_(o6S,oDT)
if(_oz(z,306,e,s,gg)){oDT.wxVkey=1
var oLT=_mz(z,'brief-b-j',['bind:__l',307,'bind:loaded',1,'bind:refreshTab',2,'class',3,'data-event-opts',4,'market',5,'symbol',6,'vueId',7],[],e,s,gg)
_(oDT,oLT)
}
c7S.wxXCkey=1
c7S.wxXCkey=3
o8S.wxXCkey=1
o8S.wxXCkey=3
l9S.wxXCkey=1
l9S.wxXCkey=3
a0S.wxXCkey=1
a0S.wxXCkey=3
tAT.wxXCkey=1
tAT.wxXCkey=3
eBT.wxXCkey=1
eBT.wxXCkey=3
bCT.wxXCkey=1
bCT.wxXCkey=3
oDT.wxXCkey=1
oDT.wxXCkey=3
_(lGS,o6S)
}
var aHS=_v()
_(hCS,aHS)
if(_oz(z,315,e,s,gg)){aHS.wxVkey=1
var lMT=_mz(z,'swiper-item',['class',316,'id',1,'itemId',2],[],e,s,gg)
var aNT=_v()
_(lMT,aNT)
if(_oz(z,319,e,s,gg)){aNT.wxVkey=1
var tOT=_mz(z,'asssets',['bind:__l',320,'bind:loaded',1,'bind:refreshTab',2,'class',3,'data-event-opts',4,'isTrading',5,'market',6,'scode',7,'vueId',8],[],e,s,gg)
_(aNT,tOT)
}
aNT.wxXCkey=1
aNT.wxXCkey=3
_(aHS,lMT)
}
var tIS=_v()
_(hCS,tIS)
if(_oz(z,329,e,s,gg)){tIS.wxVkey=1
var ePT=_mz(z,'swiper-item',['bindtouchmove',330,'class',1,'data-event-opts',2,'id',3,'itemId',4],[],e,s,gg)
var bQT=_v()
_(ePT,bQT)
if(_oz(z,335,e,s,gg)){bQT.wxVkey=1
var oRT=_mz(z,'finance',['bind:__l',336,'bind:loaded',1,'bind:refreshTab',2,'class',3,'data-event-opts',4,'hidden',5,'market',6,'scode',7,'skin',8,'stockName',9,'stockType',10,'vueId',11],[],e,s,gg)
_(bQT,oRT)
}
bQT.wxXCkey=1
bQT.wxXCkey=3
_(tIS,ePT)
}
var eJS=_v()
_(hCS,eJS)
if(_oz(z,348,e,s,gg)){eJS.wxVkey=1
var xST=_mz(z,'swiper-item',['class',349,'id',1,'itemId',2],[],e,s,gg)
var oTT=_v()
_(xST,oTT)
if(_oz(z,352,e,s,gg)){oTT.wxVkey=1
var cVT=_mz(z,'index-rank',['bind:__l',353,'bind:getRankListHeight',1,'bind:listCheckMore',2,'bind:loaded',3,'bind:refreshTab',4,'class',5,'data-event-opts',6,'data-ref',7,'market',8,'scode',9,'skin',10,'type',11,'vueId',12],[],e,s,gg)
_(oTT,cVT)
}
var fUT=_v()
_(xST,fUT)
if(_oz(z,366,e,s,gg)){fUT.wxVkey=1
var hWT=_mz(z,'plate-rank',['bind:__l',367,'bind:getRankListHeight',1,'bind:listCheckMore',2,'bind:loaded',3,'bind:refreshTab',4,'class',5,'data-event-opts',6,'data-ref',7,'plateId',8,'skin',9,'vueId',10],[],e,s,gg)
_(fUT,hWT)
}
oTT.wxXCkey=1
oTT.wxXCkey=3
fUT.wxXCkey=1
fUT.wxXCkey=3
_(eJS,xST)
}
var bKS=_v()
_(hCS,bKS)
if(_oz(z,378,e,s,gg)){bKS.wxVkey=1
var oXT=_mz(z,'swiper-item',['class',379,'id',1,'itemId',2],[],e,s,gg)
var cYT=_v()
_(oXT,cYT)
if(_oz(z,382,e,s,gg)){cYT.wxVkey=1
var oZT=_mz(z,'inner-fund',['bind:__l',383,'bind:loaded',1,'bind:refreshTab',2,'class',3,'data-event-opts',4,'data-ref',5,'isTrading',6,'market',7,'scode',8,'stockType',9,'symbol',10,'vueId',11],[],e,s,gg)
_(cYT,oZT)
}
cYT.wxXCkey=1
cYT.wxXCkey=3
_(bKS,oXT)
}
oDS.wxXCkey=1
oDS.wxXCkey=3
cES.wxXCkey=1
cES.wxXCkey=3
oFS.wxXCkey=1
oFS.wxXCkey=3
lGS.wxXCkey=1
lGS.wxXCkey=3
aHS.wxXCkey=1
aHS.wxXCkey=3
tIS.wxXCkey=1
tIS.wxXCkey=3
eJS.wxXCkey=1
eJS.wxXCkey=3
bKS.wxXCkey=1
bKS.wxXCkey=3
_(o8R,hCS)
x9R.wxXCkey=1
x9R.wxXCkey=3
_(oVR,o8R)
}
oVR.wxXCkey=1
oVR.wxXCkey=3
_(oTQ,xUR)
}
var cUQ=_v()
_(fQQ,cUQ)
if(_oz(z,395,e,s,gg)){cUQ.wxVkey=1
var l1T=_n('view')
_rz(z,l1T,'class',396,e,s,gg)
var a2T=_mz(z,'image',['class',397,'src',1],[],e,s,gg)
_(l1T,a2T)
_(cUQ,l1T)
}
var oVQ=_v()
_(fQQ,oVQ)
if(_oz(z,399,e,s,gg)){oVQ.wxVkey=1
var t3T=_n('view')
_rz(z,t3T,'class',400,e,s,gg)
var e4T=_n('view')
_rz(z,e4T,'class',401,e,s,gg)
var b5T=_n('label')
_rz(z,b5T,'class',402,e,s,gg)
var o6T=_oz(z,403,e,s,gg)
_(b5T,o6T)
_(e4T,b5T)
var x7T=_n('label')
_rz(z,x7T,'class',404,e,s,gg)
var o8T=_oz(z,405,e,s,gg)
_(x7T,o8T)
_(e4T,x7T)
var f9T=_n('label')
_rz(z,f9T,'class',406,e,s,gg)
var c0T=_oz(z,407,e,s,gg)
_(f9T,c0T)
_(e4T,f9T)
_(t3T,e4T)
_(oVQ,t3T)
}
var lWQ=_v()
_(fQQ,lWQ)
if(_oz(z,408,e,s,gg)){lWQ.wxVkey=1
var hAU=_mz(z,'view',['bindtap',409,'class',1,'data-event-opts',2],[],e,s,gg)
var oBU=_n('view')
_rz(z,oBU,'class',412,e,s,gg)
var cCU=_oz(z,413,e,s,gg)
_(oBU,cCU)
_(hAU,oBU)
var oDU=_mz(z,'image',['class',414,'src',1],[],e,s,gg)
_(hAU,oDU)
_(lWQ,hAU)
}
var aXQ=_v()
_(fQQ,aXQ)
if(_oz(z,416,e,s,gg)){aXQ.wxVkey=1
var lEU=_n('view')
_rz(z,lEU,'class',417,e,s,gg)
var aFU=_mz(z,'page-container',['bind:__l',418,'bind:beforeleave',1,'class',2,'customStyle',3,'data-event-opts',4,'duration',5,'overlayStyle',6,'position',7,'show',8,'vueId',9,'vueSlots',10],[],e,s,gg)
var tGU=_mz(z,'view',['class',429,'style',1],[],e,s,gg)
var eHU=_mz(z,'trade-skeleton',['bind:__l',431,'class',1,'data-custom-hidden',2,'entrustType',3,'market',4,'scode',5,'stockName',6,'vueId',7],[],e,s,gg)
_(tGU,eHU)
var bIU=_mz(z,'embedded-trade',['bind:__l',439,'bind:close',1,'bind:mounted',2,'bind:showToggleBrokerPopup',3,'bind:toggleBrokerSuc',4,'class',5,'data-event-opts',6,'data-ref',7,'dqj',8,'entrustType',9,'id',10,'market',11,'name',12,'scode',13,'visible',14,'vueId',15],[],e,s,gg)
_(tGU,bIU)
_(aFU,tGU)
_(lEU,aFU)
var oJU=_mz(z,'toggle-broker',['bind:__l',455,'bind:close',1,'bind:return',2,'bind:statReort',3,'bind:toggleBroker',4,'class',5,'data-custom-hidden',6,'data-event-opts',7,'vueId',8],[],e,s,gg)
_(lEU,oJU)
_(aXQ,lEU)
}
var xKU=_mz(z,'mp-bubble',['bind:__l',464,'class',1,'data-custom-hidden',2,'premote',3,'vueId',4],[],e,s,gg)
_(fQQ,xKU)
var oLU=_mz(z,'view',['class',469,'id',1],[],e,s,gg)
_(fQQ,oLU)
var tYQ=_v()
_(fQQ,tYQ)
if(_oz(z,471,e,s,gg)){tYQ.wxVkey=1
var fMU=_mz(z,'bottom-bar',['bind:__l',472,'bind:needUserAgreementStatus',1,'bind:openRemindPop',2,'bind:showMiniApply',3,'bind:showTradeEmbeddedComp',4,'bind:toggleAdded',5,'class',6,'data-custom-hidden',7,'data-event-opts',8,'data-ref',9,'didAgreeUserAgreement',10,'etfData',11,'isFromPyq',12,'market',13,'scode',14,'skin',15,'stockAdded',16,'stockName',17,'stockStatus',18,'stockType',19,'vueId',20],[],e,s,gg)
_(tYQ,fMU)
}
var eZQ=_v()
_(fQQ,eZQ)
if(_oz(z,493,e,s,gg)){eZQ.wxVkey=1
var cNU=_mz(z,'task',['bind:__l',494,'class',1,'vueId',2],[],e,s,gg)
_(eZQ,cNU)
}
var hOU=_mz(z,'privacy-policy-modal',['bind:__l',497,'bind:input',1,'class',2,'data-event-opts',3,'value',4,'vueId',5],[],e,s,gg)
_(fQQ,hOU)
var b1Q=_v()
_(fQQ,b1Q)
if(_oz(z,503,e,s,gg)){b1Q.wxVkey=1
var oPU=_mz(z,'stock-remind-setting',['bind:__l',504,'bind:close',1,'bind:subscribeStockRemind',2,'class',3,'data-event-opts',4,'market',5,'pushPlate',6,'scode',7,'stockName',8,'stockOverView',9,'stockType',10,'symbol',11,'vueId',12],[],e,s,gg)
_(b1Q,oPU)
}
var cQU=_mz(z,'follow-guide',['bind:__l',517,'bind:close',1,'class',2,'data-event-opts',3,'show',4,'stat',5,'vueId',6],[],e,s,gg)
_(fQQ,cQU)
var oRU=_mz(z,'subscribe-guide',['bind:__l',524,'bind:close',1,'class',2,'data-event-opts',3,'show',4,'vueId',5],[],e,s,gg)
_(fQQ,oRU)
var lSU=_mz(z,'main-switch-guide',['bind:__l',530,'bind:close',1,'class',2,'data-event-opts',3,'show',4,'vueId',5],[],e,s,gg)
_(fQQ,lSU)
var o2Q=_v()
_(fQQ,o2Q)
if(_oz(z,536,e,s,gg)){o2Q.wxVkey=1
var aTU=_mz(z,'mini-apply',['accountStat',537,'bind:__l',1,'bind:close',2,'bind:miniapplyTotrade',3,'class',4,'data-event-opts',5,'scopedSlotsCompiler',6,'showMiniApply',7,'vueId',8,'vueSlots',9,'wujiConfig',10],[],e,s,gg)
var tUU=_v()
_(aTU,tUU)
if(_oz(z,548,e,s,gg)){tUU.wxVkey=1
var eVU=_mz(z,'etf-recommend',['accountStatus',549,'bind:__l',1,'bind:closeMiniApply',2,'bind:setTradeStock',3,'class',4,'data-event-opts',5,'isHK',6,'isUS',7,'slot',8,'symbol',9,'vueId',10,'wujiConfig',11],[],e,s,gg)
_(tUU,eVU)
}
tUU.wxXCkey=1
tUU.wxXCkey=3
_(o2Q,aTU)
}
var x3Q=_v()
_(fQQ,x3Q)
if(_oz(z,561,e,s,gg)){x3Q.wxVkey=1
var bWU=_mz(z,'com-edit',['bind:__l',562,'bind:hideComEdit',1,'bind:newComment',2,'class',3,'comEditData',4,'data-event-opts',5,'headimageurl',6,'vueId',7],[],e,s,gg)
_(x3Q,bWU)
}
var oXU=_n('view')
_rz(z,oXU,'class',570,e,s,gg)
var xYU=_v()
_(oXU,xYU)
if(_oz(z,571,e,s,gg)){xYU.wxVkey=1
var oZU=_mz(z,'bottom-banner',['bind:__l',572,'class',1,'hasBottomBar',2,'premote',3,'vueId',4],[],e,s,gg)
_(xYU,oZU)
}
xYU.wxXCkey=1
xYU.wxXCkey=3
_(fQQ,oXU)
var f1U=_n('view')
_rz(z,f1U,'class',577,e,s,gg)
var c2U=_v()
_(f1U,c2U)
if(_oz(z,578,e,s,gg)){c2U.wxVkey=1
var h3U=_mz(z,'delivery-guide-subscribe',['bind:__l',579,'class',1,'premote',2,'vueId',3],[],e,s,gg)
_(c2U,h3U)
}
c2U.wxXCkey=1
c2U.wxXCkey=3
_(fQQ,f1U)
var o4Q=_v()
_(fQQ,o4Q)
if(_oz(z,583,e,s,gg)){o4Q.wxVkey=1
var o4U=_mz(z,'share-button',['bind:__l',584,'bind:onClickShare',1,'class',2,'data-event-opts',3,'top',4,'vueId',5],[],e,s,gg)
_(o4Q,o4U)
}
cRQ.wxXCkey=1
hSQ.wxXCkey=1
hSQ.wxXCkey=3
oTQ.wxXCkey=1
oTQ.wxXCkey=3
cUQ.wxXCkey=1
oVQ.wxXCkey=1
lWQ.wxXCkey=1
aXQ.wxXCkey=1
aXQ.wxXCkey=3
tYQ.wxXCkey=1
tYQ.wxXCkey=3
eZQ.wxXCkey=1
eZQ.wxXCkey=3
b1Q.wxXCkey=1
b1Q.wxXCkey=3
o2Q.wxXCkey=1
o2Q.wxXCkey=3
x3Q.wxXCkey=1
x3Q.wxXCkey=3
o4Q.wxXCkey=1
o4Q.wxXCkey=3
_(oPQ,fQQ)
}
oPQ.wxXCkey=1
oPQ.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_19";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_19();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/quote/quote.wxml'] = [$gwx6_XC_19, './pages/quote/quote.wxml'];else __wxAppCode__['pages/quote/quote.wxml'] = $gwx6_XC_19( './pages/quote/quote.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/quote/quote.wxss'] = setCssToHead(["body{background-color:#f5f6fa!important}\n.",[1],"detail-page.",[1],"data-v-3ab585ea{background-color:var(--fill-1);min-height:100%}\n.",[1],"detail-page.",[1],"smallfunRef.",[1],"data-v-3ab585ea .",[1],"fundContainer{background-color:rgba(38,46,64,.1)}\n.",[1],"detail-page.",[1],"fundsmain .",[1],"tab-area .",[1],"tab-content wx-swiper-item.",[1],"data-v-3ab585ea .",[1],"mod-funds-hs-zxg .",[1],"funds-main{background-color:rgba(38,46,64,.1)!important}\n.",[1],"detail-page .",[1],"comment-bottom.",[1],"data-v-3ab585ea{background:#fff;border-radius:2.133vmin;margin-top:3.2vmin;overflow:hidden}\n.",[1],"detail-page .",[1],"comment-bottom .",[1],"comment-title.",[1],"data-v-3ab585ea{align-items:center;color:#262e40;display:flex;font-size:3.733vmin;font-weight:500;height:11.733vmin;justify-content:space-between;padding:0 3.2vmin}\n.",[1],"detail-page .",[1],"comment-bottom .",[1],"comment-title .",[1],"small-right.",[1],"data-v-3ab585ea{height:3.2vmin;width:3.2vmin}\n.",[1],"detail-page.",[1],"pyq-mode.",[1],"data-v-3ab585ea{padding-top:14.4vmin}\n.",[1],"detail-page .",[1],"linear-gradient.",[1],"data-v-3ab585ea{background:linear-gradient(180deg,#fff,hsla(0,0%,100%,0))}\n.",[1],"detail-page .",[1],"chart-invalid.",[1],"data-v-3ab585ea{align-items:center;box-sizing:border-box;color:#262e40;display:flex;font-size:3.733vmin;height:66.667vmin;justify-content:center;padding:0 3.2vmin 3.2vmin;width:100%}\n.",[1],"detail-page .",[1],"tab-area.",[1],"data-v-3ab585ea{border-radius:2.133vmin;margin:0 3.2vmin}\n.",[1],"detail-page .",[1],"tab-area .",[1],"tab-content .",[1],"tab-loading.",[1],"data-v-3ab585ea{background-color:var(--fill-2);height:266.667vmin;padding-top:2.667vmin}\n.",[1],"detail-page .",[1],"tab-area .",[1],"tab-content .",[1],"tab-loading.",[1],"error.",[1],"data-v-3ab585ea{height:auto;padding-bottom:2.667vmin}\n.",[1],"detail-page .",[1],"tab-area .",[1],"tab-content .",[1],"tab-loading .",[1],"status-wrapper.",[1],"data-v-3ab585ea{display:flex;justify-content:center}\n.",[1],"detail-page .",[1],"tab-area .",[1],"tab-content .",[1],"tab-loading .",[1],"status-wrapper .",[1],"st-status.",[1],"data-v-3ab585ea{width:100%}\n.",[1],"detail-page .",[1],"tab-area .",[1],"tab-content wx-swiper-item.",[1],"data-v-3ab585ea{height:fit-content!important}\n.",[1],"detail-page .",[1],"tab-bar-wrapper.",[1],"data-v-3ab585ea{background-color:var(--fill-1);padding-top:3.2vmin;position:relative}\n.",[1],"detail-page .",[1],"tab-bar-wrapper-fixed.",[1],"data-v-3ab585ea{left:3.2vmin;position:fixed;right:3.2vmin;z-index:1}\n.",[1],"detail-page .",[1],"tab-bar.",[1],"data-v-3ab585ea{background-color:var(--fill-2);border-top-left-radius:2.133vmin;border-top-right-radius:2.133vmin;display:flex;height:11.733vmin;padding:0 3.2vmin;position:relative}\n.",[1],"detail-page .",[1],"tab-bar .",[1],"tab-item.",[1],"data-v-3ab585ea{align-items:center;color:var(--color-midgray-1);display:flex;font-size:3.733vmin;font-weight:400;line-height:5.333vmin;margin-right:8.267vmin;white-space:nowrap}\n.",[1],"detail-page .",[1],"tab-bar .",[1],"tab-item.",[1],"selected.",[1],"data-v-3ab585ea{color:var(--color-heavygray);font-weight:500;position:relative}\n.",[1],"detail-page .",[1],"tab-bar .",[1],"tab-item.",[1],"selected.",[1],"data-v-3ab585ea:after{background-color:var(--color-red);border-radius:.4vmin;bottom:1.867vmin;box-sizing:border-box;content:\x22\x22;height:.8vmin;left:50%;position:absolute;transform:translateX(-50%);width:3.2vmin}\n.",[1],"detail-page .",[1],"logo-wrapper.",[1],"data-v-3ab585ea{padding:6.4vmin 0;text-align:center}\n.",[1],"detail-page .",[1],"logo-wrapper .",[1],"logo.",[1],"data-v-3ab585ea{height:4.8vmin;width:24.267vmin}\n.",[1],"detail-page .",[1],"counter-wrapper.",[1],"data-v-3ab585ea{align-items:center;bottom:calc(17.6vmin + env(safe-area-inset-bottom));display:flex;justify-content:center;left:0;position:fixed;right:0;z-index:100}\n.",[1],"detail-page .",[1],"counter-wrapper .",[1],"counter-block.",[1],"data-v-3ab585ea{align-items:center;background:#fff;border:.133vmin solid #e9ebf0;border-radius:3.733vmin;box-shadow:0 1.067vmin 1.067vmin rgba(0,0,0,.04);color:#98a0b3;display:flex;font-size:3.2vmin;height:6.4vmin;justify-content:center;line-height:3.867vmin;width:16.933vmin}\n.",[1],"detail-page .",[1],"counter-wrapper .",[1],"counter-blue.",[1],"data-v-3ab585ea{color:#3077ec}\n.",[1],"detail-page .",[1],"counter-wrapper .",[1],"counter-line.",[1],"data-v-3ab585ea{margin:0 1.067vmin}\n.",[1],"detail-page .",[1],"go-top.",[1],"data-v-3ab585ea{align-items:center;background-color:#e6f0ff;bottom:calc(13.333vmin + env(safe-area-inset-bottom));bottom:calc(13.333vmin + constant(safe-area-inset-bottom));display:flex;justify-content:center;left:0;padding:2.667vmin 0;position:fixed;right:0;z-index:100;z-index:9}\n.",[1],"detail-page .",[1],"go-top .",[1],"go-top-btn.",[1],"data-v-3ab585ea{background:transparent;color:#3077ec;display:inline-block;font-size:3.467vmin;margin:0;text-align:center}\n.",[1],"detail-page .",[1],"go-top .",[1],"go-top-img.",[1],"data-v-3ab585ea{display:inline-block;height:2.667vmin;margin-left:.8vmin;width:2.4vmin}\n.",[1],"detail-page .",[1],"bottom-bar-hack.",[1],"data-v-3ab585ea{height:calc(13.333vmin + constant(safe-area-inset-bottom));height:calc(13.333vmin + env(safe-area-inset-bottom));opacity:0}\n.",[1],"detail-page .",[1],"skin-black .",[1],"go-top.",[1],"data-v-3ab585ea{background-color:#262e40}\n.",[1],"detail-page .",[1],"embedded-wrapper.",[1],"data-v-3ab585ea{border-top-left-radius:2.133vmin;border-top-right-radius:2.133vmin;min-height:calc(",[0,758]," + env(safe-area-inset-bottom));position:relative}\n.",[1],"detail-page .",[1],"trade-stock-wrapper.",[1],"data-v-3ab585ea{bottom:0;left:0;position:fixed;right:0;z-index:101}\n.",[1],"detail-page .",[1],"trade-stock-wrapper .",[1],"mask.",[1],"data-v-3ab585ea{background:#000;bottom:0;left:0;opacity:.4;position:fixed;right:0;top:0}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/quote/quote.wxss:1:1743)",{path:"./pages/quote/quote.wxss"});
}$gwx6_XC_20=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_20 || [];
function gz$gwx6_XC_20_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_20_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_20_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_20_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[4],[[5],[[5],[[5],[[5],[1,'detail-page-rotate']],[1,'data-v-0e02e6da']],[[2,'?:'],[[2,'==='],[[7],[3,'skin']],[1,'black']],[1,'skin-black'],[1,'']]],[[2,'?:'],[[7],[3,'dataReady']],[1,'padding-bottom'],[1,'']]]])
Z([[7],[3,'skin']])
Z([3,'__l'])
Z([3,'data-v-0e02e6da'])
Z([3,'fa91fde4-1'])
Z([[7],[3,'query']])
Z(z[2])
Z([3,'__e'])
Z(z[7])
Z(z[7])
Z([3,'data-v-0e02e6da vue-ref'])
Z([[4],[[5],[[5],[[5],[[4],[[5],[[5],[1,'^onInitData']],[[4],[[5],[[4],[[5],[1,'onInitData']]]]]]]],[[4],[[5],[[5],[1,'^onUpdateData']],[[4],[[5],[[4],[[5],[1,'onUpdateData']]]]]]]],[[4],[[5],[[5],[1,'^closeLandscape']],[[4],[[5],[[4],[[5],[1,'closeLandscape']]]]]]]]])
Z([3,'quotation'])
Z([[7],[3,'landscape']])
Z([[7],[3,'market']])
Z([[7],[3,'scode']])
Z(z[1])
Z([3,'fa91fde4-2'])
Z([[7],[3,'dataReady']])
Z(z[2])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[3])
Z([[4],[[5],[[5],[[5],[[4],[[5],[[5],[1,'^getMarketState']],[[4],[[5],[[4],[[5],[1,'getMarketState']]]]]]]],[[4],[[5],[[5],[1,'^closeLandscape']],[[4],[[5],[[4],[[5],[1,'closeLandscape']]]]]]]],[[4],[[5],[[5],[1,'^switchChart']],[[4],[[5],[[4],[[5],[1,'switchChart']]]]]]]]])
Z(z[13])
Z(z[14])
Z(z[18])
Z([[7],[3,'queryTabKey']])
Z([[7],[3,'stockOverView']])
Z(z[15])
Z(z[1])
Z([[7],[3,'stockType']])
Z([3,'fa91fde4-3'])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_20_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_20_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_20=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_20=true;
var x=['./pages/quote/rotateDetail.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_20_1()
var o6U=_mz(z,'view',['class',0,'data-st-theme',1],[],e,s,gg)
var t9U=_mz(z,'mp-privacy-dialog',['bind:__l',2,'class',1,'vueId',2],[],e,s,gg)
_(o6U,t9U)
var l7U=_v()
_(o6U,l7U)
if(_oz(z,5,e,s,gg)){l7U.wxVkey=1
var e0U=_mz(z,'mini-quotation',['bind:__l',6,'bind:closeLandscape',1,'bind:onInitData',2,'bind:onUpdateData',3,'class',4,'data-event-opts',5,'data-ref',6,'landscape',7,'market',8,'scode',9,'skin',10,'vueId',11],[],e,s,gg)
_(l7U,e0U)
}
var a8U=_v()
_(o6U,a8U)
if(_oz(z,18,e,s,gg)){a8U.wxVkey=1
var bAV=_mz(z,'chart-wrapper',['bind:__l',19,'bind:closeLandscape',1,'bind:getMarketState',2,'bind:switchChart',3,'class',4,'data-event-opts',5,'landscape',6,'market',7,'pageReady',8,'queryTabKey',9,'quote',10,'scode',11,'skin',12,'stockType',13,'vueId',14],[],e,s,gg)
_(a8U,bAV)
}
l7U.wxXCkey=1
l7U.wxXCkey=3
a8U.wxXCkey=1
a8U.wxXCkey=3
_(r,o6U)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_20";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_20();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/quote/rotateDetail.wxml'] = [$gwx6_XC_20, './pages/quote/rotateDetail.wxml'];else __wxAppCode__['pages/quote/rotateDetail.wxml'] = $gwx6_XC_20( './pages/quote/rotateDetail.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/quote/rotateDetail.wxss'] = setCssToHead(["wx-page.",[1],"data-v-0e02e6da{height:100%;width:100%}\n.",[1],"detail-page-rotate.",[1],"data-v-0e02e6da{background-color:var(--fill-2);height:100%;overflow:hidden}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/quote/rotateDetail.wxss:1:1)",{path:"./pages/quote/rotateDetail.wxss"});
}$gwx6_XC_21=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_21 || [];
function gz$gwx6_XC_21_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_21_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_21_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_21_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'etf-info-wrapper _div data-v-2a3a1707'])
Z([3,'title _div data-v-2a3a1707'])
Z([a,[[2,'+'],[[2,'+'],[1,''],[[7],[3,'title']]],[1,'']]])
Z([3,'label _div data-v-2a3a1707'])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'label']])
Z(z[4])
Z([3,'label-item _div data-v-2a3a1707'])
Z([a,[[2,'+'],[[2,'+'],[1,''],[[7],[3,'item']]],[1,'']]])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_21_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_21_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_21=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_21=true;
var x=['./pages/quote/st-eft-recommend/components/etfInfo.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_21_1()
var xCV=_n('view')
_rz(z,xCV,'class',0,e,s,gg)
var oDV=_n('view')
_rz(z,oDV,'class',1,e,s,gg)
var fEV=_oz(z,2,e,s,gg)
_(oDV,fEV)
_(xCV,oDV)
var cFV=_n('view')
_rz(z,cFV,'class',3,e,s,gg)
var hGV=_v()
_(cFV,hGV)
var oHV=function(oJV,cIV,lKV,gg){
var tMV=_n('view')
_rz(z,tMV,'class',8,oJV,cIV,gg)
var eNV=_oz(z,9,oJV,cIV,gg)
_(tMV,eNV)
_(lKV,tMV)
return lKV
}
hGV.wxXCkey=2
_2z(z,6,oHV,e,s,gg,hGV,'item','index','index')
_(xCV,cFV)
_(r,xCV)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_21";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_21();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/quote/st-eft-recommend/components/etfInfo.wxml'] = [$gwx6_XC_21, './pages/quote/st-eft-recommend/components/etfInfo.wxml'];else __wxAppCode__['pages/quote/st-eft-recommend/components/etfInfo.wxml'] = $gwx6_XC_21( './pages/quote/st-eft-recommend/components/etfInfo.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/quote/st-eft-recommend/components/etfInfo.wxss'] = setCssToHead([".",[1],"etf-info-wrapper.",[1],"data-v-2a3a1707{background:url(https://st.gtimg.com/design/d9991ba393d33377261c8c1964823d02.png) no-repeat;background-size:100% 100%;height:25.6vmin;width:100vmin}\n.",[1],"etf-info-wrapper .",[1],"title.",[1],"data-v-2a3a1707{color:#262e40;font-size:4.8vmin;font-weight:600;line-height:6.667vmin;margin-left:6.4vmin;padding-top:5.333vmin;text-align:left}\n.",[1],"etf-info-wrapper .",[1],"label.",[1],"data-v-2a3a1707{display:flex;margin-left:6.4vmin;margin-top:2.667vmin}\n.",[1],"etf-info-wrapper .",[1],"label-item.",[1],"data-v-2a3a1707{background-color:rgba(230,53,53,.05);border:.133vmin solid rgba(230,53,53,.4);border-radius:.533vmin;color:#e63535;font-size:3.2vmin;font-weight:500;height:5.6vmin;line-height:5.6vmin;margin-right:1.333vmin;padding:0 1.6vmin}\n",],undefined,{path:"./pages/quote/st-eft-recommend/components/etfInfo.wxss"});
}$gwx6_XC_22=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_22 || [];
function gz$gwx6_XC_22_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_22_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_22_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_22_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'etf-item _div data-v-24c34fb6'])
Z([3,'__e'])
Z([3,'etf-item-inner _div data-v-24c34fb6'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'goETFDetail']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'_div data-v-24c34fb6'])
Z([3,'etf-name _div data-v-24c34fb6'])
Z([a,[[6],[[7],[3,'item']],[3,'name']]])
Z([3,'etf-symbol _div data-v-24c34fb6'])
Z([3,'market-img _img data-v-24c34fb6'])
Z([3,'https://st.gtimg.com/design/3ee13e03c6f8038968d306c92c06e3a3.svg'])
Z([3,'etf-code _div data-v-24c34fb6'])
Z([a,[[6],[[7],[3,'item']],[3,'scode']]])
Z([3,'sindex'])
Z([3,'field'])
Z([[6],[[7],[3,'item']],[3,'fields']])
Z(z[12])
Z([3,'field-item _div data-v-24c34fb6'])
Z([[4],[[5],[[5],[[5],[[5],[1,'_div']],[1,'data-v-24c34fb6']],[1,'field-value']],[[6],[[7],[3,'field']],[3,'color']]]])
Z([a,[[6],[[7],[3,'field']],[3,'val']]])
Z([3,'field-name _div data-v-24c34fb6'])
Z([a,[[6],[[7],[3,'field']],[3,'name']]])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_22_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_22_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_22=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_22=true;
var x=['./pages/quote/st-eft-recommend/components/etfItem.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_22_1()
var oPV=_n('view')
_rz(z,oPV,'class',0,e,s,gg)
var xQV=_mz(z,'view',['bindtap',1,'class',1,'data-event-opts',2],[],e,s,gg)
var oRV=_n('view')
_rz(z,oRV,'class',4,e,s,gg)
var fSV=_n('view')
_rz(z,fSV,'class',5,e,s,gg)
var cTV=_oz(z,6,e,s,gg)
_(fSV,cTV)
_(oRV,fSV)
var hUV=_n('view')
_rz(z,hUV,'class',7,e,s,gg)
var oVV=_mz(z,'image',['alt',-1,'class',8,'src',1],[],e,s,gg)
_(hUV,oVV)
var cWV=_n('view')
_rz(z,cWV,'class',10,e,s,gg)
var oXV=_oz(z,11,e,s,gg)
_(cWV,oXV)
_(hUV,cWV)
_(oRV,hUV)
_(xQV,oRV)
var lYV=_v()
_(xQV,lYV)
var aZV=function(e2V,t1V,b3V,gg){
var x5V=_n('view')
_rz(z,x5V,'class',16,e2V,t1V,gg)
var o6V=_n('view')
_rz(z,o6V,'class',17,e2V,t1V,gg)
var f7V=_oz(z,18,e2V,t1V,gg)
_(o6V,f7V)
_(x5V,o6V)
var c8V=_n('view')
_rz(z,c8V,'class',19,e2V,t1V,gg)
var h9V=_oz(z,20,e2V,t1V,gg)
_(c8V,h9V)
_(x5V,c8V)
_(b3V,x5V)
return b3V
}
lYV.wxXCkey=2
_2z(z,14,aZV,e,s,gg,lYV,'field','sindex','sindex')
_(oPV,xQV)
_(r,oPV)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_22";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_22();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/quote/st-eft-recommend/components/etfItem.wxml'] = [$gwx6_XC_22, './pages/quote/st-eft-recommend/components/etfItem.wxml'];else __wxAppCode__['pages/quote/st-eft-recommend/components/etfItem.wxml'] = $gwx6_XC_22( './pages/quote/st-eft-recommend/components/etfItem.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/quote/st-eft-recommend/components/etfItem.wxss'] = setCssToHead([".",[1],"etf-item.",[1],"data-v-24c34fb6{background:#fff;border:.133vmin solid #dcdfe6;border-radius:2.133vmin;box-shadow:0 1.067vmin 1.067vmin rgba(0,0,0,.04);display:flex;height:19.067vmin;position:relative}\n.",[1],"etf-item .",[1],"etf-item-inner.",[1],"data-v-24c34fb6{display:flex;justify-content:space-between;margin:4vmin 4.267vmin 0;width:100%}\n.",[1],"etf-item .",[1],"etf-item-inner .",[1],"top-img.",[1],"data-v-24c34fb6{height:2.667vmin;left:3.2vmin;position:absolute;top:-1.6vmin;width:10.133vmin}\n.",[1],"etf-item .",[1],"etf-item-inner .",[1],"etf-name.",[1],"data-v-24c34fb6{color:#262e40;font-size:4.267vmin;font-weight:500;line-height:6vmin;margin-bottom:.933vmin}\n.",[1],"etf-item .",[1],"etf-item-inner .",[1],"etf-symbol.",[1],"data-v-24c34fb6{align-items:center;display:flex}\n.",[1],"etf-item .",[1],"etf-item-inner .",[1],"etf-symbol .",[1],"market-img.",[1],"data-v-24c34fb6{height:2.667vmin;margin-right:1.067vmin;width:3.733vmin}\n.",[1],"etf-item .",[1],"etf-item-inner .",[1],"etf-symbol .",[1],"etf-code.",[1],"data-v-24c34fb6{color:#7a8499;font-size:3.2vmin;font-weight:400;line-height:4.533vmin}\n.",[1],"etf-item .",[1],"etf-item-inner .",[1],"field-item.",[1],"data-v-24c34fb6{text-align:right}\n.",[1],"etf-item .",[1],"etf-item-inner .",[1],"field-value.",[1],"data-v-24c34fb6{color:#262e40;font-size:4.267vmin;font-weight:500;line-height:6vmin;margin-bottom:.4vmin}\n.",[1],"etf-item .",[1],"etf-item-inner .",[1],"field-value.",[1],"red.",[1],"data-v-24c34fb6{color:#e63535}\n.",[1],"etf-item .",[1],"etf-item-inner .",[1],"field-value.",[1],"green.",[1],"data-v-24c34fb6{color:#1caa3c}\n.",[1],"etf-item .",[1],"etf-item-inner .",[1],"field-name.",[1],"data-v-24c34fb6{color:#7a8499;font-size:3.2vmin;font-weight:400;line-height:4.533vmin}\n",],undefined,{path:"./pages/quote/st-eft-recommend/components/etfItem.wxss"});
}$gwx6_XC_23=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_23 || [];
function gz$gwx6_XC_23_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_23_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_23_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_23_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_div data-v-43580a4c'])
Z([[2,'&&'],[[2,'!'],[[7],[3,'hasRecEtf']]],[[7],[3,'etflistReady']]])
Z([3,'eft-desc _div data-v-43580a4c'])
Z([3,'unhas-recommend-etf _div data-v-43580a4c'])
Z([3,'“暂无该个股相关ETF，可关注以下人气ETF”'])
Z([3,'__e'])
Z([3,'swiper-wrapper-etf-recommend _div data-v-43580a4c'])
Z([[4],[[5],[[4],[[5],[[5],[1,'change']],[[4],[[5],[[4],[[5],[[5],[1,'currentChange']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'#98A0B3'])
Z([3,'#DCDFE6'])
Z([1,true])
Z([3,'18rpx'])
Z(z[11])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'etfList']])
Z(z[13])
Z([3,'swiper-item-etf-recommend _div data-v-43580a4c'])
Z([3,'__l'])
Z(z[5])
Z([3,'data-v-43580a4c'])
Z([[4],[[5],[[4],[[5],[[5],[1,'^goETFDetail']],[[4],[[5],[[4],[[5],[1,'goETFDetail']]]]]]]]])
Z([[7],[3,'item']])
Z([[2,'+'],[1,'79346fae-1-'],[[7],[3,'index']]])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_23_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_23_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_23=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_23=true;
var x=['./pages/quote/st-eft-recommend/components/etfSwiperMp.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_23_1()
var cAW=_n('view')
_rz(z,cAW,'class',0,e,s,gg)
var oBW=_v()
_(cAW,oBW)
if(_oz(z,1,e,s,gg)){oBW.wxVkey=1
var lCW=_n('view')
_rz(z,lCW,'class',2,e,s,gg)
var aDW=_n('view')
_rz(z,aDW,'class',3,e,s,gg)
var tEW=_oz(z,4,e,s,gg)
_(aDW,tEW)
_(lCW,aDW)
_(oBW,lCW)
}
var eFW=_mz(z,'view',['bindchange',5,'class',1,'data-event-opts',2,'indicatorActiveColor',3,'indicatorColor',4,'indicatorDots',5,'nextMargin',6,'previousMargin',7],[],e,s,gg)
var bGW=_v()
_(eFW,bGW)
var oHW=function(oJW,xIW,fKW,gg){
var hMW=_n('view')
_rz(z,hMW,'class',17,oJW,xIW,gg)
var oNW=_mz(z,'etf-item',['bind:__l',18,'bind:goETFDetail',1,'class',2,'data-event-opts',3,'item',4,'vueId',5],[],oJW,xIW,gg)
_(hMW,oNW)
_(fKW,hMW)
return fKW
}
bGW.wxXCkey=4
_2z(z,15,oHW,e,s,gg,bGW,'item','index','index')
_(cAW,eFW)
oBW.wxXCkey=1
_(r,cAW)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_23";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_23();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/quote/st-eft-recommend/components/etfSwiperMp.wxml'] = [$gwx6_XC_23, './pages/quote/st-eft-recommend/components/etfSwiperMp.wxml'];else __wxAppCode__['pages/quote/st-eft-recommend/components/etfSwiperMp.wxml'] = $gwx6_XC_23( './pages/quote/st-eft-recommend/components/etfSwiperMp.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/quote/st-eft-recommend/components/etfSwiperMp.wxss'] = setCssToHead([".",[1],"eft-desc.",[1],"data-v-43580a4c{color:#7a8499;font-size:3.2vmin;height:7.733vmin;line-height:4.533vmin;text-align:center}\n.",[1],"eft-desc .",[1],"unhas-recommend-etf.",[1],"data-v-43580a4c{color:#ff891e}\n.",[1],"swiper-wrapper-etf-recommend.",[1],"data-v-43580a4c{height:19.067vmin;margin-bottom:5.333vmin;margin-left:4vmin;width:92vmin}\n.",[1],"swiper-wrapper-etf-recommend .",[1],"swiper-item-etf-recommend.",[1],"data-v-43580a4c{height:19.067vmin;width:92vmin}\n.",[1],"data-v-43580a4c .",[1],"wx-swiper-dots-horizontal .",[1],"wx-swiper-dot{border-radius:.667vmin!important;height:.8vmin!important;margin:0 .667vmin!important;width:1.6vmin!important}\n.",[1],"data-v-43580a4c .",[1],"wx-swiper-dots-horizontal .",[1],"wx-swiper-dot-active{border-radius:.667vmin!important;height:.8vmin!important;margin:0 .667vmin!important;width:3.2vmin!important}\n.",[1],"data-v-43580a4c .",[1],"uni-swiper-dot{opacity:.2}\n.",[1],"data-v-43580a4c .",[1],"uni-swiper-dot,.",[1],"data-v-43580a4c .",[1],"uni-swiper-dot-active{background:#fff;border-radius:1.067vmin;border-radius:.6vmin;height:.8vmin!important;width:3.2vmin!important}\n.",[1],"data-v-43580a4c .",[1],"uni-swiper-dot-active{opacity:.65}\n",],undefined,{path:"./pages/quote/st-eft-recommend/components/etfSwiperMp.wxss"});
}$gwx6_XC_24=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_24 || [];
function gz$gwx6_XC_24_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_24_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_24_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_24_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'etf-recommend-mp _div data-v-dbc94d8a'])
Z([3,'__l'])
Z([3,'data-v-dbc94d8a'])
Z([[6],[[7],[3,'ETFInfo']],[3,'label']])
Z([[6],[[7],[3,'ETFInfo']],[3,'title']])
Z([3,'c0abe5d8-1'])
Z(z[1])
Z([3,'__e'])
Z(z[7])
Z(z[2])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'^closeMiniapply']],[[4],[[5],[[4],[[5],[1,'closeMiniapply']]]]]]]],[[4],[[5],[[5],[1,'^setTradeStock']],[[4],[[5],[[4],[[5],[1,'setTradeStock']]]]]]]]])
Z([[7],[3,'RecommendETFList']])
Z([[7],[3,'etflistReady']])
Z([[7],[3,'hasRecEtf']])
Z([3,'c0abe5d8-2'])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_24_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_24_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_24=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_24=true;
var x=['./pages/quote/st-eft-recommend/src/mp.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_24_1()
var oPW=_n('view')
_rz(z,oPW,'class',0,e,s,gg)
var lQW=_mz(z,'etf-info',['bind:__l',1,'class',1,'label',2,'title',3,'vueId',4],[],e,s,gg)
_(oPW,lQW)
var aRW=_mz(z,'etf-swiper-mp',['bind:__l',6,'bind:closeMiniapply',1,'bind:setTradeStock',2,'class',3,'data-event-opts',4,'etfList',5,'etflistReady',6,'hasRecEtf',7,'vueId',8],[],e,s,gg)
_(oPW,aRW)
_(r,oPW)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_24";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_24();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/quote/st-eft-recommend/src/mp.wxml'] = [$gwx6_XC_24, './pages/quote/st-eft-recommend/src/mp.wxml'];else __wxAppCode__['pages/quote/st-eft-recommend/src/mp.wxml'] = $gwx6_XC_24( './pages/quote/st-eft-recommend/src/mp.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/quote/st-eft-recommend/src/mp.wxss'] = setCssToHead([],undefined,{path:"./pages/quote/st-eft-recommend/src/mp.wxss"});
}$gwx6_XC_25=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_25 || [];
function gz$gwx6_XC_25_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_25_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_25_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_25_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'btn-wrapper _div data-v-381738da'])
Z([[2,'!'],[[7],[3,'accountStatus']]])
Z([3,'un-bind _div data-v-381738da'])
Z([3,'__e'])
Z([[4],[[5],[[5],[[5],[[5],[1,'bind-btn']],[1,'_div']],[1,'data-v-381738da']],[[7],[3,'theme']]]])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'bindAccount']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'登录已有账户'])
Z(z[3])
Z([[4],[[5],[[5],[[5],[[5],[1,'open-btn']],[1,'_div']],[1,'data-v-381738da']],[[7],[3,'theme']]]])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'openAccount']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'立即开户'])
Z([3,'has-bind _div data-v-381738da'])
Z(z[3])
Z([[4],[[5],[[5],[[5],[[5],[1,'trade-btn']],[1,'_div']],[1,'data-v-381738da']],[[7],[3,'theme']]]])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'toTrade']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'立即交易'])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_25_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_25_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_25=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_25=true;
var x=['./pages/quote/st-mini-apply/components/bottomButton.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_25_1()
var eTW=_n('view')
_rz(z,eTW,'class',0,e,s,gg)
var bUW=_v()
_(eTW,bUW)
if(_oz(z,1,e,s,gg)){bUW.wxVkey=1
var oVW=_n('view')
_rz(z,oVW,'class',2,e,s,gg)
var xWW=_mz(z,'view',['bindtap',3,'class',1,'data-event-opts',2],[],e,s,gg)
var oXW=_oz(z,6,e,s,gg)
_(xWW,oXW)
_(oVW,xWW)
var fYW=_mz(z,'view',['bindtap',7,'class',1,'data-event-opts',2],[],e,s,gg)
var cZW=_oz(z,10,e,s,gg)
_(fYW,cZW)
_(oVW,fYW)
_(bUW,oVW)
}
else{bUW.wxVkey=2
var h1W=_n('view')
_rz(z,h1W,'class',11,e,s,gg)
var o2W=_mz(z,'view',['bindtap',12,'class',1,'data-event-opts',2],[],e,s,gg)
var c3W=_oz(z,15,e,s,gg)
_(o2W,c3W)
_(h1W,o2W)
_(bUW,h1W)
}
bUW.wxXCkey=1
_(r,eTW)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_25";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_25();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/quote/st-mini-apply/components/bottomButton.wxml'] = [$gwx6_XC_25, './pages/quote/st-mini-apply/components/bottomButton.wxml'];else __wxAppCode__['pages/quote/st-mini-apply/components/bottomButton.wxml'] = $gwx6_XC_25( './pages/quote/st-mini-apply/components/bottomButton.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/quote/st-mini-apply/components/bottomButton.wxss'] = setCssToHead([".",[1],"btn-wrapper.",[1],"data-v-381738da{margin:5.333vmin 3.2vmin 1.333vmin}\n.",[1],"btn-wrapper .",[1],"un-bind.",[1],"data-v-381738da{display:flex;justify-content:space-between}\n.",[1],"btn-wrapper .",[1],"un-bind .",[1],"bind-btn.",[1],"data-v-381738da,.",[1],"btn-wrapper .",[1],"un-bind .",[1],"open-btn.",[1],"data-v-381738da{background:rgba(230,53,53,.05);border:.267vmin solid rgba(230,53,53,.2);border-radius:1.067vmin;color:#e63535;font-size:4.267vmin;font-weight:600;height:11.733vmin;line-height:11.733vmin;text-align:center;width:45.2vmin}\n.",[1],"btn-wrapper .",[1],"un-bind .",[1],"bind-btn.",[1],"blue-theme.",[1],"data-v-381738da,.",[1],"btn-wrapper .",[1],"un-bind .",[1],"open-btn.",[1],"blue-theme.",[1],"data-v-381738da{color:#3077ec}\n.",[1],"btn-wrapper .",[1],"un-bind .",[1],"open-btn.",[1],"data-v-381738da{background:#e63535;border:.267vmin solid #e63535;color:#fff}\n.",[1],"btn-wrapper .",[1],"un-bind .",[1],"open-btn.",[1],"blue-theme.",[1],"data-v-381738da{background:#3077ec}\n.",[1],"btn-wrapper .",[1],"has-bind .",[1],"trade-btn.",[1],"data-v-381738da{background:#e63535;border-radius:1.067vmin;color:#fff;font-size:4.267vmin;font-weight:600;height:11.733vmin;line-height:11.733vmin;text-align:center;width:100%}\n.",[1],"btn-wrapper .",[1],"has-bind .",[1],"trade-btn.",[1],"blue-theme.",[1],"data-v-381738da{background:#3077ec}\n",],undefined,{path:"./pages/quote/st-mini-apply/components/bottomButton.wxss"});
}$gwx6_XC_26=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_26 || [];
function gz$gwx6_XC_26_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_26_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_26_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_26_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'dealer-list _div data-v-6f4acfdb'])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'currentList']])
Z(z[1])
Z([3,'dealer-list-item _div data-v-6f4acfdb'])
Z([3,'dealer-icon _div data-v-6f4acfdb'])
Z([3,'icon _img data-v-6f4acfdb'])
Z([[6],[[7],[3,'item']],[3,'icon']])
Z([3,'dealer-info _div data-v-6f4acfdb'])
Z([3,'name _div data-v-6f4acfdb'])
Z([a,[[2,'+'],[[2,'+'],[1,''],[[6],[[7],[3,'item']],[3,'name']]],[1,'']]])
Z([[6],[[7],[3,'item']],[3,'maintain']])
Z([3,'maintain _span data-v-6f4acfdb'])
Z([3,'(维护中)'])
Z([3,'desc _div data-v-6f4acfdb'])
Z([a,[[2,'+'],[[2,'+'],[1,''],[[6],[[7],[3,'item']],[3,'desc']]],[1,'']]])
Z([3,'label _div data-v-6f4acfdb'])
Z([3,'key'])
Z([3,'each'])
Z([[6],[[7],[3,'item']],[3,'intro']])
Z(z[18])
Z([[4],[[5],[[5],[[5],[[5],[1,'label-item']],[1,'_div']],[1,'data-v-6f4acfdb']],[[7],[3,'theme']]]])
Z([a,[[2,'+'],[[2,'+'],[1,''],[[7],[3,'each']]],[1,'']]])
Z([3,'__e'])
Z([[4],[[5],[[5],[[5],[[5],[1,'toapply-btn']],[1,'_div']],[1,'data-v-6f4acfdb']],[[7],[3,'theme']]]])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'dealerAction']],[[4],[[5],[1,'$0']]]],[[4],[[5],[[4],[[5],[[4],[[5],[[5],[[5],[[5],[1,'currentList']],[1,'']],[[7],[3,'index']]],[1,'code']]]]]]]]]]]]]]])
Z([a,[[2,'+'],[[2,'+'],[1,''],[[7],[3,'currentBtnText']]],[1,'']]])
Z([3,'dealer-list-more _div data-v-6f4acfdb'])
Z([3,'更多券商接入中'])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_26_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_26_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_26=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_26=true;
var x=['./pages/quote/st-mini-apply/components/dealerList.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_26_1()
var l5W=_n('view')
_rz(z,l5W,'class',0,e,s,gg)
var a6W=_v()
_(l5W,a6W)
var t7W=function(b9W,e8W,o0W,gg){
var oBX=_n('view')
_rz(z,oBX,'class',5,b9W,e8W,gg)
var fCX=_n('view')
_rz(z,fCX,'class',6,b9W,e8W,gg)
var cDX=_mz(z,'image',['alt',-1,'class',7,'src',1],[],b9W,e8W,gg)
_(fCX,cDX)
_(oBX,fCX)
var hEX=_n('view')
_rz(z,hEX,'class',9,b9W,e8W,gg)
var oFX=_n('view')
_rz(z,oFX,'class',10,b9W,e8W,gg)
var oHX=_oz(z,11,b9W,e8W,gg)
_(oFX,oHX)
var cGX=_v()
_(oFX,cGX)
if(_oz(z,12,b9W,e8W,gg)){cGX.wxVkey=1
var lIX=_n('label')
_rz(z,lIX,'class',13,b9W,e8W,gg)
var aJX=_oz(z,14,b9W,e8W,gg)
_(lIX,aJX)
_(cGX,lIX)
}
cGX.wxXCkey=1
_(hEX,oFX)
var tKX=_n('view')
_rz(z,tKX,'class',15,b9W,e8W,gg)
var eLX=_oz(z,16,b9W,e8W,gg)
_(tKX,eLX)
_(hEX,tKX)
var bMX=_n('view')
_rz(z,bMX,'class',17,b9W,e8W,gg)
var oNX=_v()
_(bMX,oNX)
var xOX=function(fQX,oPX,cRX,gg){
var oTX=_n('view')
_rz(z,oTX,'class',22,fQX,oPX,gg)
var cUX=_oz(z,23,fQX,oPX,gg)
_(oTX,cUX)
_(cRX,oTX)
return cRX
}
oNX.wxXCkey=2
_2z(z,20,xOX,b9W,e8W,gg,oNX,'each','key','key')
_(hEX,bMX)
_(oBX,hEX)
var oVX=_mz(z,'view',['bindtap',24,'class',1,'data-event-opts',2],[],b9W,e8W,gg)
var lWX=_oz(z,27,b9W,e8W,gg)
_(oVX,lWX)
_(oBX,oVX)
_(o0W,oBX)
return o0W
}
a6W.wxXCkey=2
_2z(z,3,t7W,e,s,gg,a6W,'item','index','index')
var aXX=_n('view')
_rz(z,aXX,'class',28,e,s,gg)
var tYX=_oz(z,29,e,s,gg)
_(aXX,tYX)
_(l5W,aXX)
_(r,l5W)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_26";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_26();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/quote/st-mini-apply/components/dealerList.wxml'] = [$gwx6_XC_26, './pages/quote/st-mini-apply/components/dealerList.wxml'];else __wxAppCode__['pages/quote/st-mini-apply/components/dealerList.wxml'] = $gwx6_XC_26( './pages/quote/st-mini-apply/components/dealerList.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/quote/st-mini-apply/components/dealerList.wxss'] = setCssToHead([".",[1],"dealer-list-item.",[1],"data-v-6f4acfdb{border-bottom:.133vmin solid #e9ebf0;display:flex;height:26.4vmin;justify-content:space-between;margin:0 3.2vmin}\n.",[1],"dealer-list-item .",[1],"dealer-icon.",[1],"data-v-6f4acfdb{margin-top:5.067vmin}\n.",[1],"dealer-list-item .",[1],"dealer-icon .",[1],"icon.",[1],"data-v-6f4acfdb{height:5.6vmin;width:5.6vmin}\n.",[1],"dealer-list-item .",[1],"dealer-info.",[1],"data-v-6f4acfdb{flex:1;margin-left:2.667vmin;margin-top:4.267vmin;text-align:left}\n.",[1],"dealer-list-item .",[1],"dealer-info .",[1],"name.",[1],"data-v-6f4acfdb{color:#262e40;font-size:4.267vmin;font-weight:500;line-height:5.867vmin}\n.",[1],"dealer-list-item .",[1],"dealer-info .",[1],"name .",[1],"maintain.",[1],"data-v-6f4acfdb{color:#98a0b3;font-size:3.733vmin;font-weight:400;margin-left:1.6vmin}\n.",[1],"dealer-list-item .",[1],"dealer-info .",[1],"desc.",[1],"data-v-6f4acfdb{color:#475166;font-size:3.2vmin;margin:1.067vmin auto 2.133vmin}\n.",[1],"dealer-list-item .",[1],"dealer-info .",[1],"label.",[1],"data-v-6f4acfdb{display:flex}\n.",[1],"dealer-list-item .",[1],"dealer-info .",[1],"label-item.",[1],"data-v-6f4acfdb{border:.133vmin solid rgba(230,53,53,.4);border-radius:.533vmin;color:#e63535;font-size:2.667vmin;height:3.733vmin;line-height:4vmin;margin-right:1.333vmin;padding:0 1.067vmin}\n.",[1],"dealer-list-item .",[1],"dealer-info .",[1],"label-item.",[1],"blue-theme.",[1],"data-v-6f4acfdb{border:.267vmin solid rgba(48,119,236,.5);color:#3077ec}\n.",[1],"dealer-list-item .",[1],"toapply-btn.",[1],"data-v-6f4acfdb{align-self:center;background:#e63535;border-radius:1.067vmin;color:#fff;font-size:3.2vmin;font-weight:600;height:7.467vmin;line-height:7.467vmin;text-align:center;width:13.867vmin}\n.",[1],"dealer-list-item .",[1],"toapply-btn.",[1],"blue-theme.",[1],"data-v-6f4acfdb{background-color:#3077ec}\n.",[1],"dealer-list-more.",[1],"data-v-6f4acfdb{color:#7a8499;font-size:3.2vmin;font-weight:400;margin-top:4.267vmin;text-align:center}\n",],undefined,{path:"./pages/quote/st-mini-apply/components/dealerList.wxss"});
}$gwx6_XC_27=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_27 || [];
function gz$gwx6_XC_27_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_27_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_27_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_27_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'higher-dealer _div data-v-7ed6dc89'])
Z([3,'__e'])
Z([3,'higher-dealer-wrapper _div data-v-7ed6dc89'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'showDealerlist']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'dealer-icon _div data-v-7ed6dc89'])
Z([3,'icon _img data-v-7ed6dc89'])
Z([[6],[[7],[3,'currentBroker']],[3,'icon']])
Z([3,'dealer-name _div data-v-7ed6dc89'])
Z([a,[[2,'+'],[[2,'+'],[1,''],[[2,'||'],[[6],[[7],[3,'currentBroker']],[3,'name']],[1,'']]],[1,'']]])
Z([[6],[[7],[3,'currentBroker']],[3,'maintain']])
Z([3,'dealer-maintain _div data-v-7ed6dc89'])
Z([3,'(维护中)'])
Z([3,'line _div data-v-7ed6dc89'])
Z([3,'dealer-desc _div data-v-7ed6dc89'])
Z([a,[[2,'+'],[[2,'+'],[1,''],[[2,'||'],[[6],[[7],[3,'currentBroker']],[3,'desc']],[1,'']]],[1,'']]])
Z([3,'show-more-icon _div data-v-7ed6dc89'])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_27_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_27_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_27=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_27=true;
var x=['./pages/quote/st-mini-apply/components/highestBroker.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_27_1()
var b1X=_n('view')
_rz(z,b1X,'class',0,e,s,gg)
var o2X=_mz(z,'view',['bindtap',1,'class',1,'data-event-opts',2],[],e,s,gg)
var o4X=_n('view')
_rz(z,o4X,'class',4,e,s,gg)
var f5X=_mz(z,'image',['alt',-1,'class',5,'src',1],[],e,s,gg)
_(o4X,f5X)
_(o2X,o4X)
var c6X=_n('view')
_rz(z,c6X,'class',7,e,s,gg)
var h7X=_oz(z,8,e,s,gg)
_(c6X,h7X)
_(o2X,c6X)
var x3X=_v()
_(o2X,x3X)
if(_oz(z,9,e,s,gg)){x3X.wxVkey=1
var o8X=_n('view')
_rz(z,o8X,'class',10,e,s,gg)
var c9X=_oz(z,11,e,s,gg)
_(o8X,c9X)
_(x3X,o8X)
}
var o0X=_n('view')
_rz(z,o0X,'class',12,e,s,gg)
_(o2X,o0X)
var lAY=_n('view')
_rz(z,lAY,'class',13,e,s,gg)
var aBY=_oz(z,14,e,s,gg)
_(lAY,aBY)
_(o2X,lAY)
var tCY=_n('view')
_rz(z,tCY,'class',15,e,s,gg)
_(o2X,tCY)
x3X.wxXCkey=1
_(b1X,o2X)
_(r,b1X)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_27";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_27();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/quote/st-mini-apply/components/highestBroker.wxml'] = [$gwx6_XC_27, './pages/quote/st-mini-apply/components/highestBroker.wxml'];else __wxAppCode__['pages/quote/st-mini-apply/components/highestBroker.wxml'] = $gwx6_XC_27( './pages/quote/st-mini-apply/components/highestBroker.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/quote/st-mini-apply/components/highestBroker.wxss'] = setCssToHead([".",[1],"higher-dealer-wrapper.",[1],"data-v-7ed6dc89{color:#262e40;display:flex;height:5.6vmin;line-height:5.6vmin;margin:auto 3.2vmin}\n.",[1],"higher-dealer-wrapper .",[1],"dealer-icon .",[1],"icon.",[1],"data-v-7ed6dc89{height:5.6vmin;width:5.6vmin}\n.",[1],"higher-dealer-wrapper .",[1],"dealer-name.",[1],"data-v-7ed6dc89{font-size:3.733vmin;font-weight:500;margin-left:2.133vmin}\n.",[1],"higher-dealer-wrapper .",[1],"dealer-maintain.",[1],"data-v-7ed6dc89{color:#7a8499;font-size:3.2vmin;margin-left:1.6vmin}\n.",[1],"higher-dealer-wrapper .",[1],"line.",[1],"data-v-7ed6dc89{background:#dcdfe6;height:3.867vmin;margin:.933vmin 1.333vmin .933vmin 2.133vmin;width:.133vmin}\n.",[1],"higher-dealer-wrapper .",[1],"dealer-desc.",[1],"data-v-7ed6dc89{color:#7a8499;flex:1;font-size:3.2vmin;text-align:left}\n.",[1],"higher-dealer-wrapper .",[1],"show-more-icon.",[1],"data-v-7ed6dc89{background:url(https://st.gtimg.com/design/8545236f84a7ec7055aace8f85f7ca34.svg) no-repeat;background-size:100% 100%;height:4.267vmin;margin-top:.667vmin;width:4.267vmin}\n",],undefined,{path:"./pages/quote/st-mini-apply/components/highestBroker.wxss"});
}$gwx6_XC_28=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_28 || [];
function gz$gwx6_XC_28_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_28_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_28_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_28_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showMiniApply']])
Z([3,'__l'])
Z([3,'__e'])
Z([3,'mini-apply-sheet data-v-7bf1d09c vue-ref'])
Z([[4],[[5],[[4],[[5],[[5],[1,'^closeSemimask']],[[4],[[5],[[4],[[5],[1,'closeSemimask']]]]]]]]])
Z([3,'semimask'])
Z([3,'27ff211f-1'])
Z([[4],[[5],[1,'default']]])
Z([3,'transition-container _div data-v-7bf1d09c'])
Z([[2,'+'],[[2,'+'],[[2,'+'],[1,'transform:'],[[7],[3,'currentTransform']]],[1,';']],[[2,'+'],[[2,'+'],[1,'height:'],[[2,'+'],[[7],[3,'currentHeight']],[1,'px']]],[1,';']]])
Z([[4],[[5],[[5],[[5],[[5],[1,'transition-left']],[1,'_div']],[1,'data-v-7bf1d09c']],[[7],[3,'animateClass']]]])
Z([3,'action-sheet-head _div data-v-7bf1d09c'])
Z([3,'title _div data-v-7bf1d09c'])
Z([a,[[2,'+'],[[2,'+'],[1,''],[[7],[3,'miniApplyTitle']]],[1,'']]])
Z(z[2])
Z([3,'right _div data-v-7bf1d09c'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'closeMiniApply']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'close _div data-v-7bf1d09c'])
Z([3,'mini-apply-slot'])
Z([[7],[3,'accountStatus']])
Z(z[1])
Z([3,'scoped-ref'])
Z([[2,'!'],[[7],[3,'accountStatus']]])
Z(z[1])
Z(z[2])
Z([3,'data-v-7bf1d09c'])
Z([[7],[3,'currentBroker']])
Z([[4],[[5],[[4],[[5],[[5],[1,'^showMoreDealer']],[[4],[[5],[[4],[[5],[1,'showMoreDealer']]]]]]]]])
Z([[2,'+'],[[2,'+'],[1,'27ff211f-2'],[1,',']],[1,'27ff211f-1']])
Z(z[19])
Z(z[1])
Z(z[2])
Z(z[2])
Z(z[2])
Z(z[25])
Z([[4],[[5],[[5],[[5],[[4],[[5],[[5],[1,'^bindAccount']],[[4],[[5],[[4],[[5],[1,'bindAccount']]]]]]]],[[4],[[5],[[5],[1,'^openAccount']],[[4],[[5],[[4],[[5],[1,'beforeOpenAccount']]]]]]]],[[4],[[5],[[5],[1,'^toTrade']],[[4],[[5],[[4],[[5],[1,'toTrade']]]]]]]]])
Z([[7],[3,'theme']])
Z([[2,'+'],[[2,'+'],[1,'27ff211f-3'],[1,',']],[1,'27ff211f-1']])
Z([[4],[[5],[[5],[[5],[[5],[1,'transition-right']],[1,'_div']],[1,'data-v-7bf1d09c']],[[7],[3,'animateClass']]]])
Z(z[11])
Z(z[2])
Z([3,'left _div data-v-7bf1d09c'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'showLeftpart']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'back _div data-v-7bf1d09c'])
Z(z[12])
Z([3,'请选择证券服务方'])
Z(z[2])
Z(z[15])
Z(z[16])
Z(z[17])
Z(z[1])
Z(z[2])
Z(z[25])
Z([[7],[3,'currentBtnText']])
Z([[7],[3,'currentList']])
Z([[4],[[5],[[4],[[5],[[5],[1,'^dealerAction']],[[4],[[5],[[4],[[5],[1,'dealerAction']]]]]]]]])
Z(z[36])
Z([[2,'+'],[[2,'+'],[1,'27ff211f-4'],[1,',']],[1,'27ff211f-1']])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_28_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_28_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_28=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_28=true;
var x=['./pages/quote/st-mini-apply/src/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_28_1()
var bEY=_v()
_(r,bEY)
if(_oz(z,0,e,s,gg)){bEY.wxVkey=1
var oFY=_mz(z,'semi-mask',['bind:__l',1,'bind:closeSemimask',1,'class',2,'data-event-opts',3,'data-ref',4,'vueId',5,'vueSlots',6],[],e,s,gg)
var xGY=_mz(z,'view',['class',8,'style',1],[],e,s,gg)
var oHY=_n('view')
_rz(z,oHY,'class',10,e,s,gg)
var cJY=_n('view')
_rz(z,cJY,'class',11,e,s,gg)
var hKY=_n('view')
_rz(z,hKY,'class',12,e,s,gg)
var oLY=_oz(z,13,e,s,gg)
_(hKY,oLY)
_(cJY,hKY)
var cMY=_mz(z,'view',['bindtap',14,'class',1,'data-event-opts',2],[],e,s,gg)
var oNY=_n('view')
_rz(z,oNY,'class',17,e,s,gg)
_(cMY,oNY)
_(cJY,cMY)
_(oHY,cJY)
var lOY=_n('slot')
_rz(z,lOY,'name',18,e,s,gg)
_(oHY,lOY)
var aPY=_mz(z,'scoped-slots-mini-apply-slot',['accountStatus',19,'bind:__l',1,'class',2],[],e,s,gg)
_(oHY,aPY)
var fIY=_v()
_(oHY,fIY)
if(_oz(z,22,e,s,gg)){fIY.wxVkey=1
var tQY=_mz(z,'highest-broker',['bind:__l',23,'bind:showMoreDealer',1,'class',2,'currentBroker',3,'data-event-opts',4,'vueId',5],[],e,s,gg)
_(fIY,tQY)
}
var eRY=_mz(z,'bottom-button',['accountStatus',29,'bind:__l',1,'bind:bindAccount',2,'bind:openAccount',3,'bind:toTrade',4,'class',5,'data-event-opts',6,'theme',7,'vueId',8],[],e,s,gg)
_(oHY,eRY)
fIY.wxXCkey=1
fIY.wxXCkey=3
_(xGY,oHY)
var bSY=_n('view')
_rz(z,bSY,'class',38,e,s,gg)
var oTY=_n('view')
_rz(z,oTY,'class',39,e,s,gg)
var xUY=_mz(z,'view',['bindtap',40,'class',1,'data-event-opts',2],[],e,s,gg)
var oVY=_n('view')
_rz(z,oVY,'class',43,e,s,gg)
_(xUY,oVY)
_(oTY,xUY)
var fWY=_n('view')
_rz(z,fWY,'class',44,e,s,gg)
var cXY=_oz(z,45,e,s,gg)
_(fWY,cXY)
_(oTY,fWY)
var hYY=_mz(z,'view',['bindtap',46,'class',1,'data-event-opts',2],[],e,s,gg)
var oZY=_n('view')
_rz(z,oZY,'class',49,e,s,gg)
_(hYY,oZY)
_(oTY,hYY)
_(bSY,oTY)
var c1Y=_mz(z,'dealer-list',['bind:__l',50,'bind:dealerAction',1,'class',2,'currentBtnText',3,'currentList',4,'data-event-opts',5,'theme',6,'vueId',7],[],e,s,gg)
_(bSY,c1Y)
_(xGY,bSY)
_(oFY,xGY)
_(bEY,oFY)
}
bEY.wxXCkey=1
bEY.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_28";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_28();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/quote/st-mini-apply/src/index.wxml'] = [$gwx6_XC_28, './pages/quote/st-mini-apply/src/index.wxml'];else __wxAppCode__['pages/quote/st-mini-apply/src/index.wxml'] = $gwx6_XC_28( './pages/quote/st-mini-apply/src/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/quote/st-mini-apply/src/index.wxss'] = setCssToHead([".",[1],"mini-apply-sheet.",[1],"data-v-7bf1d09c{position:fixed;z-index:102}\n.",[1],"mini-apply-sheet .",[1],"transition-left.",[1],"left-to-right.",[1],"data-v-7bf1d09c{animation:openLeftToRight-data-v-7bf1d09c .3s forwards}\n.",[1],"mini-apply-sheet .",[1],"transition-left.",[1],"right-to-left.",[1],"data-v-7bf1d09c{animation:openRightToLeft-data-v-7bf1d09c .3s forwards}\n.",[1],"mini-apply-sheet .",[1],"transition-right.",[1],"left-to-right.",[1],"data-v-7bf1d09c{animation:chooseLeftToRight-data-v-7bf1d09c .3s forwards}\n.",[1],"mini-apply-sheet .",[1],"transition-right.",[1],"right-to-left.",[1],"data-v-7bf1d09c{animation:chooseRightToLeft-data-v-7bf1d09c .3s forwards}\n@keyframes openLeftToRight-data-v-7bf1d09c{from{transform:translateX(0)}\nto{transform:translateX(-100%)}\n}@keyframes openRightToLeft-data-v-7bf1d09c{from{transform:translateX(-100%)}\nto{transform:translateX(0)}\n}@keyframes chooseLeftToRight-data-v-7bf1d09c{from{transform:translateX(100%)}\nto{transform:translateX(0)}\n}@keyframes chooseRightToLeft-data-v-7bf1d09c{from{transform:translateX(0)}\nto{transform:translateX(100%)}\n}.",[1],"mini-apply-sheet .",[1],"transition-container.",[1],"data-v-7bf1d09c{color:#262e40;overflow:hidden;transform-style:preserve-3d;transition:all .3s}\n.",[1],"mini-apply-sheet .",[1],"transition-container .",[1],"transition-left.",[1],"data-v-7bf1d09c,.",[1],"mini-apply-sheet .",[1],"transition-container.",[1],"data-v-7bf1d09c{background-color:#fff;border-radius:2.133vmin 2.133vmin 0 0;position:relative;width:100%}\n.",[1],"mini-apply-sheet .",[1],"transition-container .",[1],"transition-right.",[1],"data-v-7bf1d09c{background-color:#fff;position:absolute;top:0;transform:translateX(100%);width:100%}\n.",[1],"mini-apply-sheet .",[1],"action-sheet-head.",[1],"data-v-7bf1d09c{background-color:#fff;border-radius:2.133vmin 2.133vmin 0 0;font-size:4.267vmin;height:15.2vmin;position:relative}\n.",[1],"mini-apply-sheet .",[1],"action-sheet-head .",[1],"left.",[1],"data-v-7bf1d09c{left:0;position:absolute;top:0}\n.",[1],"mini-apply-sheet .",[1],"action-sheet-head .",[1],"left .",[1],"back.",[1],"data-v-7bf1d09c{background:url(https://st.gtimg.com/design/3692e4e3902e33fee430d1468fb3ecbf.svg) no-repeat;background-size:100% 100%;height:4.267vmin;margin-left:3.2vmin;margin-top:5.467vmin;width:4.267vmin}\n.",[1],"mini-apply-sheet .",[1],"action-sheet-head .",[1],"title.",[1],"data-v-7bf1d09c{color:#262e40;font-size:4.8vmin;font-weight:600;left:50%;line-height:15.2vmin;position:absolute;top:0;transform:translateX(-50%)}\n.",[1],"mini-apply-sheet .",[1],"action-sheet-head .",[1],"right.",[1],"data-v-7bf1d09c{position:absolute;right:0;top:0}\n.",[1],"mini-apply-sheet .",[1],"action-sheet-head .",[1],"right .",[1],"close.",[1],"data-v-7bf1d09c{background:url(https://st.gtimg.com/design/d52cb35e667f40ca34a8fa5b4ffa9d4e.svg) no-repeat;background-size:100% 100%;height:4.267vmin;margin-right:4.267vmin;margin-top:5.467vmin;width:4.267vmin}\n.",[1],"mini-apply-sheet .",[1],"action-sheet-head .",[1],"st-action-sheet-cancel.",[1],"data-v-7bf1d09c{position:absolute}\n.",[1],"mini-apply-sheet .",[1],"action-sheet-head .",[1],"st-action-sheet-cancel.",[1],"close.",[1],"data-v-7bf1d09c{right:0}\n.",[1],"mini-apply-sheet .",[1],"action-sheet-head .",[1],"st-action-sheet-cancel.",[1],"arrow-left.",[1],"data-v-7bf1d09c{left:0}\n.",[1],"data-v-7bf1d09c .",[1],"semi-mask-content{background:linear-gradient(0deg,#fff 10%,hsla(0,0%,100%,0) 0)!important}\n",],undefined,{path:"./pages/quote/st-mini-apply/src/index.wxss"});
}$gwx6_XC_29=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_29 || [];
function gz$gwx6_XC_29_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_29_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_29_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_29_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[4],[[5],[[5],[[5],[[5],[[5],[[5],[1,'details-btn']],[1,'flex']],[1,'show-float-button']],[1,'_div']],[1,'data-v-67f5eda5']],[[2,'?:'],[[7],[3,'isFromPyq']],[1,'pyq-mode'],[1,'']]]])
Z([3,'detail-btn-left flex flex-pack-justify _div data-v-67f5eda5'])
Z([3,'__e'])
Z([3,'btn-col-set comment-btn left _div data-v-67f5eda5'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'tapComment']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([[4],[[5],[[5],[[5],[[5],[1,'_div']],[1,'data-v-67f5eda5']],[[2,'?:'],[[7],[3,'showTradeIcon']],[1,'a-stock'],[1,'']]],[[4],[[5],[[2,'?:'],[[2,'==='],[[7],[3,'market']],[1,'p']],[1,'plate'],[1,'']]]]]])
Z([3,'icon-comment _img data-v-67f5eda5'])
Z([3,'https://st.gtimg.com/design/275f3e6dbf2eb8d53af2386b6859d324.png'])
Z([3,'btn-col-text-icon _div data-v-67f5eda5'])
Z([a,[[2,'+'],[[2,'+'],[1,''],[[2,'?:'],[[7],[3,'dataFetched']],[[6],[[7],[3,'bottomBarFormat']],[3,'commentFormat']],[1,'']]],[1,'']]])
Z([[7],[3,'isShowLfChooseIcon']])
Z(z[2])
Z([3,'btn-col-set left _div data-v-67f5eda5'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'toggleAdded']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'icon-choose _img data-v-67f5eda5'])
Z([[2,'?:'],[[7],[3,'stockAdded']],[1,'https://st.gtimg.com/design/1dfc46a2b8db85121f70fbe187ee9e7b.png'],[1,'https://st.gtimg.com/design/32cb0d3f67b441f15e3154486497a1b1.png']])
Z(z[8])
Z([a,[[2,'+'],[[2,'+'],[1,''],[[2,'?:'],[[7],[3,'dataFetched']],[[6],[[7],[3,'bottomBarFormat']],[3,'addedFormat']],[1,'']]],[1,'']]])
Z(z[2])
Z(z[12])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'tapShare']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([[6],[[7],[3,'didAgreeUserAgreement']],[3,'value']])
Z([3,'btn-col-set share-btn left data-v-67f5eda5'])
Z([3,'shareBtn'])
Z([3,'share'])
Z([3,'true'])
Z([3,'icon-share _img data-v-67f5eda5'])
Z([3,'https://st.gtimg.com/design/27682dd0b6e018fa4d5beed6bf144bf1.png'])
Z(z[8])
Z([a,[[2,'+'],[[2,'+'],[1,''],[[2,'?:'],[[7],[3,'dataFetched']],[[6],[[7],[3,'bottomBarFormat']],[3,'shareFormat']],[1,'']]],[1,'']]])
Z([3,'btn-col-set share-btn left _div data-v-67f5eda5'])
Z(z[23])
Z(z[25])
Z(z[26])
Z(z[27])
Z(z[8])
Z([a,z[29][1]])
Z([[7],[3,'showRemind']])
Z(z[2])
Z(z[12])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'tapRemind']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'icon-remind icon-remind-task _img data-v-67f5eda5'])
Z([3,'https://st.gtimg.com/design/801a4497c7357d3122a736a240b69ad6.png'])
Z(z[8])
Z([a,[[2,'+'],[[2,'+'],[1,''],[[2,'?:'],[[7],[3,'dataFetched']],[[6],[[7],[3,'bottomBarFormat']],[3,'remindFormat']],[1,'']]],[1,'']]])
Z([[2,'!'],[[7],[3,'isShowLfChooseIcon']]])
Z(z[2])
Z(z[12])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'tapMore']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'icon-more-dia _img data-v-67f5eda5'])
Z([3,'https://st.gtimg.com/design/befd592b80e30d16bf6e9f1e0808d5f8.png'])
Z(z[8])
Z([3,'更多'])
Z([[2,'&&'],[[7],[3,'etfData']],[[2,'||'],[[7],[3,'isIndex']],[[7],[3,'isPlate']]]])
Z(z[2])
Z([3,'btn-col-set _div data-v-67f5eda5'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'goIndxbk']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'buy-zs-bk _div data-v-67f5eda5'])
Z([a,[[2,'+'],[[2,'+'],[1,''],[[2,'?:'],[[7],[3,'isIndex']],[1,'买指数'],[1,'买板块']]],[1,'']]])
Z([[7],[3,'showChoose']])
Z(z[55])
Z([[7],[3,'isShowEtf']])
Z(z[2])
Z(z[57])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'showMiniApply']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([a,[[2,'+'],[[2,'+'],[1,''],[[2,'?:'],[[7],[3,'isAccountBind']],[1,'买相关ETF'],[1,'开户交易']]],[1,'']]])
Z([[2,'!=='],[[7],[3,'stockAdded']],[1,undefined]])
Z(z[2])
Z(z[57])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'tapChoose']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'查看自选'])
Z([[7],[3,'showHQ']])
Z(z[2])
Z(z[55])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'tapHQ']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'quote-choose _img data-v-67f5eda5'])
Z([3,'https://st.gtimg.com/image/mp-weapp/stock/hq.png'])
Z(z[8])
Z([3,'查看行情'])
Z([[2,'&&'],[[7],[3,'showTradeIcon']],[[7],[3,'tradeButtonReady']]])
Z([[4],[[5],[[5],[[5],[[5],[[5],[[5],[1,'btn-col-set']],[1,'flex-1']],[1,'btn-col-set-trade']],[1,'_div']],[1,'data-v-67f5eda5']],[[2,'?:'],[[7],[3,'showTradeType']],[1,'only-one'],[1,'']]]])
Z([[2,'==='],[[7],[3,'tradeButtonType']],[[6],[[7],[3,'TRADE_BUTTON_TYPE']],[3,'BUYSELL']]])
Z([3,'trade-button-wrapper _div data-v-67f5eda5'])
Z([3,'trade-button-bg _img data-v-67f5eda5'])
Z([3,'https://st.gtimg.com/design/bf2e8bcba2a0e2c365c2f6bac8de699c.png'])
Z(z[2])
Z([3,'trade-buy-button trade-item-btn _div data-v-67f5eda5'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'tapTrade']],[[4],[[5],[1,'buy']]]]]]]]]]])
Z(z[2])
Z([3,'trade-sell-button trade-item-btn _div data-v-67f5eda5'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'tapTrade']],[[4],[[5],[1,'sell']]]]]]]]]]])
Z([[2,'==='],[[7],[3,'tradeButtonType']],[[6],[[7],[3,'TRADE_BUTTON_TYPE']],[3,'IPO']]])
Z(z[2])
Z([3,'trade-button-wrapper-only-one _div data-v-67f5eda5'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[1,'tapTrade']]]]]]]]])
Z([3,'trade-item-btn _div data-v-67f5eda5'])
Z([3,'认购'])
Z([[2,'==='],[[7],[3,'tradeButtonType']],[[6],[[7],[3,'TRADE_BUTTON_TYPE']],[3,'DEBT']]])
Z(z[2])
Z(z[93])
Z(z[94])
Z(z[95])
Z([3,'交易'])
Z([3,'__l'])
Z(z[2])
Z(z[2])
Z(z[2])
Z(z[2])
Z([3,'data-v-67f5eda5'])
Z([[4],[[5],[[5],[[5],[[5],[[4],[[5],[[5],[1,'^toggleAdded']],[[4],[[5],[[4],[[5],[1,'tapDelChoose']]]]]]]],[[4],[[5],[[5],[1,'^tapChooseManage']],[[4],[[5],[[4],[[5],[1,'tapChooseManage']]]]]]]],[[4],[[5],[[5],[1,'^setTop']],[[4],[[5],[[4],[[5],[1,'tapSetTop']]]]]]]],[[4],[[5],[[5],[1,'^close']],[[4],[[5],[[4],[[5],[1,'tapMoreClose']]]]]]]]])
Z([[7],[3,'moreDialogVisible']])
Z([3,'6e62e624-1'])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_29_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_29_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_29=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_29=true;
var x=['./pages/quote/st-quote-bottom-bar/components/bottomBar/lite.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_29_1()
var l3Y=_n('view')
_rz(z,l3Y,'class',0,e,s,gg)
var o8Y=_n('view')
_rz(z,o8Y,'class',1,e,s,gg)
var cBZ=_mz(z,'view',['bindtap',2,'class',1,'data-event-opts',2],[],e,s,gg)
var hCZ=_n('view')
_rz(z,hCZ,'class',5,e,s,gg)
_(cBZ,hCZ)
var oDZ=_mz(z,'image',['class',6,'src',1],[],e,s,gg)
_(cBZ,oDZ)
var cEZ=_n('view')
_rz(z,cEZ,'class',8,e,s,gg)
var oFZ=_oz(z,9,e,s,gg)
_(cEZ,oFZ)
_(cBZ,cEZ)
_(o8Y,cBZ)
var x9Y=_v()
_(o8Y,x9Y)
if(_oz(z,10,e,s,gg)){x9Y.wxVkey=1
var lGZ=_mz(z,'view',['bindtap',11,'class',1,'data-event-opts',2],[],e,s,gg)
var aHZ=_mz(z,'image',['class',14,'src',1],[],e,s,gg)
_(lGZ,aHZ)
var tIZ=_n('view')
_rz(z,tIZ,'class',16,e,s,gg)
var eJZ=_oz(z,17,e,s,gg)
_(tIZ,eJZ)
_(lGZ,tIZ)
_(x9Y,lGZ)
}
var bKZ=_mz(z,'view',['bindtap',18,'class',1,'data-event-opts',2],[],e,s,gg)
var oLZ=_v()
_(bKZ,oLZ)
if(_oz(z,21,e,s,gg)){oLZ.wxVkey=1
var xMZ=_mz(z,'button',['class',22,'id',1,'openType',2,'plain',3],[],e,s,gg)
var oNZ=_mz(z,'image',['class',26,'src',1],[],e,s,gg)
_(xMZ,oNZ)
var fOZ=_n('view')
_rz(z,fOZ,'class',28,e,s,gg)
var cPZ=_oz(z,29,e,s,gg)
_(fOZ,cPZ)
_(xMZ,fOZ)
_(oLZ,xMZ)
}
else{oLZ.wxVkey=2
var hQZ=_mz(z,'view',['class',30,'id',1,'plain',2],[],e,s,gg)
var oRZ=_mz(z,'image',['class',33,'src',1],[],e,s,gg)
_(hQZ,oRZ)
var cSZ=_n('view')
_rz(z,cSZ,'class',35,e,s,gg)
var oTZ=_oz(z,36,e,s,gg)
_(cSZ,oTZ)
_(hQZ,cSZ)
_(oLZ,hQZ)
}
oLZ.wxXCkey=1
oLZ.wxXCkey=3
_(o8Y,bKZ)
var o0Y=_v()
_(o8Y,o0Y)
if(_oz(z,37,e,s,gg)){o0Y.wxVkey=1
var lUZ=_mz(z,'view',['bindtap',38,'class',1,'data-event-opts',2],[],e,s,gg)
var aVZ=_mz(z,'image',['class',41,'src',1],[],e,s,gg)
_(lUZ,aVZ)
var tWZ=_n('view')
_rz(z,tWZ,'class',43,e,s,gg)
var eXZ=_oz(z,44,e,s,gg)
_(tWZ,eXZ)
_(lUZ,tWZ)
_(o0Y,lUZ)
}
var fAZ=_v()
_(o8Y,fAZ)
if(_oz(z,45,e,s,gg)){fAZ.wxVkey=1
var bYZ=_mz(z,'view',['bindtap',46,'class',1,'data-event-opts',2],[],e,s,gg)
var oZZ=_mz(z,'image',['class',49,'src',1],[],e,s,gg)
_(bYZ,oZZ)
var x1Z=_n('view')
_rz(z,x1Z,'class',51,e,s,gg)
var o2Z=_oz(z,52,e,s,gg)
_(x1Z,o2Z)
_(bYZ,x1Z)
_(fAZ,bYZ)
}
x9Y.wxXCkey=1
o0Y.wxXCkey=1
fAZ.wxXCkey=1
_(l3Y,o8Y)
var a4Y=_v()
_(l3Y,a4Y)
if(_oz(z,53,e,s,gg)){a4Y.wxVkey=1
var f3Z=_mz(z,'view',['bindtap',54,'class',1,'data-event-opts',2],[],e,s,gg)
var c4Z=_n('view')
_rz(z,c4Z,'class',57,e,s,gg)
var h5Z=_oz(z,58,e,s,gg)
_(c4Z,h5Z)
_(f3Z,c4Z)
_(a4Y,f3Z)
}
var t5Y=_v()
_(l3Y,t5Y)
if(_oz(z,59,e,s,gg)){t5Y.wxVkey=1
var o6Z=_n('view')
_rz(z,o6Z,'class',60,e,s,gg)
var c7Z=_v()
_(o6Z,c7Z)
if(_oz(z,61,e,s,gg)){c7Z.wxVkey=1
var o8Z=_mz(z,'view',['bindtap',62,'class',1,'data-event-opts',2],[],e,s,gg)
var l9Z=_oz(z,65,e,s,gg)
_(o8Z,l9Z)
_(c7Z,o8Z)
}
else{c7Z.wxVkey=2
var a0Z=_v()
_(c7Z,a0Z)
if(_oz(z,66,e,s,gg)){a0Z.wxVkey=1
var tA1=_mz(z,'view',['bindtap',67,'class',1,'data-event-opts',2],[],e,s,gg)
var eB1=_oz(z,70,e,s,gg)
_(tA1,eB1)
_(a0Z,tA1)
}
a0Z.wxXCkey=1
}
c7Z.wxXCkey=1
_(t5Y,o6Z)
}
var e6Y=_v()
_(l3Y,e6Y)
if(_oz(z,71,e,s,gg)){e6Y.wxVkey=1
var bC1=_mz(z,'view',['bindtap',72,'class',1,'data-event-opts',2],[],e,s,gg)
var oD1=_mz(z,'image',['class',75,'src',1],[],e,s,gg)
_(bC1,oD1)
var xE1=_n('view')
_rz(z,xE1,'class',77,e,s,gg)
var oF1=_oz(z,78,e,s,gg)
_(xE1,oF1)
_(bC1,xE1)
_(e6Y,bC1)
}
var b7Y=_v()
_(l3Y,b7Y)
if(_oz(z,79,e,s,gg)){b7Y.wxVkey=1
var fG1=_n('view')
_rz(z,fG1,'class',80,e,s,gg)
var cH1=_v()
_(fG1,cH1)
if(_oz(z,81,e,s,gg)){cH1.wxVkey=1
var hI1=_n('view')
_rz(z,hI1,'class',82,e,s,gg)
var oJ1=_mz(z,'image',['class',83,'src',1],[],e,s,gg)
_(hI1,oJ1)
var cK1=_mz(z,'view',['bindtap',85,'class',1,'data-event-opts',2],[],e,s,gg)
_(hI1,cK1)
var oL1=_mz(z,'view',['bindtap',88,'class',1,'data-event-opts',2],[],e,s,gg)
_(hI1,oL1)
_(cH1,hI1)
}
else{cH1.wxVkey=2
var lM1=_v()
_(cH1,lM1)
if(_oz(z,91,e,s,gg)){lM1.wxVkey=1
var aN1=_mz(z,'view',['bindtap',92,'class',1,'data-event-opts',2],[],e,s,gg)
var tO1=_n('view')
_rz(z,tO1,'class',95,e,s,gg)
var eP1=_oz(z,96,e,s,gg)
_(tO1,eP1)
_(aN1,tO1)
_(lM1,aN1)
}
else{lM1.wxVkey=2
var bQ1=_v()
_(lM1,bQ1)
if(_oz(z,97,e,s,gg)){bQ1.wxVkey=1
var oR1=_mz(z,'view',['bindtap',98,'class',1,'data-event-opts',2],[],e,s,gg)
var xS1=_n('view')
_rz(z,xS1,'class',101,e,s,gg)
var oT1=_oz(z,102,e,s,gg)
_(xS1,oT1)
_(oR1,xS1)
_(bQ1,oR1)
}
bQ1.wxXCkey=1
}
lM1.wxXCkey=1
}
cH1.wxXCkey=1
_(b7Y,fG1)
}
var fU1=_mz(z,'more-dialog',['bind:__l',103,'bind:close',1,'bind:setTop',2,'bind:tapChooseManage',3,'bind:toggleAdded',4,'class',5,'data-event-opts',6,'visible',7,'vueId',8],[],e,s,gg)
_(l3Y,fU1)
a4Y.wxXCkey=1
t5Y.wxXCkey=1
e6Y.wxXCkey=1
b7Y.wxXCkey=1
_(r,l3Y)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_29";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_29();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/quote/st-quote-bottom-bar/components/bottomBar/lite.wxml'] = [$gwx6_XC_29, './pages/quote/st-quote-bottom-bar/components/bottomBar/lite.wxml'];else __wxAppCode__['pages/quote/st-quote-bottom-bar/components/bottomBar/lite.wxml'] = $gwx6_XC_29( './pages/quote/st-quote-bottom-bar/components/bottomBar/lite.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/quote/st-quote-bottom-bar/components/bottomBar/lite.wxss'] = setCssToHead([".",[1],"details-btn.",[1],"data-v-67f5eda5{background:#fff;border-top:.133vmin solid #e9ebf0;bottom:0;box-sizing:initial;font-size:2.667vmin;height:13.867vmin;left:0;padding-bottom:env(safe-area-inset-bottom);position:fixed;width:100%;z-index:100}\n.",[1],"details-btn.",[1],"pyq-mode.",[1],"data-v-67f5eda5{padding-bottom:0}\n.",[1],"details-btn .",[1],"detail-btn-left.",[1],"data-v-67f5eda5{box-sizing:border-box;flex:none;height:100%;padding:0 2vmin;width:54.133vmin}\n.",[1],"details-btn .",[1],"share-btn.",[1],"data-v-67f5eda5{height:100%;line-height:3.2vmin!important;padding:0!important}\n.",[1],"btn-col-set.",[1],"data-v-67f5eda5{background:#fff;border:0;color:#262e40;flex:1;font-size:2.667vmin;text-align:center}\n.",[1],"btn-col-set.",[1],"left.",[1],"data-v-67f5eda5{align-items:center;display:flex;flex-direction:column;justify-content:flex-start}\n.",[1],"buy-zs-bk.",[1],"data-v-67f5eda5{align-items:center;background:var(--color-red);border-radius:1.067vmin;color:#fff;display:flex;font-size:3.733vmin;font-weight:500;height:9.6vmin;justify-content:center;margin-top:2vmin;width:42.667vmin}\n.",[1],"btn-col-set-trade.",[1],"data-v-67f5eda5{align-items:center;display:flex;flex:0 0 46.133vmin;flex-wrap:nowrap;font-size:3.733vmin}\n.",[1],"btn-col-set-trade.",[1],"only-one.",[1],"data-v-67f5eda5{flex:0 0 24.267vmin}\n.",[1],"btn-col-set-trade .",[1],"trade-button-wrapper.",[1],"data-v-67f5eda5{height:9.6vmin;position:relative;width:42.933vmin}\n.",[1],"btn-col-set-trade .",[1],"trade-button-wrapper .",[1],"trade-button-bg.",[1],"data-v-67f5eda5{height:100%;left:0;position:absolute;top:0;width:100%}\n.",[1],"btn-col-set-trade .",[1],"trade-button-wrapper .",[1],"trade-item-btn.",[1],"data-v-67f5eda5{display:inline-block;height:9.6vmin;position:relative;width:49%;z-index:2}\n.",[1],"btn-col-set-trade .",[1],"trade-button-wrapper-only-one .",[1],"trade-item-btn.",[1],"data-v-67f5eda5{align-items:center;background-color:#e63535;border-radius:1.067vmin;color:#fff;display:flex;font-weight:500;height:9.6vmin;justify-content:center;width:42.667vmin}\n.",[1],"btn-col-text.",[1],"data-v-67f5eda5{font-size:2.667vmin;line-height:3.867vmin;margin-top:.533vmin}\n.",[1],"btn-col-text-icon.",[1],"data-v-67f5eda5{color:#262e40;font-weight:400!important;line-height:3.733vmin;margin-top:.533vmin}\n.",[1],"btn-col-set wx-label.",[1],"data-v-67f5eda5{display:inline-block}\n.",[1],"icon-choose.",[1],"data-v-67f5eda5,.",[1],"icon-comment.",[1],"data-v-67f5eda5,.",[1],"icon-more-dia.",[1],"data-v-67f5eda5,.",[1],"icon-remind.",[1],"data-v-67f5eda5,.",[1],"icon-share.",[1],"data-v-67f5eda5,.",[1],"quote-choose.",[1],"data-v-67f5eda5{background-size:24vmin 4.933vmin;display:inline-block}\n.",[1],"icon-choose.",[1],"data-v-67f5eda5,.",[1],"icon-comment.",[1],"data-v-67f5eda5,.",[1],"icon-more-dia.",[1],"data-v-67f5eda5,.",[1],"icon-remind.",[1],"data-v-67f5eda5,.",[1],"icon-share.",[1],"data-v-67f5eda5{background-size:5.867vmin 5.867vmin;height:5.867vmin;margin-top:1.867vmin;width:5.867vmin}\n.",[1],"a-stock.",[1],"data-v-67f5eda5{margin-left:10.667vmin}\n.",[1],"quote-choose.",[1],"data-v-67f5eda5{background-size:5.867vmin 5.867vmin;height:5.867vmin;margin-top:2.267vmin;width:5.867vmin}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/quote/st-quote-bottom-bar/components/bottomBar/lite.wxss:1:2009)",{path:"./pages/quote/st-quote-bottom-bar/components/bottomBar/lite.wxss"});
}$gwx6_XC_30=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_30 || [];
function gz$gwx6_XC_30_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_30_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_30_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_30_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'visible']])
Z([3,'__e'])
Z([3,'more_dialog_bg _div data-v-6400468a'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'close']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z(z[1])
Z([3,'bot_dialog_con _div data-v-6400468a'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e0']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'content _div data-v-6400468a'])
Z([3,'btn-wrapper _div data-v-6400468a'])
Z(z[1])
Z([3,'btn-item _div data-v-6400468a'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'goChooseManage']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'icon-group img _div data-v-6400468a'])
Z([3,'title _div data-v-6400468a'])
Z([3,'设置分组'])
Z(z[1])
Z(z[10])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'toggleAdded']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'icon-delete img _div data-v-6400468a'])
Z(z[13])
Z([3,'删除自选'])
Z(z[1])
Z(z[10])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'setTop']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'icon-set-top img _div data-v-6400468a'])
Z(z[13])
Z([3,'设置置顶'])
Z(z[1])
Z([3,'cancel-btn _div data-v-6400468a'])
Z(z[3])
Z([3,'取消'])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_30_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_30_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_30=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_30=true;
var x=['./pages/quote/st-quote-bottom-bar/components/moreDialog.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_30_1()
var hW1=_v()
_(r,hW1)
if(_oz(z,0,e,s,gg)){hW1.wxVkey=1
var oX1=_mz(z,'view',['bindtap',1,'class',1,'data-event-opts',2],[],e,s,gg)
var cY1=_mz(z,'view',['catchtap',4,'class',1,'data-event-opts',2],[],e,s,gg)
var oZ1=_n('view')
_rz(z,oZ1,'class',7,e,s,gg)
var l11=_n('view')
_rz(z,l11,'class',8,e,s,gg)
var a21=_mz(z,'view',['bindtap',9,'class',1,'data-event-opts',2],[],e,s,gg)
var t31=_n('view')
_rz(z,t31,'class',12,e,s,gg)
_(a21,t31)
var e41=_n('view')
_rz(z,e41,'class',13,e,s,gg)
var b51=_oz(z,14,e,s,gg)
_(e41,b51)
_(a21,e41)
_(l11,a21)
var o61=_mz(z,'view',['bindtap',15,'class',1,'data-event-opts',2],[],e,s,gg)
var x71=_n('view')
_rz(z,x71,'class',18,e,s,gg)
_(o61,x71)
var o81=_n('view')
_rz(z,o81,'class',19,e,s,gg)
var f91=_oz(z,20,e,s,gg)
_(o81,f91)
_(o61,o81)
_(l11,o61)
var c01=_mz(z,'view',['bindtap',21,'class',1,'data-event-opts',2],[],e,s,gg)
var hA2=_n('view')
_rz(z,hA2,'class',24,e,s,gg)
_(c01,hA2)
var oB2=_n('view')
_rz(z,oB2,'class',25,e,s,gg)
var cC2=_oz(z,26,e,s,gg)
_(oB2,cC2)
_(c01,oB2)
_(l11,c01)
_(oZ1,l11)
var oD2=_mz(z,'view',['bindtap',27,'class',1,'data-event-opts',2],[],e,s,gg)
var lE2=_oz(z,30,e,s,gg)
_(oD2,lE2)
_(oZ1,oD2)
_(cY1,oZ1)
_(oX1,cY1)
_(hW1,oX1)
}
hW1.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_30";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_30();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/quote/st-quote-bottom-bar/components/moreDialog.wxml'] = [$gwx6_XC_30, './pages/quote/st-quote-bottom-bar/components/moreDialog.wxml'];else __wxAppCode__['pages/quote/st-quote-bottom-bar/components/moreDialog.wxml'] = $gwx6_XC_30( './pages/quote/st-quote-bottom-bar/components/moreDialog.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/quote/st-quote-bottom-bar/components/moreDialog.wxss'] = setCssToHead([".",[1],"more_dialog_bg.",[1],"data-v-6400468a{align-items:flex-end;background-color:rgba(0,0,0,.4);bottom:0;display:flex;height:100vh;left:0;position:fixed;right:0;top:0;width:100%;z-index:103}\n.",[1],"more_dialog_bg .",[1],"bot_dialog_con.",[1],"data-v-6400468a{align-items:center;background-color:var(--fill-2);border-top-left-radius:2.667vmin;border-top-right-radius:2.667vmin;display:flex;flex-direction:column;justify-content:center;max-height:75%;padding-bottom:env(safe-area-inset-bottom);position:relative;width:100%}\n.",[1],"more_dialog_bg .",[1],"bot_dialog_con .",[1],"content.",[1],"data-v-6400468a{margin-bottom:4.8vmin;width:93.6vmin}\n.",[1],"more_dialog_bg .",[1],"bot_dialog_con .",[1],"content .",[1],"btn-wrapper.",[1],"data-v-6400468a{align-items:center;display:flex}\n.",[1],"more_dialog_bg .",[1],"bot_dialog_con .",[1],"content .",[1],"btn-wrapper .",[1],"btn-item.",[1],"data-v-6400468a{align-items:center;display:flex;flex-direction:column;height:26.133vmin;justify-content:center;width:25%}\n.",[1],"more_dialog_bg .",[1],"bot_dialog_con .",[1],"content .",[1],"btn-wrapper .",[1],"btn-item .",[1],"img.",[1],"data-v-6400468a{background-repeat:no-repeat;background-size:cover;height:6.4vmin;width:6.4vmin}\n.",[1],"more_dialog_bg .",[1],"bot_dialog_con .",[1],"content .",[1],"btn-wrapper .",[1],"btn-item .",[1],"img.",[1],"icon-group.",[1],"data-v-6400468a{background-image:url(https://st.gtimg.com/design/1980c63afe57a34fcf7281f49ada6282.png)}\n.",[1],"more_dialog_bg .",[1],"bot_dialog_con .",[1],"content .",[1],"btn-wrapper .",[1],"btn-item .",[1],"img.",[1],"icon-delete.",[1],"data-v-6400468a{background-image:url(https://st.gtimg.com/design/3695359fc863902795384776c924fe25.png)}\n.",[1],"more_dialog_bg .",[1],"bot_dialog_con .",[1],"content .",[1],"btn-wrapper .",[1],"btn-item .",[1],"img.",[1],"icon-set-top.",[1],"data-v-6400468a{background-image:url(https://st.gtimg.com/design/f609ce81ea68a720d40dbaa124fec052.png)}\n.",[1],"more_dialog_bg .",[1],"bot_dialog_con .",[1],"content .",[1],"btn-wrapper .",[1],"btn-item .",[1],"title.",[1],"data-v-6400468a{color:#262e40;font-size:3.733vmin;line-height:5.333vmin;margin-top:1.6vmin}\n.",[1],"more_dialog_bg .",[1],"bot_dialog_con .",[1],"content .",[1],"cancel-btn.",[1],"data-v-6400468a{border-top:.133vmin solid #e7eaee;color:#26282c;font-size:4.267vmin;font-weight:500;line-height:4.8vmin;padding-top:4.267vmin;text-align:center}\n",],undefined,{path:"./pages/quote/st-quote-bottom-bar/components/moreDialog.wxss"});
}$gwx6_XC_31=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_31 || [];
function gz$gwx6_XC_31_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_31_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_31_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_31_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!=='],[[7],[3,'currentImage']],[1,'']])
Z([3,'new-market-icon _div data-v-30ed08a2'])
Z([3,'market-img _img data-v-30ed08a2'])
Z([[7],[3,'currentImage']])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_31_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_31_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_31=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_31=true;
var x=['./pages/quote/stock-remind-setting/components/MarketIcon.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_31_1()
var tG2=_v()
_(r,tG2)
if(_oz(z,0,e,s,gg)){tG2.wxVkey=1
var eH2=_n('view')
_rz(z,eH2,'class',1,e,s,gg)
var bI2=_mz(z,'image',['alt',-1,'class',2,'src',1],[],e,s,gg)
_(eH2,bI2)
_(tG2,eH2)
}
tG2.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_31";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_31();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/quote/stock-remind-setting/components/MarketIcon.wxml'] = [$gwx6_XC_31, './pages/quote/stock-remind-setting/components/MarketIcon.wxml'];else __wxAppCode__['pages/quote/stock-remind-setting/components/MarketIcon.wxml'] = $gwx6_XC_31( './pages/quote/stock-remind-setting/components/MarketIcon.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/quote/stock-remind-setting/components/MarketIcon.wxss'] = setCssToHead([".",[1],"new-market-icon .",[1],"market-img.",[1],"data-v-30ed08a2{height:2.667vmin;margin-right:1.333vmin;width:3.733vmin}\n",],undefined,{path:"./pages/quote/stock-remind-setting/components/MarketIcon.wxss"});
}$gwx6_XC_32=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_32 || [];
function gz$gwx6_XC_32_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_32_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_32_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_32_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'text']])
Z([3,'md-remind-bubble _div data-v-8d47b3f6'])
Z([3,'rectangle _div data-v-8d47b3f6'])
Z([[2,'+'],[[2,'+'],[[2,'+'],[1,'color:'],[[7],[3,'color']]],[1,';']],[[2,'+'],[[2,'+'],[1,'background-color:'],[[7],[3,'backgroundColor']]],[1,';']]])
Z([a,[[7],[3,'text']]])
Z([[2,'==='],[[7],[3,'backgroundColor']],[1,'rgba(0, 0, 0, 0.60)']])
Z([3,'triangle _img data-v-8d47b3f6'])
Z([3,'https://st.gtimg.com/design/8a948f2ab8f6e3b13d34a6a40cc5b435.png'])
Z(z[6])
Z([3,'https://st.gtimg.com/design/89afecc4f7d6e8d31bdadb558bc0cd9a.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_32_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_32_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_32=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_32=true;
var x=['./pages/quote/stock-remind-setting/components/bubble.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_32_1()
var xK2=_v()
_(r,xK2)
if(_oz(z,0,e,s,gg)){xK2.wxVkey=1
var oL2=_n('view')
_rz(z,oL2,'class',1,e,s,gg)
var cN2=_mz(z,'view',['class',2,'style',1],[],e,s,gg)
var hO2=_oz(z,4,e,s,gg)
_(cN2,hO2)
_(oL2,cN2)
var fM2=_v()
_(oL2,fM2)
if(_oz(z,5,e,s,gg)){fM2.wxVkey=1
var oP2=_mz(z,'image',['alt',-1,'class',6,'src',1],[],e,s,gg)
_(fM2,oP2)
}
else{fM2.wxVkey=2
var cQ2=_mz(z,'image',['alt',-1,'class',8,'src',1],[],e,s,gg)
_(fM2,cQ2)
}
fM2.wxXCkey=1
_(xK2,oL2)
}
xK2.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_32";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_32();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/quote/stock-remind-setting/components/bubble.wxml'] = [$gwx6_XC_32, './pages/quote/stock-remind-setting/components/bubble.wxml'];else __wxAppCode__['pages/quote/stock-remind-setting/components/bubble.wxml'] = $gwx6_XC_32( './pages/quote/stock-remind-setting/components/bubble.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/quote/stock-remind-setting/components/bubble.wxss'] = setCssToHead([".",[1],"md-remind-bubble.",[1],"data-v-8d47b3f6{align-content:center;align-items:center;display:flex;flex-direction:column;justify-content:center;left:50%;position:absolute;top:-10.133vmin;transform:translateX(-50%)}\n.",[1],"md-remind-bubble .",[1],"rectangle.",[1],"data-v-8d47b3f6{background-color:rgba(0,0,0,.6);border-radius:.533vmin;color:#fff;font-size:3.2vmin;height:6.4vmin;line-height:6.4vmin;padding:0 2.133vmin;white-space:nowrap}\n.",[1],"md-remind-bubble .",[1],"triangle.",[1],"data-v-8d47b3f6{height:1.6vmin;width:5.333vmin}\n",],undefined,{path:"./pages/quote/stock-remind-setting/components/bubble.wxss"});
}$gwx6_XC_33=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_33 || [];
function gz$gwx6_XC_33_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_33_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_33_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_33_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'top-bar-container _div data-v-17396681'])
Z([3,'safe-area-padding-top _div data-v-17396681'])
Z([[2,'+'],[[2,'+'],[1,'height:'],[[2,'+'],[[2,'?:'],[[7],[3,'isFixed']],[[7],[3,'safeTop']],[1,0]],[1,'px']]],[1,';']])
Z([3,'content-container _div data-v-17396681'])
Z([[2,'+'],[[2,'+'],[[2,'+'],[1,'padding-top:'],[[2,'+'],[[7],[3,'safeTop']],[1,'px']]],[1,';']],[[2,'+'],[[2,'+'],[1,'position:'],[[2,'?:'],[[7],[3,'isFixed']],[1,'fixed'],[1,'relative']]],[1,';']]])
Z([3,'title-content _div data-v-17396681'])
Z([[2,'&&'],[[7],[3,'showHome']],[[7],[3,'showTopIcon']]])
Z([3,'back-home-icon'])
Z([3,'返回首页'])
Z([3,'__e'])
Z([3,'back-icon _img data-v-17396681'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e0']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'https://st.gtimg.com/design/073be223eb1bf32879c6b3acd6ff5e68.png'])
Z([[2,'&&'],[[2,'!'],[[7],[3,'showHome']]],[[7],[3,'showTopIcon']]])
Z([3,'back-icon'])
Z([3,'返回按钮'])
Z(z[9])
Z(z[10])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e1']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'https://st.gtimg.com/design/2de309bd00716133dd871f1b24307783.png'])
Z([3,'main-title _div data-v-17396681'])
Z([3,'股票提醒设置'])
Z([[7],[3,'isFixed']])
Z([3,'hold-space _div data-v-17396681'])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_33_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_33_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_33=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_33=true;
var x=['./pages/quote/stock-remind-setting/components/customTopBar.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_33_1()
var lS2=_n('view')
_rz(z,lS2,'class',0,e,s,gg)
var tU2=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
_(lS2,tU2)
var eV2=_mz(z,'view',['class',3,'style',1],[],e,s,gg)
var bW2=_n('view')
_rz(z,bW2,'class',5,e,s,gg)
var oX2=_v()
_(bW2,oX2)
if(_oz(z,6,e,s,gg)){oX2.wxVkey=1
var oZ2=_mz(z,'image',['ariaLabel',7,'ariaRole',1,'catchtap',2,'class',3,'data-event-opts',4,'src',5],[],e,s,gg)
_(oX2,oZ2)
}
var xY2=_v()
_(bW2,xY2)
if(_oz(z,13,e,s,gg)){xY2.wxVkey=1
var f12=_mz(z,'image',['ariaLabel',14,'ariaRole',1,'catchtap',2,'class',3,'data-event-opts',4,'src',5],[],e,s,gg)
_(xY2,f12)
}
var c22=_n('view')
_rz(z,c22,'class',20,e,s,gg)
var h32=_oz(z,21,e,s,gg)
_(c22,h32)
_(bW2,c22)
oX2.wxXCkey=1
xY2.wxXCkey=1
_(eV2,bW2)
_(lS2,eV2)
var aT2=_v()
_(lS2,aT2)
if(_oz(z,22,e,s,gg)){aT2.wxVkey=1
var o42=_n('view')
_rz(z,o42,'class',23,e,s,gg)
_(aT2,o42)
}
aT2.wxXCkey=1
_(r,lS2)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_33";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_33();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/quote/stock-remind-setting/components/customTopBar.wxml'] = [$gwx6_XC_33, './pages/quote/stock-remind-setting/components/customTopBar.wxml'];else __wxAppCode__['pages/quote/stock-remind-setting/components/customTopBar.wxml'] = $gwx6_XC_33( './pages/quote/stock-remind-setting/components/customTopBar.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/quote/stock-remind-setting/components/customTopBar.wxss'] = setCssToHead([".",[1],"color-equal.",[1],"data-v-17396681{color:var(--color-equal)!important}\n.",[1],"color-rise.",[1],"data-v-17396681{color:var(--color-rise)!important}\n.",[1],"color-drop.",[1],"data-v-17396681{color:var(--color-drop)!important}\n.",[1],"top-bar-container.",[1],"data-v-17396681{background:var(--fill-2);left:0;top:0;width:100%;z-index:1}\n.",[1],"top-bar-container .",[1],"safe-area-padding-top.",[1],"data-v-17396681{height:env(safe-area-inset-top);width:100%}\n.",[1],"top-bar-container .",[1],"content-container.",[1],"data-v-17396681{background:var(--fill-2);left:0;top:0;width:100%;z-index:1}\n.",[1],"top-bar-container .",[1],"hold-space.",[1],"data-v-17396681{height:11.733vmin}\n.",[1],"top-bar-container .",[1],"title-content.",[1],"data-v-17396681{align-items:center;background:var(--fill-2);display:flex;height:11.733vmin;justify-content:center;padding-bottom:.533vmin;position:relative;width:100%}\n.",[1],"top-bar-container .",[1],"title-content .",[1],"back-icon.",[1],"data-v-17396681{height:6.4vmin;left:2.667vmin;margin-top:-3.2vmin;position:absolute;top:50%;width:6.4vmin}\n.",[1],"top-bar-container .",[1],"title-content .",[1],"main-title.",[1],"data-v-17396681{color:var(--color-heavygray);font-size:4.533vmin;font-weight:600;height:100%;height:6vmin;line-height:4.8vmin;margin:0 auto;overflow:hidden;text-align:center;white-space:nowrap;width:45.333vmin}\n.",[1],"top-bar-container .",[1],"title-content .",[1],"sub-title-fix.",[1],"data-v-17396681{align-items:center;color:var(--color-lightgray-1);display:flex;font-size:3.2vmin;font-weight:400;height:4.8vmin;justify-content:center}\n.",[1],"top-bar-container .",[1],"title-content .",[1],"sub-title-fix .",[1],"status.",[1],"data-v-17396681{margin-right:1.6vmin}\n.",[1],"top-bar-container .",[1],"title-content .",[1],"sub-title-scroll.",[1],"data-v-17396681{align-items:center;display:flex;font-size:3.2vmin;font-weight:400;height:4.8vmin;justify-content:center}\n.",[1],"top-bar-container .",[1],"title-content .",[1],"sub-title-scroll .",[1],"price.",[1],"data-v-17396681,.",[1],"top-bar-container .",[1],"title-content .",[1],"sub-title-scroll .",[1],"zde.",[1],"data-v-17396681{margin-right:1.6vmin}\n",],undefined,{path:"./pages/quote/stock-remind-setting/components/customTopBar.wxss"});
}$gwx6_XC_34=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_34 || [];
function gz$gwx6_XC_34_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_34_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_34_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_34_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[4],[[5],[[5],[[5],[[5],[1,'md-presetting-container']],[1,'_div']],[1,'data-v-a1e9596e']],[[2,'?:'],[[7],[3,'fromLct']],[1,'lct'],[1,'']]]])
Z([[7],[3,'fromLct']])
Z([3,'lct-text _div data-v-a1e9596e'])
Z([3,'开启股价提醒，实时追踪行情变动。当该股票出现较大涨跌幅变化时，将通过公众号提醒你。'])
Z([3,'lct-img _img data-v-a1e9596e'])
Z([3,'https://st.gtimg.com/design/ad1a14e2ede939bb3148e06e422d5c1b.png'])
Z([3,'tip-text _div data-v-a1e9596e'])
Z([3,'开启后，当股价波动达到以下数值时，在微信发送消息提醒：'])
Z([3,'presetting-content-box _div data-v-a1e9596e'])
Z([3,'price-ratio _div data-v-a1e9596e'])
Z([3,'到价提醒：股价涨跌至当前价的'])
Z([3,'_span data-v-a1e9596e'])
Z([a,[[7],[3,'priceRatio']]])
Z([3,'zdf-range _div data-v-a1e9596e'])
Z([3,'涨跌幅异动：单日涨跌幅超'])
Z(z[11])
Z([a,[[7],[3,'zdf']]])
Z([3,'__e'])
Z([3,'detail-setting-entrance _div data-v-a1e9596e'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'handleSetClick']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'detail-setting-entrance-text _span data-v-a1e9596e'])
Z([3,'调整提醒阈值'])
Z([3,'detail-setting-entrance-icon _img data-v-a1e9596e'])
Z([3,'https://st.gtimg.com/design/d29bb1df953a97433b12aa24b455442c.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_34_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_34_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_34=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_34=true;
var x=['./pages/quote/stock-remind-setting/components/preSettingRemind.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_34_1()
var o62=_n('view')
_rz(z,o62,'class',0,e,s,gg)
var l72=_v()
_(o62,l72)
if(_oz(z,1,e,s,gg)){l72.wxVkey=1
var a82=_n('view')
_rz(z,a82,'class',2,e,s,gg)
var t92=_oz(z,3,e,s,gg)
_(a82,t92)
_(l72,a82)
var e02=_mz(z,'image',['alt',-1,'class',4,'src',1],[],e,s,gg)
_(l72,e02)
}
else{l72.wxVkey=2
var bA3=_n('view')
_rz(z,bA3,'class',6,e,s,gg)
var oB3=_oz(z,7,e,s,gg)
_(bA3,oB3)
_(l72,bA3)
var xC3=_n('view')
_rz(z,xC3,'class',8,e,s,gg)
var oD3=_n('view')
_rz(z,oD3,'class',9,e,s,gg)
var fE3=_oz(z,10,e,s,gg)
_(oD3,fE3)
var cF3=_n('label')
_rz(z,cF3,'class',11,e,s,gg)
var hG3=_oz(z,12,e,s,gg)
_(cF3,hG3)
_(oD3,cF3)
_(xC3,oD3)
var oH3=_n('view')
_rz(z,oH3,'class',13,e,s,gg)
var cI3=_oz(z,14,e,s,gg)
_(oH3,cI3)
var oJ3=_n('label')
_rz(z,oJ3,'class',15,e,s,gg)
var lK3=_oz(z,16,e,s,gg)
_(oJ3,lK3)
_(oH3,oJ3)
_(xC3,oH3)
var aL3=_mz(z,'view',['bindtap',17,'class',1,'data-event-opts',2],[],e,s,gg)
var tM3=_n('label')
_rz(z,tM3,'class',20,e,s,gg)
var eN3=_oz(z,21,e,s,gg)
_(tM3,eN3)
_(aL3,tM3)
var bO3=_mz(z,'image',['class',22,'src',1],[],e,s,gg)
_(aL3,bO3)
_(xC3,aL3)
_(l72,xC3)
}
l72.wxXCkey=1
_(r,o62)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_34";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_34();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/quote/stock-remind-setting/components/preSettingRemind.wxml'] = [$gwx6_XC_34, './pages/quote/stock-remind-setting/components/preSettingRemind.wxml'];else __wxAppCode__['pages/quote/stock-remind-setting/components/preSettingRemind.wxml'] = $gwx6_XC_34( './pages/quote/stock-remind-setting/components/preSettingRemind.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/quote/stock-remind-setting/components/preSettingRemind.wxss'] = setCssToHead([".",[1],"md-presetting-container.",[1],"data-v-a1e9596e{color:#262e40;font-size:4.267vmin;line-height:8.533vmin;padding:0 3.2vmin;text-align:left}\n.",[1],"md-presetting-container.",[1],"lct.",[1],"data-v-a1e9596e{line-height:0vmin}\n.",[1],"md-presetting-container .",[1],"presetting-content-box.",[1],"data-v-a1e9596e{background-color:#f5f6fa;color:#475166;margin-top:4.267vmin;padding:3.2vmin}\n.",[1],"md-presetting-container .",[1],"presetting-content-box .",[1],"detail-setting-entrance.",[1],"data-v-a1e9596e{align-items:center;color:#262e40;display:flex;font-size:3.733vmin;font-weight:500}\n.",[1],"md-presetting-container .",[1],"presetting-content-box .",[1],"detail-setting-entrance .",[1],"detail-setting-entrance-icon.",[1],"data-v-a1e9596e{height:3.733vmin;width:3.733vmin}\n.",[1],"md-presetting-container .",[1],"lct-text.",[1],"data-v-a1e9596e{color:#141414;font-size:4.267vmin;line-height:6.4vmin;margin-bottom:4.267vmin}\n.",[1],"md-presetting-container .",[1],"lct-img.",[1],"data-v-a1e9596e{border-radius:1.067vmin;width:93.6vmin}\n",],undefined,{path:"./pages/quote/stock-remind-setting/components/preSettingRemind.wxss"});
}$gwx6_XC_35=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_35 || [];
function gz$gwx6_XC_35_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_35_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_35_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_35_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'itemData']])
Z([3,'md-remind-item _div data-v-2a2caa3a'])
Z([3,'stock-info-box _div data-v-2a2caa3a'])
Z([3,'info-wrap _div data-v-2a2caa3a'])
Z([3,'__e'])
Z([3,'top-part _div data-v-2a2caa3a'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'gotoStock']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'stock-name _div data-v-2a2caa3a'])
Z([a,[[6],[[7],[3,'itemData']],[3,'stockname']]])
Z([3,'stock-icon _div data-v-2a2caa3a'])
Z([3,'__l'])
Z([3,'data-v-2a2caa3a'])
Z([[6],[[7],[3,'itemData']],[3,'market']])
Z([[6],[[7],[3,'itemData']],[3,'scode']])
Z([[6],[[7],[3,'itemData']],[3,'stock_type']])
Z([3,'70545360-1'])
Z([3,'stock-scode _div data-v-2a2caa3a'])
Z([a,[[6],[[7],[3,'itemData']],[3,'scode']]])
Z([[7],[3,'isDebt']])
Z([[4],[[5],[[5],[[5],[[5],[1,'_div']],[1,'data-v-2a2caa3a']],[1,'bottom-part']],[[2,'?:'],[[2,'>'],[[6],[[7],[3,'itemData']],[3,'zde']],[1,0]],[1,'up'],[[2,'?:'],[[2,'<'],[[6],[[7],[3,'itemData']],[3,'zde']],[1,0]],[1,'down'],[1,'equal']]]]])
Z([3,'_span data-v-2a2caa3a'])
Z([a,[[2,'+'],[[6],[[7],[3,'itemData']],[3,'zdf']],[1,'%']]])
Z(z[19])
Z(z[20])
Z([a,[[6],[[7],[3,'itemData']],[3,'zjcj']]])
Z([3,'zdf _span data-v-2a2caa3a'])
Z([a,z[21][1]])
Z([3,'edit-del-btn _div data-v-2a2caa3a'])
Z(z[4])
Z([3,'edit-del-single-btn _span data-v-2a2caa3a'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'gotoRemindSetting']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'编辑'])
Z(z[4])
Z([3,'edit-del-single-btn del-btn _span data-v-2a2caa3a'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'delRemind']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'删除'])
Z([3,'remind-settings-box _div data-v-2a2caa3a'])
Z([[2,'&&'],[[7],[3,'isDebt']],[[2,'!'],[[7],[3,'isNoSetting']]]])
Z([3,'setting-item _div data-v-2a2caa3a'])
Z([3,'setting-label _div data-v-2a2caa3a'])
Z([3,'年化收益率涨到'])
Z([3,'setting-value up _div data-v-2a2caa3a'])
Z([a,[[2,'||'],[[6],[[7],[3,'itemData']],[3,'upprice']],[1,'0.00']]])
Z([[2,'!=='],[[6],[[7],[3,'itemData']],[3,'upswitch']],[1,'0']])
Z(z[38])
Z(z[39])
Z([3,'价格涨至'])
Z([3,'setting-value _div data-v-2a2caa3a'])
Z([a,z[42][1]])
Z([[2,'!=='],[[6],[[7],[3,'itemData']],[3,'downswitch']],[1,'0']])
Z(z[38])
Z(z[39])
Z([3,'价格跌至'])
Z(z[47])
Z([a,[[2,'||'],[[6],[[7],[3,'itemData']],[3,'downprice']],[1,'0.00']]])
Z([[2,'!=='],[[6],[[7],[3,'itemData']],[3,'upzdfswitch']],[1,'0']])
Z(z[38])
Z(z[39])
Z([3,'日涨幅超'])
Z(z[47])
Z([a,[[2,'+'],[[2,'||'],[[6],[[7],[3,'itemData']],[3,'upzdfprice']],[1,0]],[1,'%']]])
Z([[2,'!=='],[[6],[[7],[3,'itemData']],[3,'downzdfswitch']],[1,'0']])
Z(z[38])
Z(z[39])
Z([3,'日跌幅超'])
Z(z[47])
Z([a,[[2,'+'],[[2,'||'],[[6],[[7],[3,'itemData']],[3,'downzdfprice']],[1,0]],[1,'%']]])
Z([[7],[3,'isNoSetting']])
Z(z[38])
Z(z[39])
Z([3,'未设置提醒项'])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_35_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_35_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_35=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_35=true;
var x=['./pages/quote/stock-remind-setting/components/remindItem.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_35_1()
var xQ3=_v()
_(r,xQ3)
if(_oz(z,0,e,s,gg)){xQ3.wxVkey=1
var oR3=_n('view')
_rz(z,oR3,'class',1,e,s,gg)
var fS3=_n('view')
_rz(z,fS3,'class',2,e,s,gg)
var cT3=_n('view')
_rz(z,cT3,'class',3,e,s,gg)
var oV3=_mz(z,'view',['bindtap',4,'class',1,'data-event-opts',2],[],e,s,gg)
var cW3=_n('view')
_rz(z,cW3,'class',7,e,s,gg)
var oX3=_oz(z,8,e,s,gg)
_(cW3,oX3)
_(oV3,cW3)
var lY3=_n('view')
_rz(z,lY3,'class',9,e,s,gg)
var aZ3=_mz(z,'market-icon',['bind:__l',10,'class',1,'market',2,'scode',3,'type',4,'vueId',5],[],e,s,gg)
_(lY3,aZ3)
_(oV3,lY3)
var t13=_n('view')
_rz(z,t13,'class',16,e,s,gg)
var e23=_oz(z,17,e,s,gg)
_(t13,e23)
_(oV3,t13)
_(cT3,oV3)
var hU3=_v()
_(cT3,hU3)
if(_oz(z,18,e,s,gg)){hU3.wxVkey=1
var b33=_n('view')
_rz(z,b33,'class',19,e,s,gg)
var o43=_n('label')
_rz(z,o43,'class',20,e,s,gg)
var x53=_oz(z,21,e,s,gg)
_(o43,x53)
_(b33,o43)
_(hU3,b33)
}
else{hU3.wxVkey=2
var o63=_n('view')
_rz(z,o63,'class',22,e,s,gg)
var f73=_n('label')
_rz(z,f73,'class',23,e,s,gg)
var c83=_oz(z,24,e,s,gg)
_(f73,c83)
_(o63,f73)
var h93=_n('label')
_rz(z,h93,'class',25,e,s,gg)
var o03=_oz(z,26,e,s,gg)
_(h93,o03)
_(o63,h93)
_(hU3,o63)
}
hU3.wxXCkey=1
_(fS3,cT3)
var cA4=_n('view')
_rz(z,cA4,'class',27,e,s,gg)
var oB4=_mz(z,'label',['bindtap',28,'class',1,'data-event-opts',2],[],e,s,gg)
var lC4=_oz(z,31,e,s,gg)
_(oB4,lC4)
_(cA4,oB4)
var aD4=_mz(z,'label',['bindtap',32,'class',1,'data-event-opts',2],[],e,s,gg)
var tE4=_oz(z,35,e,s,gg)
_(aD4,tE4)
_(cA4,aD4)
_(fS3,cA4)
_(oR3,fS3)
var eF4=_n('view')
_rz(z,eF4,'class',36,e,s,gg)
var bG4=_v()
_(eF4,bG4)
if(_oz(z,37,e,s,gg)){bG4.wxVkey=1
var xI4=_n('view')
_rz(z,xI4,'class',38,e,s,gg)
var oJ4=_n('view')
_rz(z,oJ4,'class',39,e,s,gg)
var fK4=_oz(z,40,e,s,gg)
_(oJ4,fK4)
_(xI4,oJ4)
var cL4=_n('view')
_rz(z,cL4,'class',41,e,s,gg)
var hM4=_oz(z,42,e,s,gg)
_(cL4,hM4)
_(xI4,cL4)
_(bG4,xI4)
}
else{bG4.wxVkey=2
var oN4=_v()
_(bG4,oN4)
if(_oz(z,43,e,s,gg)){oN4.wxVkey=1
var aR4=_n('view')
_rz(z,aR4,'class',44,e,s,gg)
var tS4=_n('view')
_rz(z,tS4,'class',45,e,s,gg)
var eT4=_oz(z,46,e,s,gg)
_(tS4,eT4)
_(aR4,tS4)
var bU4=_n('view')
_rz(z,bU4,'class',47,e,s,gg)
var oV4=_oz(z,48,e,s,gg)
_(bU4,oV4)
_(aR4,bU4)
_(oN4,aR4)
}
var cO4=_v()
_(bG4,cO4)
if(_oz(z,49,e,s,gg)){cO4.wxVkey=1
var xW4=_n('view')
_rz(z,xW4,'class',50,e,s,gg)
var oX4=_n('view')
_rz(z,oX4,'class',51,e,s,gg)
var fY4=_oz(z,52,e,s,gg)
_(oX4,fY4)
_(xW4,oX4)
var cZ4=_n('view')
_rz(z,cZ4,'class',53,e,s,gg)
var h14=_oz(z,54,e,s,gg)
_(cZ4,h14)
_(xW4,cZ4)
_(cO4,xW4)
}
var oP4=_v()
_(bG4,oP4)
if(_oz(z,55,e,s,gg)){oP4.wxVkey=1
var o24=_n('view')
_rz(z,o24,'class',56,e,s,gg)
var c34=_n('view')
_rz(z,c34,'class',57,e,s,gg)
var o44=_oz(z,58,e,s,gg)
_(c34,o44)
_(o24,c34)
var l54=_n('view')
_rz(z,l54,'class',59,e,s,gg)
var a64=_oz(z,60,e,s,gg)
_(l54,a64)
_(o24,l54)
_(oP4,o24)
}
var lQ4=_v()
_(bG4,lQ4)
if(_oz(z,61,e,s,gg)){lQ4.wxVkey=1
var t74=_n('view')
_rz(z,t74,'class',62,e,s,gg)
var e84=_n('view')
_rz(z,e84,'class',63,e,s,gg)
var b94=_oz(z,64,e,s,gg)
_(e84,b94)
_(t74,e84)
var o04=_n('view')
_rz(z,o04,'class',65,e,s,gg)
var xA5=_oz(z,66,e,s,gg)
_(o04,xA5)
_(t74,o04)
_(lQ4,t74)
}
oN4.wxXCkey=1
cO4.wxXCkey=1
oP4.wxXCkey=1
lQ4.wxXCkey=1
}
var oH4=_v()
_(eF4,oH4)
if(_oz(z,67,e,s,gg)){oH4.wxVkey=1
var oB5=_n('view')
_rz(z,oB5,'class',68,e,s,gg)
var fC5=_n('view')
_rz(z,fC5,'class',69,e,s,gg)
var cD5=_oz(z,70,e,s,gg)
_(fC5,cD5)
_(oB5,fC5)
_(oH4,oB5)
}
bG4.wxXCkey=1
oH4.wxXCkey=1
_(oR3,eF4)
_(xQ3,oR3)
}
xQ3.wxXCkey=1
xQ3.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_35";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_35();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/quote/stock-remind-setting/components/remindItem.wxml'] = [$gwx6_XC_35, './pages/quote/stock-remind-setting/components/remindItem.wxml'];else __wxAppCode__['pages/quote/stock-remind-setting/components/remindItem.wxml'] = $gwx6_XC_35( './pages/quote/stock-remind-setting/components/remindItem.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/quote/stock-remind-setting/components/remindItem.wxss'] = setCssToHead([".",[1],"md-remind-item.",[1],"data-v-2a2caa3a{background-color:#fff;border-radius:2.133vmin;margin:3.2vmin;padding:3.2vmin}\n.",[1],"md-remind-item .",[1],"up.",[1],"data-v-2a2caa3a{color:#f95252}\n.",[1],"md-remind-item .",[1],"down.",[1],"data-v-2a2caa3a{color:#1caa3c}\n.",[1],"md-remind-item .",[1],"equal.",[1],"data-v-2a2caa3a{color:#7a8499}\n.",[1],"md-remind-item .",[1],"stock-info-box.",[1],"data-v-2a2caa3a{display:flex;justify-content:space-between;margin-bottom:3.2vmin}\n.",[1],"md-remind-item .",[1],"stock-info-box .",[1],"info-wrap.",[1],"data-v-2a2caa3a{width:65%}\n.",[1],"md-remind-item .",[1],"stock-info-box .",[1],"info-wrap .",[1],"top-part.",[1],"data-v-2a2caa3a{align-items:center;display:flex}\n.",[1],"md-remind-item .",[1],"stock-info-box .",[1],"info-wrap .",[1],"top-part .",[1],"stock-name.",[1],"data-v-2a2caa3a{color:#262e40;font-size:4.267vmin;font-weight:500;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"md-remind-item .",[1],"stock-info-box .",[1],"info-wrap .",[1],"top-part .",[1],"stock-icon.",[1],"data-v-2a2caa3a{line-height:5.867vmin;margin-left:2.133vmin}\n.",[1],"md-remind-item .",[1],"stock-info-box .",[1],"info-wrap .",[1],"top-part .",[1],"stock-scode.",[1],"data-v-2a2caa3a{color:#7a8499;font-size:3.2vmin;font-weight:400}\n.",[1],"md-remind-item .",[1],"stock-info-box .",[1],"info-wrap .",[1],"bottom-part.",[1],"data-v-2a2caa3a{font-size:3.733vmin;font-weight:500;line-height:5.333vmin;margin-top:1.067vmin}\n.",[1],"md-remind-item .",[1],"stock-info-box .",[1],"info-wrap .",[1],"bottom-part .",[1],"zdf.",[1],"data-v-2a2caa3a{margin-left:3.2vmin}\n.",[1],"md-remind-item .",[1],"stock-info-box .",[1],"edit-del-btn.",[1],"data-v-2a2caa3a{color:#576b95;font-size:3.733vmin;margin:auto 0}\n.",[1],"md-remind-item .",[1],"stock-info-box .",[1],"edit-del-btn .",[1],"edit-del-single-btn.",[1],"data-v-2a2caa3a{white-space:nowrap}\n.",[1],"md-remind-item .",[1],"stock-info-box .",[1],"edit-del-btn .",[1],"del-btn.",[1],"data-v-2a2caa3a{margin-left:6.4vmin}\n.",[1],"md-remind-item .",[1],"remind-settings-box.",[1],"data-v-2a2caa3a{border-top:.133vmin solid #e9ebf0;padding-top:.533vmin}\n.",[1],"md-remind-item .",[1],"remind-settings-box .",[1],"setting-item.",[1],"data-v-2a2caa3a{align-items:center;display:flex;justify-content:space-between;margin-top:2.667vmin}\n.",[1],"md-remind-item .",[1],"remind-settings-box .",[1],"setting-item .",[1],"setting-label.",[1],"data-v-2a2caa3a{color:#7a8499;font-size:3.733vmin;line-height:5.333vmin}\n.",[1],"md-remind-item .",[1],"remind-settings-box .",[1],"setting-item .",[1],"setting-value.",[1],"data-v-2a2caa3a{color:#262e40;font-size:3.733vmin;font-weight:500;line-height:5.333vmin}\n",],undefined,{path:"./pages/quote/stock-remind-setting/components/remindItem.wxss"});
}$gwx6_XC_36=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_36 || [];
function gz$gwx6_XC_36_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_36_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_36_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_36_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'initialData']])
Z([[4],[[5],[[5],[[5],[[5],[1,'_div']],[1,'data-v-9c9aabae']],[1,'pop-content-container']],[[2,'?:'],[[7],[3,'showKeyboard']],[1,'up'],[1,'']]]])
Z([[7],[3,'isDebt']])
Z([3,'settings-wrap _div data-v-9c9aabae'])
Z([3,'set-item price-up _div data-v-9c9aabae'])
Z([3,'label _div data-v-9c9aabae'])
Z([3,'年化收益率涨到'])
Z([3,'content _div data-v-9c9aabae'])
Z([3,'input-box _div data-v-9c9aabae'])
Z([3,'custom-input _div data-v-9c9aabae'])
Z([[2,'+'],[[2,'+'],[[2,'+'],[1,'width:'],[[2,'+'],[[2,'?:'],[[6],[[7],[3,'priceUp']],[3,'length']],[[2,'*'],[[6],[[7],[3,'priceUp']],[3,'length']],[1,11]],[1,120]],[1,'px']]],[1,';']],[[2,'+'],[[2,'+'],[1,'min-width:'],[1,'11px']],[1,';']]])
Z([3,'__l'])
Z([3,'__e'])
Z(z[12])
Z(z[12])
Z(z[12])
Z(z[12])
Z(z[12])
Z([3,'data-v-9c9aabae vue-ref'])
Z([3,'done'])
Z([[4],[[5],[[5],[[5],[[5],[[5],[[5],[[4],[[5],[[5],[1,'^input']],[[4],[[5],[[4],[[5],[1,'onPriceUpInput']]]]]]]],[[4],[[5],[[5],[1,'^minus']],[[4],[[5],[[4],[[5],[1,'handlePriceUpMinus']]]]]]]],[[4],[[5],[[5],[1,'^plus']],[[4],[[5],[[4],[[5],[1,'handlePriceUpPlus']]]]]]]],[[4],[[5],[[5],[1,'^focus']],[[4],[[5],[[4],[[5],[1,'handlePriceUpFocus']]]]]]]],[[4],[[5],[[5],[1,'^blur']],[[4],[[5],[[4],[[5],[1,'handlePriceUpBlur']]]]]]]],[[4],[[5],[[5],[1,'^save']],[[4],[[5],[[4],[[5],[1,'handleSaveClick']]]]]]]]])
Z([3,'priceUpInput'])
Z([3,'.'])
Z([[7],[3,'priceUpFontColor']])
Z([1,false])
Z([3,'custom'])
Z([1,9])
Z([[7],[3,'priceUpPlaceholder']])
Z([1,true])
Z(z[28])
Z([3,'right'])
Z([[2,'?:'],[[2,'==='],[[6],[[7],[3,'hqBridge']],[3,'ENV']],[1,'wzq']],[1,'profession'],[1,'lite']])
Z([[7],[3,'priceUp']])
Z([3,'5800be63-1'])
Z([3,'unit _div data-v-9c9aabae'])
Z([3,'%'])
Z(z[11])
Z(z[12])
Z([[7],[3,'priceUpSwitchOn']])
Z([3,'data-v-9c9aabae'])
Z([[4],[[5],[[4],[[5],[[5],[1,'^toggleChoose']],[[4],[[5],[[4],[[5],[1,'togglePriceUpSwitch']]]]]]]]])
Z([3,'5800be63-2'])
Z(z[3])
Z(z[4])
Z(z[5])
Z([3,'股价涨到'])
Z(z[7])
Z([[7],[3,'priceUpTag']])
Z([3,'tag _div data-v-9c9aabae'])
Z([a,[[7],[3,'priceUpTag']]])
Z(z[8])
Z(z[9])
Z([[2,'+'],[[2,'+'],[[2,'+'],[1,'width:'],[[2,'+'],[[2,'?:'],[[6],[[7],[3,'priceUp']],[3,'length']],[[2,'*'],[[6],[[7],[3,'priceUp']],[3,'length']],[1,11]],[1,144]],[1,'px']]],[1,';']],[[2,'+'],[[2,'+'],[1,'min-width:'],[1,'11px']],[1,';']]])
Z(z[11])
Z(z[12])
Z(z[12])
Z(z[12])
Z(z[12])
Z(z[12])
Z(z[12])
Z(z[18])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[22])
Z(z[23])
Z(z[24])
Z(z[25])
Z(z[26])
Z(z[27])
Z(z[28])
Z(z[28])
Z(z[30])
Z(z[31])
Z(z[32])
Z([3,'5800be63-3'])
Z([[4],[[5],[1,'default']]])
Z([[7],[3,'showKeyboard']])
Z(z[11])
Z(z[12])
Z(z[39])
Z([[4],[[5],[[4],[[5],[[5],[1,'^tagClick']],[[4],[[5],[[4],[[5],[1,'handleTagClick']]]]]]]]])
Z([[7],[3,'focusIsUp']])
Z([[7],[3,'priceAcc']])
Z([[7],[3,'focusPrice']])
Z([3,'number-keyboard-top'])
Z([[2,'+'],[[2,'+'],[1,'5800be63-4'],[1,',']],[1,'5800be63-3']])
Z([[7],[3,'zdfTagList']])
Z([[6],[[7],[3,'$root']],[3,'m0']])
Z([[7],[3,'priceUpBubbleShow']])
Z([[7],[3,'priceUpColor']])
Z(z[11])
Z([3,'remind-bubble data-v-9c9aabae'])
Z([[7],[3,'priceUpBubbleText']])
Z([3,'5800be63-5'])
Z(z[34])
Z([3,'元'])
Z(z[11])
Z(z[12])
Z(z[38])
Z(z[39])
Z(z[40])
Z([3,'5800be63-6'])
Z([3,'set-item price-down _div data-v-9c9aabae'])
Z(z[5])
Z([3,'股价跌到'])
Z(z[7])
Z([[7],[3,'priceDownTag']])
Z(z[48])
Z([a,[[7],[3,'priceDownTag']]])
Z(z[8])
Z(z[9])
Z([[2,'+'],[[2,'+'],[[2,'+'],[1,'width:'],[[2,'+'],[[2,'?:'],[[6],[[7],[3,'priceDown']],[3,'length']],[[2,'*'],[[6],[[7],[3,'priceDown']],[3,'length']],[1,11]],[1,144]],[1,'px']]],[1,';']],[[2,'+'],[[2,'+'],[1,'min-width:'],[1,'11px']],[1,';']]])
Z(z[11])
Z(z[12])
Z(z[12])
Z(z[12])
Z(z[12])
Z(z[12])
Z(z[12])
Z(z[18])
Z(z[19])
Z([[4],[[5],[[5],[[5],[[5],[[5],[[5],[[4],[[5],[[5],[1,'^input']],[[4],[[5],[[4],[[5],[1,'onPriceDownInput']]]]]]]],[[4],[[5],[[5],[1,'^minus']],[[4],[[5],[[4],[[5],[1,'handlePriceDownMinus']]]]]]]],[[4],[[5],[[5],[1,'^plus']],[[4],[[5],[[4],[[5],[1,'handlePriceDownPlus']]]]]]]],[[4],[[5],[[5],[1,'^focus']],[[4],[[5],[[4],[[5],[1,'handlePriceDownFocus']]]]]]]],[[4],[[5],[[5],[1,'^blur']],[[4],[[5],[[4],[[5],[1,'handlePriceDownBlur']]]]]]]],[[4],[[5],[[5],[1,'^save']],[[4],[[5],[[4],[[5],[1,'handleSaveClick']]]]]]]]])
Z([3,'priceDownInput'])
Z(z[22])
Z([[7],[3,'priceDownFontColor']])
Z(z[24])
Z(z[25])
Z(z[26])
Z([[7],[3,'priceDownPlaceholder']])
Z(z[28])
Z(z[28])
Z(z[30])
Z(z[31])
Z([[7],[3,'priceDown']])
Z([3,'5800be63-7'])
Z(z[76])
Z(z[77])
Z(z[11])
Z(z[12])
Z(z[39])
Z(z[81])
Z(z[82])
Z(z[83])
Z(z[84])
Z(z[85])
Z([[2,'+'],[[2,'+'],[1,'5800be63-8'],[1,',']],[1,'5800be63-7']])
Z(z[87])
Z([[6],[[7],[3,'$root']],[3,'m1']])
Z([[7],[3,'priceDownBubbleShow']])
Z([[7],[3,'priceDownColor']])
Z(z[11])
Z(z[92])
Z([[7],[3,'priceDownBubbleText']])
Z([3,'5800be63-9'])
Z(z[34])
Z(z[96])
Z(z[11])
Z(z[12])
Z([[7],[3,'priceDownSwitchOn']])
Z(z[39])
Z([[4],[[5],[[4],[[5],[[5],[1,'^toggleChoose']],[[4],[[5],[[4],[[5],[1,'togglePriceDownSwitch']]]]]]]]])
Z([3,'5800be63-10'])
Z([3,'set-item rzf _div data-v-9c9aabae'])
Z(z[5])
Z([3,'日涨幅超'])
Z(z[7])
Z(z[8])
Z(z[9])
Z([[2,'+'],[[2,'+'],[[2,'+'],[1,'width:'],[[2,'+'],[[2,'?:'],[[6],[[7],[3,'zdfUp']],[3,'length']],[[2,'*'],[[6],[[7],[3,'zdfUp']],[3,'length']],[1,11]],[1,158]],[1,'px']]],[1,';']],[[2,'+'],[[2,'+'],[1,'min-width:'],[1,'11px']],[1,';']]])
Z(z[11])
Z(z[12])
Z(z[12])
Z(z[12])
Z(z[12])
Z(z[12])
Z(z[12])
Z(z[18])
Z(z[19])
Z([[4],[[5],[[5],[[5],[[5],[[5],[[5],[[4],[[5],[[5],[1,'^input']],[[4],[[5],[[4],[[5],[1,'onZdfUpInput']]]]]]]],[[4],[[5],[[5],[1,'^minus']],[[4],[[5],[[4],[[5],[1,'handleZdfUpMinus']]]]]]]],[[4],[[5],[[5],[1,'^plus']],[[4],[[5],[[4],[[5],[1,'handleZdfUpPlus']]]]]]]],[[4],[[5],[[5],[1,'^focus']],[[4],[[5],[[4],[[5],[1,'handleZdfUpFocus']]]]]]]],[[4],[[5],[[5],[1,'^blur']],[[4],[[5],[[4],[[5],[1,'handleZdfUpBlur']]]]]]]],[[4],[[5],[[5],[1,'^save']],[[4],[[5],[[4],[[5],[1,'handleSaveClick']]]]]]]]])
Z(z[21])
Z(z[22])
Z([[7],[3,'zdfUpFontColor']])
Z(z[24])
Z(z[25])
Z(z[26])
Z([[7],[3,'zdfUpPlaceholder']])
Z(z[28])
Z(z[28])
Z(z[30])
Z(z[31])
Z([[7],[3,'zdfUp']])
Z([3,'5800be63-11'])
Z(z[76])
Z(z[77])
Z(z[11])
Z(z[12])
Z(z[39])
Z(z[81])
Z(z[82])
Z(z[83])
Z(z[84])
Z(z[85])
Z([[2,'+'],[[2,'+'],[1,'5800be63-12'],[1,',']],[1,'5800be63-11']])
Z(z[87])
Z([[6],[[7],[3,'$root']],[3,'m2']])
Z([[7],[3,'zdfUpBubbleShow']])
Z([[7],[3,'zdfUpColor']])
Z(z[11])
Z(z[39])
Z([[7],[3,'zdfUpBubbleText']])
Z([3,'5800be63-13'])
Z(z[34])
Z(z[35])
Z(z[11])
Z(z[12])
Z([[7],[3,'zdfUpSwitchOn']])
Z(z[39])
Z([[4],[[5],[[4],[[5],[[5],[1,'^toggleChoose']],[[4],[[5],[[4],[[5],[1,'toggleZdfUpSwitch']]]]]]]]])
Z([3,'5800be63-14'])
Z([3,'set-item rdf last _div data-v-9c9aabae'])
Z(z[5])
Z([3,'日跌幅超'])
Z(z[7])
Z(z[8])
Z(z[9])
Z([[2,'+'],[[2,'+'],[[2,'+'],[1,'width:'],[[2,'+'],[[2,'?:'],[[6],[[7],[3,'zdfDown']],[3,'length']],[[2,'*'],[[6],[[7],[3,'zdfDown']],[3,'length']],[1,11]],[1,158]],[1,'px']]],[1,';']],[[2,'+'],[[2,'+'],[1,'min-width:'],[1,'11px']],[1,';']]])
Z(z[11])
Z(z[12])
Z(z[12])
Z(z[12])
Z(z[12])
Z(z[12])
Z(z[12])
Z(z[18])
Z(z[19])
Z([[4],[[5],[[5],[[5],[[5],[[5],[[5],[[4],[[5],[[5],[1,'^input']],[[4],[[5],[[4],[[5],[1,'onZdfDownInput']]]]]]]],[[4],[[5],[[5],[1,'^minus']],[[4],[[5],[[4],[[5],[1,'handleZdfDownMinus']]]]]]]],[[4],[[5],[[5],[1,'^plus']],[[4],[[5],[[4],[[5],[1,'handleZdfDownPlus']]]]]]]],[[4],[[5],[[5],[1,'^focus']],[[4],[[5],[[4],[[5],[1,'handleZdfDownFocus']]]]]]]],[[4],[[5],[[5],[1,'^blur']],[[4],[[5],[[4],[[5],[1,'handleZdfDownBlur']]]]]]]],[[4],[[5],[[5],[1,'^save']],[[4],[[5],[[4],[[5],[1,'handleSaveClick']]]]]]]]])
Z(z[21])
Z(z[22])
Z([[7],[3,'zdfDownFontColor']])
Z(z[24])
Z(z[25])
Z(z[26])
Z([[7],[3,'zdfDownPlaceholder']])
Z(z[28])
Z(z[28])
Z(z[30])
Z(z[31])
Z([[7],[3,'zdfDown']])
Z([3,'5800be63-15'])
Z(z[76])
Z(z[77])
Z(z[11])
Z(z[12])
Z(z[39])
Z(z[81])
Z(z[82])
Z(z[83])
Z(z[84])
Z(z[85])
Z([[2,'+'],[[2,'+'],[1,'5800be63-16'],[1,',']],[1,'5800be63-15']])
Z(z[87])
Z([[6],[[7],[3,'$root']],[3,'m3']])
Z([[7],[3,'zdfDownBubbleShow']])
Z([[7],[3,'zdfDownColor']])
Z(z[11])
Z(z[39])
Z([[7],[3,'zdfDownBubbleText']])
Z([3,'5800be63-17'])
Z(z[34])
Z(z[35])
Z(z[11])
Z(z[12])
Z([[7],[3,'zdfDownSwitchOn']])
Z(z[39])
Z([[4],[[5],[[4],[[5],[[5],[1,'^toggleChoose']],[[4],[[5],[[4],[[5],[1,'toggleZdfDownSwitch']]]]]]]]])
Z([3,'5800be63-18'])
Z([[2,'&&'],[[2,'==='],[[7],[3,'getEnv']],[1,'mp']],[[7],[3,'showPop']]])
Z([3,'_div data-v-9c9aabae'])
Z(z[11])
Z(z[39])
Z(z[28])
Z([3,'5800be63-19'])
Z(z[76])
Z(z[11])
Z(z[12])
Z(z[39])
Z([[4],[[5],[[4],[[5],[[5],[1,'^closePop']],[[4],[[5],[[4],[[5],[1,'e0']]]]]]]]])
Z([[2,'+'],[[2,'+'],[1,'5800be63-20'],[1,',']],[1,'5800be63-19']])
Z([[2,'&&'],[[2,'==='],[[7],[3,'getEnv']],[1,'wzq_light']],[[7],[3,'showPop']]])
Z(z[11])
Z(z[12])
Z(z[39])
Z([[4],[[5],[[4],[[5],[[5],[1,'^closePop']],[[4],[[5],[[4],[[5],[1,'e1']]]]]]]]])
Z([3,'5800be63-21'])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_36_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_36_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_36=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_36=true;
var x=['./pages/quote/stock-remind-setting/components/settingDetail.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_36_1()
var oF5=_v()
_(r,oF5)
if(_oz(z,0,e,s,gg)){oF5.wxVkey=1
var cG5=_n('view')
_rz(z,cG5,'class',1,e,s,gg)
var oH5=_v()
_(cG5,oH5)
if(_oz(z,2,e,s,gg)){oH5.wxVkey=1
var tK5=_n('view')
_rz(z,tK5,'class',3,e,s,gg)
var eL5=_n('view')
_rz(z,eL5,'class',4,e,s,gg)
var bM5=_n('view')
_rz(z,bM5,'class',5,e,s,gg)
var oN5=_oz(z,6,e,s,gg)
_(bM5,oN5)
_(eL5,bM5)
var xO5=_n('view')
_rz(z,xO5,'class',7,e,s,gg)
var oP5=_n('view')
_rz(z,oP5,'class',8,e,s,gg)
var fQ5=_mz(z,'view',['class',9,'style',1],[],e,s,gg)
var cR5=_mz(z,'custom-input',['bind:__l',11,'bind:blur',1,'bind:focus',2,'bind:input',3,'bind:minus',4,'bind:plus',5,'bind:save',6,'class',7,'confirmType',8,'data-event-opts',9,'data-ref',10,'extraKey',11,'fontColor',12,'integer',13,'keyBoardTheme',14,'maxLength',15,'placeholder',16,'simpleMode',17,'stepper',18,'textAlign',19,'theme',20,'value',21,'vueId',22],[],e,s,gg)
_(fQ5,cR5)
_(oP5,fQ5)
_(xO5,oP5)
var hS5=_n('view')
_rz(z,hS5,'class',34,e,s,gg)
var oT5=_oz(z,35,e,s,gg)
_(hS5,oT5)
_(xO5,hS5)
_(eL5,xO5)
var cU5=_mz(z,'switch-btn',['bind:__l',36,'bind:toggleChoose',1,'chooseOn',2,'class',3,'data-event-opts',4,'vueId',5],[],e,s,gg)
_(eL5,cU5)
_(tK5,eL5)
_(oH5,tK5)
}
else{oH5.wxVkey=2
var oV5=_n('view')
_rz(z,oV5,'class',42,e,s,gg)
var lW5=_n('view')
_rz(z,lW5,'class',43,e,s,gg)
var aX5=_n('view')
_rz(z,aX5,'class',44,e,s,gg)
var tY5=_oz(z,45,e,s,gg)
_(aX5,tY5)
_(lW5,aX5)
var eZ5=_n('view')
_rz(z,eZ5,'class',46,e,s,gg)
var b15=_v()
_(eZ5,b15)
if(_oz(z,47,e,s,gg)){b15.wxVkey=1
var o25=_n('view')
_rz(z,o25,'class',48,e,s,gg)
var x35=_oz(z,49,e,s,gg)
_(o25,x35)
_(b15,o25)
}
var o45=_n('view')
_rz(z,o45,'class',50,e,s,gg)
var c65=_mz(z,'view',['class',51,'style',1],[],e,s,gg)
var h75=_mz(z,'custom-input',['bind:__l',53,'bind:blur',1,'bind:focus',2,'bind:input',3,'bind:minus',4,'bind:plus',5,'bind:save',6,'class',7,'confirmType',8,'data-event-opts',9,'data-ref',10,'extraKey',11,'fontColor',12,'integer',13,'keyBoardTheme',14,'maxLength',15,'placeholder',16,'simpleMode',17,'stepper',18,'textAlign',19,'theme',20,'value',21,'vueId',22,'vueSlots',23],[],e,s,gg)
var o85=_v()
_(h75,o85)
if(_oz(z,77,e,s,gg)){o85.wxVkey=1
var c95=_mz(z,'tag-list',['bind:__l',78,'bind:tagClick',1,'class',2,'data-event-opts',3,'isUp',4,'priceAcc',5,'showPrice',6,'slot',7,'vueId',8,'zdfTagList',9,'zxj',10],[],e,s,gg)
_(o85,c95)
}
o85.wxXCkey=1
o85.wxXCkey=3
_(c65,h75)
_(o45,c65)
var f55=_v()
_(o45,f55)
if(_oz(z,89,e,s,gg)){f55.wxVkey=1
var o05=_mz(z,'bubble',['backgroundColor',90,'bind:__l',1,'class',2,'text',3,'vueId',4],[],e,s,gg)
_(f55,o05)
}
f55.wxXCkey=1
f55.wxXCkey=3
_(eZ5,o45)
var lA6=_n('view')
_rz(z,lA6,'class',95,e,s,gg)
var aB6=_oz(z,96,e,s,gg)
_(lA6,aB6)
_(eZ5,lA6)
b15.wxXCkey=1
_(lW5,eZ5)
var tC6=_mz(z,'switch-btn',['bind:__l',97,'bind:toggleChoose',1,'chooseOn',2,'class',3,'data-event-opts',4,'vueId',5],[],e,s,gg)
_(lW5,tC6)
_(oV5,lW5)
var eD6=_n('view')
_rz(z,eD6,'class',103,e,s,gg)
var bE6=_n('view')
_rz(z,bE6,'class',104,e,s,gg)
var oF6=_oz(z,105,e,s,gg)
_(bE6,oF6)
_(eD6,bE6)
var xG6=_n('view')
_rz(z,xG6,'class',106,e,s,gg)
var oH6=_v()
_(xG6,oH6)
if(_oz(z,107,e,s,gg)){oH6.wxVkey=1
var fI6=_n('view')
_rz(z,fI6,'class',108,e,s,gg)
var cJ6=_oz(z,109,e,s,gg)
_(fI6,cJ6)
_(oH6,fI6)
}
var hK6=_n('view')
_rz(z,hK6,'class',110,e,s,gg)
var cM6=_mz(z,'view',['class',111,'style',1],[],e,s,gg)
var oN6=_mz(z,'custom-input',['bind:__l',113,'bind:blur',1,'bind:focus',2,'bind:input',3,'bind:minus',4,'bind:plus',5,'bind:save',6,'class',7,'confirmType',8,'data-event-opts',9,'data-ref',10,'extraKey',11,'fontColor',12,'integer',13,'keyBoardTheme',14,'maxLength',15,'placeholder',16,'simpleMode',17,'stepper',18,'textAlign',19,'theme',20,'value',21,'vueId',22,'vueSlots',23],[],e,s,gg)
var lO6=_v()
_(oN6,lO6)
if(_oz(z,137,e,s,gg)){lO6.wxVkey=1
var aP6=_mz(z,'tag-list',['bind:__l',138,'bind:tagClick',1,'class',2,'data-event-opts',3,'isUp',4,'priceAcc',5,'showPrice',6,'slot',7,'vueId',8,'zdfTagList',9,'zxj',10],[],e,s,gg)
_(lO6,aP6)
}
lO6.wxXCkey=1
lO6.wxXCkey=3
_(cM6,oN6)
_(hK6,cM6)
var oL6=_v()
_(hK6,oL6)
if(_oz(z,149,e,s,gg)){oL6.wxVkey=1
var tQ6=_mz(z,'bubble',['backgroundColor',150,'bind:__l',1,'class',2,'text',3,'vueId',4],[],e,s,gg)
_(oL6,tQ6)
}
oL6.wxXCkey=1
oL6.wxXCkey=3
_(xG6,hK6)
var eR6=_n('view')
_rz(z,eR6,'class',155,e,s,gg)
var bS6=_oz(z,156,e,s,gg)
_(eR6,bS6)
_(xG6,eR6)
oH6.wxXCkey=1
_(eD6,xG6)
var oT6=_mz(z,'switch-btn',['bind:__l',157,'bind:toggleChoose',1,'chooseOn',2,'class',3,'data-event-opts',4,'vueId',5],[],e,s,gg)
_(eD6,oT6)
_(oV5,eD6)
var xU6=_n('view')
_rz(z,xU6,'class',163,e,s,gg)
var oV6=_n('view')
_rz(z,oV6,'class',164,e,s,gg)
var fW6=_oz(z,165,e,s,gg)
_(oV6,fW6)
_(xU6,oV6)
var cX6=_n('view')
_rz(z,cX6,'class',166,e,s,gg)
var hY6=_n('view')
_rz(z,hY6,'class',167,e,s,gg)
var c16=_mz(z,'view',['class',168,'style',1],[],e,s,gg)
var o26=_mz(z,'custom-input',['bind:__l',170,'bind:blur',1,'bind:focus',2,'bind:input',3,'bind:minus',4,'bind:plus',5,'bind:save',6,'class',7,'confirmType',8,'data-event-opts',9,'data-ref',10,'extraKey',11,'fontColor',12,'integer',13,'keyBoardTheme',14,'maxLength',15,'placeholder',16,'simpleMode',17,'stepper',18,'textAlign',19,'theme',20,'value',21,'vueId',22,'vueSlots',23],[],e,s,gg)
var l36=_v()
_(o26,l36)
if(_oz(z,194,e,s,gg)){l36.wxVkey=1
var a46=_mz(z,'tag-list',['bind:__l',195,'bind:tagClick',1,'class',2,'data-event-opts',3,'isUp',4,'priceAcc',5,'showPrice',6,'slot',7,'vueId',8,'zdfTagList',9,'zxj',10],[],e,s,gg)
_(l36,a46)
}
l36.wxXCkey=1
l36.wxXCkey=3
_(c16,o26)
_(hY6,c16)
var oZ6=_v()
_(hY6,oZ6)
if(_oz(z,206,e,s,gg)){oZ6.wxVkey=1
var t56=_mz(z,'bubble',['backgroundColor',207,'bind:__l',1,'class',2,'text',3,'vueId',4],[],e,s,gg)
_(oZ6,t56)
}
oZ6.wxXCkey=1
oZ6.wxXCkey=3
_(cX6,hY6)
var e66=_n('view')
_rz(z,e66,'class',212,e,s,gg)
var b76=_oz(z,213,e,s,gg)
_(e66,b76)
_(cX6,e66)
_(xU6,cX6)
var o86=_mz(z,'switch-btn',['bind:__l',214,'bind:toggleChoose',1,'chooseOn',2,'class',3,'data-event-opts',4,'vueId',5],[],e,s,gg)
_(xU6,o86)
_(oV5,xU6)
var x96=_n('view')
_rz(z,x96,'class',220,e,s,gg)
var o06=_n('view')
_rz(z,o06,'class',221,e,s,gg)
var fA7=_oz(z,222,e,s,gg)
_(o06,fA7)
_(x96,o06)
var cB7=_n('view')
_rz(z,cB7,'class',223,e,s,gg)
var hC7=_n('view')
_rz(z,hC7,'class',224,e,s,gg)
var cE7=_mz(z,'view',['class',225,'style',1],[],e,s,gg)
var oF7=_mz(z,'custom-input',['bind:__l',227,'bind:blur',1,'bind:focus',2,'bind:input',3,'bind:minus',4,'bind:plus',5,'bind:save',6,'class',7,'confirmType',8,'data-event-opts',9,'data-ref',10,'extraKey',11,'fontColor',12,'integer',13,'keyBoardTheme',14,'maxLength',15,'placeholder',16,'simpleMode',17,'stepper',18,'textAlign',19,'theme',20,'value',21,'vueId',22,'vueSlots',23],[],e,s,gg)
var lG7=_v()
_(oF7,lG7)
if(_oz(z,251,e,s,gg)){lG7.wxVkey=1
var aH7=_mz(z,'tag-list',['bind:__l',252,'bind:tagClick',1,'class',2,'data-event-opts',3,'isUp',4,'priceAcc',5,'showPrice',6,'slot',7,'vueId',8,'zdfTagList',9,'zxj',10],[],e,s,gg)
_(lG7,aH7)
}
lG7.wxXCkey=1
lG7.wxXCkey=3
_(cE7,oF7)
_(hC7,cE7)
var oD7=_v()
_(hC7,oD7)
if(_oz(z,263,e,s,gg)){oD7.wxVkey=1
var tI7=_mz(z,'bubble',['backgroundColor',264,'bind:__l',1,'class',2,'text',3,'vueId',4],[],e,s,gg)
_(oD7,tI7)
}
oD7.wxXCkey=1
oD7.wxXCkey=3
_(cB7,hC7)
var eJ7=_n('view')
_rz(z,eJ7,'class',269,e,s,gg)
var bK7=_oz(z,270,e,s,gg)
_(eJ7,bK7)
_(cB7,eJ7)
_(x96,cB7)
var oL7=_mz(z,'switch-btn',['bind:__l',271,'bind:toggleChoose',1,'chooseOn',2,'class',3,'data-event-opts',4,'vueId',5],[],e,s,gg)
_(x96,oL7)
_(oV5,x96)
_(oH5,oV5)
}
var lI5=_v()
_(cG5,lI5)
if(_oz(z,277,e,s,gg)){lI5.wxVkey=1
var xM7=_n('view')
_rz(z,xM7,'class',278,e,s,gg)
var oN7=_mz(z,'root-portal',['bind:__l',279,'class',1,'enable',2,'vueId',3,'vueSlots',4],[],e,s,gg)
var fO7=_mz(z,'ydtx-tip',['bind:__l',284,'bind:closePop',1,'class',2,'data-event-opts',3,'vueId',4],[],e,s,gg)
_(oN7,fO7)
_(xM7,oN7)
_(lI5,xM7)
}
var aJ5=_v()
_(cG5,aJ5)
if(_oz(z,289,e,s,gg)){aJ5.wxVkey=1
var cP7=_mz(z,'ydtx-tip',['bind:__l',290,'bind:closePop',1,'class',2,'data-event-opts',3,'vueId',4],[],e,s,gg)
_(aJ5,cP7)
}
oH5.wxXCkey=1
oH5.wxXCkey=3
oH5.wxXCkey=3
lI5.wxXCkey=1
lI5.wxXCkey=3
aJ5.wxXCkey=1
aJ5.wxXCkey=3
_(oF5,cG5)
}
oF5.wxXCkey=1
oF5.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_36";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_36();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/quote/stock-remind-setting/components/settingDetail.wxml'] = [$gwx6_XC_36, './pages/quote/stock-remind-setting/components/settingDetail.wxml'];else __wxAppCode__['pages/quote/stock-remind-setting/components/settingDetail.wxml'] = $gwx6_XC_36( './pages/quote/stock-remind-setting/components/settingDetail.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/quote/stock-remind-setting/components/settingDetail.wxss'] = setCssToHead([".",[1],"pop-content-container.",[1],"up.",[1],"data-v-9c9aabae{padding-bottom:0}\n.",[1],"pop-content-container .",[1],"settings-wrap .",[1],"set-item.",[1],"data-v-9c9aabae{align-items:center;background-color:var(--color-white);border-radius:2.133vmin;color:var(--color-heavygray);display:flex;font-size:4.267vmin;font-weight:400;height:17.067vmin;justify-content:space-between;margin:3.2vmin 0;padding:0 3.2vmin}\n.",[1],"pop-content-container .",[1],"settings-wrap .",[1],"set-item.",[1],"last.",[1],"data-v-9c9aabae{border-bottom:0}\n.",[1],"pop-content-container .",[1],"settings-wrap .",[1],"set-item .",[1],"content.",[1],"data-v-9c9aabae{align-items:center;display:flex;flex:1;justify-content:flex-end;margin-right:6.8vmin}\n.",[1],"pop-content-container .",[1],"settings-wrap .",[1],"set-item .",[1],"content .",[1],"tag.",[1],"data-v-9c9aabae{background-color:var(--fill-1);border-radius:.533vmin;color:var(--color-midgray-1);font-size:2.933vmin;height:4.267vmin;line-height:4.267vmin;text-align:center;width:10.4vmin}\n.",[1],"pop-content-container .",[1],"settings-wrap .",[1],"set-item .",[1],"content .",[1],"input-box.",[1],"data-v-9c9aabae{position:relative}\n.",[1],"pop-content-container .",[1],"settings-wrap .",[1],"set-item .",[1],"content .",[1],"input-box .",[1],"custom-input.",[1],"data-v-9c9aabae{border:0;height:5.867vmin;margin-top:-2vmin}\n.",[1],"pop-content-container .",[1],"settings-wrap .",[1],"set-item .",[1],"content .",[1],"input-box .",[1],"custom-input .",[1],"cursor.",[1],"data-v-9c9aabae{background-color:#e63535}\n.",[1],"pop-content-container .",[1],"settings-wrap .",[1],"set-item .",[1],"content .",[1],"input-box .",[1],"custom-input.",[1],"data-v-9c9aabae .",[1],"st-number-keyboard__custom .",[1],"st-number-keyboard__body{padding:3.2vmin .533vmin .533vmin 3.2vmin}\n.",[1],"pop-content-container .",[1],"settings-wrap .",[1],"set-item .",[1],"content .",[1],"unit.",[1],"data-v-9c9aabae{margin-left:2.667vmin}\n.",[1],"pop-content-container .",[1],"settings-wrap .",[1],"set-item .",[1],"label.",[1],"data-v-9c9aabae{align-items:center;display:flex}\n.",[1],"pop-content-container .",[1],"settings-wrap .",[1],"set-item .",[1],"label .",[1],"info-box.",[1],"data-v-9c9aabae{align-items:center;display:flex;height:100%;justify-content:flex-start;margin-left:1.6vmin;width:8vmin}\n.",[1],"pop-content-container .",[1],"settings-wrap .",[1],"set-item .",[1],"label .",[1],"info-box .",[1],"info-svg.",[1],"data-v-9c9aabae{height:4.267vmin;width:4.267vmin}\n",],undefined,{path:"./pages/quote/stock-remind-setting/components/settingDetail.wxss"});
}$gwx6_XC_37=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_37 || [];
function gz$gwx6_XC_37_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_37_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_37_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_37_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'__e'])
Z([3,'switch-box _div data-v-048aa866'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'toggleChooseSync']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([[4],[[5],[[5],[[5],[[5],[1,'_div']],[1,'data-v-048aa866']],[1,'switch']],[[2,'?:'],[[7],[3,'chooseOn']],[1,'on'],[1,'']]]])
Z([3,'switch-block _div data-v-048aa866'])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_37_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_37_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_37=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_37=true;
var x=['./pages/quote/stock-remind-setting/components/switchBtn.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_37_1()
var oR7=_mz(z,'view',['bindtap',0,'class',1,'data-event-opts',1],[],e,s,gg)
var cS7=_n('view')
_rz(z,cS7,'class',3,e,s,gg)
var oT7=_n('view')
_rz(z,oT7,'class',4,e,s,gg)
_(cS7,oT7)
_(oR7,cS7)
_(r,oR7)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_37";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_37();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/quote/stock-remind-setting/components/switchBtn.wxml'] = [$gwx6_XC_37, './pages/quote/stock-remind-setting/components/switchBtn.wxml'];else __wxAppCode__['pages/quote/stock-remind-setting/components/switchBtn.wxml'] = $gwx6_XC_37( './pages/quote/stock-remind-setting/components/switchBtn.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/quote/stock-remind-setting/components/switchBtn.wxss'] = setCssToHead([".",[1],"switch-box .",[1],"switch.",[1],"data-v-048aa866{background-color:rgba(38,46,64,.5);border-radius:4.267vmin;box-sizing:border-box;height:4.8vmin;position:relative;width:8vmin}\n.",[1],"switch-box .",[1],"switch .",[1],"switch-block.",[1],"data-v-048aa866{background-color:#fff;border-radius:100%;box-shadow:0 0 .133vmin 0 rgba(0,0,0,.05),0 0 .267vmin 0 rgba(0,0,0,.1),0 0 .4vmin 0 rgba(0,0,0,.05);height:4.267vmin;left:.267vmin;position:absolute;top:.267vmin;width:4.267vmin}\n.",[1],"switch-box .",[1],"switch.",[1],"on.",[1],"data-v-048aa866{background-color:#e63535;border:none}\n.",[1],"switch-box .",[1],"switch.",[1],"on .",[1],"switch-block.",[1],"data-v-048aa866{left:unset;right:.267vmin;top:.267vmin}\n",],undefined,{path:"./pages/quote/stock-remind-setting/components/switchBtn.wxss"});
}$gwx6_XC_38=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_38 || [];
function gz$gwx6_XC_38_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_38_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_38_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_38_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'mp-tag-list-container _div data-v-2325a86a'])
Z([[7],[3,'showPrice']])
Z([3,'mp-tag-list _div data-v-2325a86a'])
Z([3,'__i0__'])
Z([3,'item'])
Z([[7],[3,'priceTaglList']])
Z([3,'tagText'])
Z([3,'__e'])
Z([3,'tag-wrap _span data-v-2325a86a'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'handleTagClick']],[[4],[[5],[1,'$0']]]],[[4],[[5],[[4],[[5],[[4],[[5],[[5],[[5],[1,'priceTaglList']],[1,'tagText']],[[6],[[7],[3,'item']],[3,'tagText']]]]]]]]]]]]]]]])
Z([3,'tag _span data-v-2325a86a'])
Z([a,[[6],[[7],[3,'item']],[3,'tagText']]])
Z([3,'price _span data-v-2325a86a'])
Z([a,[[6],[[7],[3,'item']],[3,'priceText']]])
Z([[4],[[5],[[5],[[5],[[5],[[5],[[5],[1,'_div']],[1,'data-v-2325a86a']],[1,'mp-tag-list']],[1,'flex-space']],[1,'zdf']],[[2,'?:'],[[2,'<'],[[6],[[7],[3,'tagList']],[3,'length']],[1,4]],[1,'start'],[1,'']]]])
Z([3,'__i1__'])
Z(z[4])
Z([[7],[3,'tagList']])
Z([3,'id'])
Z(z[7])
Z([3,'tag-wrap center _span data-v-2325a86a'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'handleTagClick']],[[4],[[5],[1,'$0']]]],[[4],[[5],[[4],[[5],[[4],[[5],[[5],[[5],[1,'tagList']],[1,'id']],[[6],[[7],[3,'item']],[3,'id']]]]]]]]]]]]]]]])
Z([3,'text _span data-v-2325a86a'])
Z([a,z[11][1]])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_38_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_38_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_38=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_38=true;
var x=['./pages/quote/stock-remind-setting/components/tagList.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_38_1()
var aV7=_n('view')
_rz(z,aV7,'class',0,e,s,gg)
var tW7=_v()
_(aV7,tW7)
if(_oz(z,1,e,s,gg)){tW7.wxVkey=1
var eX7=_n('view')
_rz(z,eX7,'class',2,e,s,gg)
var bY7=_v()
_(eX7,bY7)
var oZ7=function(o27,x17,f37,gg){
var h57=_mz(z,'label',['bindtap',7,'class',1,'data-event-opts',2],[],o27,x17,gg)
var o67=_n('label')
_rz(z,o67,'class',10,o27,x17,gg)
var c77=_oz(z,11,o27,x17,gg)
_(o67,c77)
_(h57,o67)
var o87=_n('label')
_rz(z,o87,'class',12,o27,x17,gg)
var l97=_oz(z,13,o27,x17,gg)
_(o87,l97)
_(h57,o87)
_(f37,h57)
return f37
}
bY7.wxXCkey=2
_2z(z,5,oZ7,e,s,gg,bY7,'item','__i0__','tagText')
_(tW7,eX7)
}
else{tW7.wxVkey=2
var a07=_n('view')
_rz(z,a07,'class',14,e,s,gg)
var tA8=_v()
_(a07,tA8)
var eB8=function(oD8,bC8,xE8,gg){
var fG8=_mz(z,'label',['bindtap',19,'class',1,'data-event-opts',2],[],oD8,bC8,gg)
var cH8=_n('label')
_rz(z,cH8,'class',22,oD8,bC8,gg)
var hI8=_oz(z,23,oD8,bC8,gg)
_(cH8,hI8)
_(fG8,cH8)
_(xE8,fG8)
return xE8
}
tA8.wxXCkey=2
_2z(z,17,eB8,e,s,gg,tA8,'item','__i1__','id')
_(tW7,a07)
}
tW7.wxXCkey=1
_(r,aV7)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_38";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_38();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/quote/stock-remind-setting/components/tagList.wxml'] = [$gwx6_XC_38, './pages/quote/stock-remind-setting/components/tagList.wxml'];else __wxAppCode__['pages/quote/stock-remind-setting/components/tagList.wxml'] = $gwx6_XC_38( './pages/quote/stock-remind-setting/components/tagList.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/quote/stock-remind-setting/components/tagList.wxss'] = setCssToHead([".",[1],"mp-tag-list-container.",[1],"data-v-2325a86a{border-top:.133vmin solid #dcdfe6}\n.",[1],"mp-tag-list.",[1],"data-v-2325a86a{background-color:#f5f6fa;overflow-x:scroll;overflow-y:hidden;padding:3.2vmin 3.2vmin 0;white-space:nowrap}\n.",[1],"mp-tag-list.",[1],"flex-space.",[1],"data-v-2325a86a{align-items:center;display:flex;justify-content:space-between}\n.",[1],"mp-tag-list .",[1],"tag-wrap.",[1],"data-v-2325a86a{background:#fff;border:.133vmin solid #dcdfe6;border-radius:1.067vmin;color:#262e40;font-size:3.2vmin;font-weight:500;margin-right:2.133vmin;min-width:14.933vmin;padding:1.6vmin}\n.",[1],"mp-tag-list .",[1],"tag-wrap.",[1],"data-v-2325a86a:last-child{margin-right:0!important}\n.",[1],"mp-tag-list .",[1],"tag-wrap .",[1],"text.",[1],"data-v-2325a86a{height:4.267vmin;line-height:4.267vmin}\n.",[1],"mp-tag-list .",[1],"tag-wrap .",[1],"tag.",[1],"data-v-2325a86a{background-color:var(--fill-1);border-radius:.533vmin;color:var(--color-midgray-1);font-size:2.933vmin;font-weight:400;margin-right:1.333vmin;padding:0 .8vmin;text-align:center}\n.",[1],"mp-tag-list .",[1],"tag-wrap .",[1],"price.",[1],"data-v-2325a86a,.",[1],"mp-tag-list .",[1],"tag-wrap .",[1],"tag.",[1],"data-v-2325a86a{height:4.267vmin;line-height:4.267vmin;white-space:nowrap}\n.",[1],"mp-tag-list .",[1],"tag-wrap.",[1],"data-v-2325a86a:active{background-color:#e9ebf0}\n[data-theme\x3ddark] .",[1],"mp-tag-list .",[1],"tag-wrap.",[1],"data-v-2325a86a:active{background:#191e27}\n.",[1],"mp-tag-list.",[1],"zdf .",[1],"tag-wrap.",[1],"center.",[1],"data-v-2325a86a{display:inline-flex;justify-content:center}\n.",[1],"mp-tag-list.",[1],"start.",[1],"data-v-2325a86a{justify-content:flex-start}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/quote/stock-remind-setting/components/tagList.wxss:1:1127)",{path:"./pages/quote/stock-remind-setting/components/tagList.wxss"});
}$gwx6_XC_39=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_39 || [];
function gz$gwx6_XC_39_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_39_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_39_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_39_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'__e'])
Z([3,'_div data-v-668ac9c8'])
Z([[4],[[5],[[4],[[5],[[5],[1,'touchmove']],[[4],[[5],[[4],[[5],[[5],[1,'e0']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z(z[0])
Z([3,'pop-mask _div data-v-668ac9c8'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'closePop']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'pop-content-wrap _div data-v-668ac9c8'])
Z([3,'md-presetting-container _div data-v-668ac9c8'])
Z([3,'presetting-content-box _div data-v-668ac9c8'])
Z([3,'detail-setting-entrance _div data-v-668ac9c8'])
Z([3,'异动触发目前包含「实时异动」和「区间异动」两类策略。'])
Z(z[9])
Z([3,'1. 实时异动提醒：关注股票盘中价格大幅变动（如涨跌超5%、涨跌停、振幅达10%等）；'])
Z(z[9])
Z([3,'2. 区间异动提醒：关注股票近期波动显著（如创60日新高新低，近1个月高点回撤超20%等）'])
Z(z[9])
Z([3,'上述触发阈值因股票属性可能会略有差异。'])
Z(z[0])
Z([3,'know-text _div data-v-668ac9c8'])
Z(z[5])
Z([3,'我知道了'])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_39_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_39_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_39=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_39=true;
var x=['./pages/quote/stock-remind-setting/components/ydtxTip.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_39_1()
var cK8=_mz(z,'view',['catchtouchmove',0,'class',1,'data-event-opts',1],[],e,s,gg)
var oL8=_mz(z,'view',['bindtap',3,'class',1,'data-event-opts',2],[],e,s,gg)
_(cK8,oL8)
var lM8=_n('view')
_rz(z,lM8,'class',6,e,s,gg)
var aN8=_n('view')
_rz(z,aN8,'class',7,e,s,gg)
var tO8=_n('view')
_rz(z,tO8,'class',8,e,s,gg)
var eP8=_n('view')
_rz(z,eP8,'class',9,e,s,gg)
var bQ8=_oz(z,10,e,s,gg)
_(eP8,bQ8)
_(tO8,eP8)
var oR8=_n('view')
_rz(z,oR8,'class',11,e,s,gg)
var xS8=_oz(z,12,e,s,gg)
_(oR8,xS8)
_(tO8,oR8)
var oT8=_n('view')
_rz(z,oT8,'class',13,e,s,gg)
var fU8=_oz(z,14,e,s,gg)
_(oT8,fU8)
_(tO8,oT8)
var cV8=_n('view')
_rz(z,cV8,'class',15,e,s,gg)
var hW8=_oz(z,16,e,s,gg)
_(cV8,hW8)
_(tO8,cV8)
_(aN8,tO8)
var oX8=_mz(z,'view',['bindtap',17,'class',1,'data-event-opts',2],[],e,s,gg)
var cY8=_oz(z,20,e,s,gg)
_(oX8,cY8)
_(aN8,oX8)
_(lM8,aN8)
_(cK8,lM8)
_(r,cK8)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_39";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_39();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/quote/stock-remind-setting/components/ydtxTip.wxml'] = [$gwx6_XC_39, './pages/quote/stock-remind-setting/components/ydtxTip.wxml'];else __wxAppCode__['pages/quote/stock-remind-setting/components/ydtxTip.wxml'] = $gwx6_XC_39( './pages/quote/stock-remind-setting/components/ydtxTip.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/quote/stock-remind-setting/components/ydtxTip.wxss'] = setCssToHead([".",[1],"pop-mask.",[1],"data-v-668ac9c8{background:rgba(0,0,0,.4);bottom:0;left:0;position:fixed;right:0;top:0;z-index:1000}\n.",[1],"pop-content-wrap.",[1],"data-v-668ac9c8{background-color:#fff;border-radius:1.6vmin;height:93.6vmin;left:50%;margin-left:-40vmin;margin-top:-46.8vmin;overflow:hidden;position:fixed;top:50%;width:80vmin;z-index:5000}\n.",[1],"md-presetting-container.",[1],"data-v-668ac9c8{color:#262e40;font-size:4.267vmin;line-height:8.533vmin;text-align:left}\n.",[1],"md-presetting-container .",[1],"presetting-content-box.",[1],"data-v-668ac9c8{background-color:#fff;color:#475166;padding:6.4vmin}\n.",[1],"md-presetting-container .",[1],"presetting-content-box .",[1],"detail-setting-entrance.",[1],"data-v-668ac9c8{color:var(--color-heavygray);font-size:4.267vmin;font-weight:400;line-height:6.8vmin}\n.",[1],"md-presetting-container .",[1],"know-text.",[1],"data-v-668ac9c8{background-color:#fff;border-top:.133vmin solid var(--border-light);color:var(--color-red);font-size:4.8vmin;font-weight:600;line-height:12.8vmin;text-align:center}\n",],undefined,{path:"./pages/quote/stock-remind-setting/components/ydtxTip.wxss"});
}$gwx6_XC_40=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_40 || [];
function gz$gwx6_XC_40_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_40_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_40_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_40_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showPop']])
Z([3,'__e'])
Z([[4],[[5],[[5],[[5],[[5],[1,'stock-remind-setting']],[1,'_div']],[1,'data-v-01886844']],[[2,'?:'],[[7],[3,'fromLct']],[1,'from-lct'],[1,'']]]])
Z([[4],[[5],[[4],[[5],[[5],[1,'touchmove']],[[4],[[5],[[4],[[5],[[5],[1,'e0']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z(z[1])
Z([3,'pop-mask _div data-v-01886844'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'colsePop']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'pop-content-wrap _div data-v-01886844'])
Z([3,'nav-bar _div data-v-01886844'])
Z([3,'title _span data-v-01886844'])
Z([a,[[7],[3,'title']]])
Z(z[1])
Z([3,'close-container _span data-v-01886844'])
Z(z[6])
Z([3,'close-btn _img data-v-01886844'])
Z([3,'https://st.gtimg.com/design/f2a8543fd8a53d011af849bf437d80d5.png'])
Z([3,'__l'])
Z(z[1])
Z([3,'data-v-01886844'])
Z([[4],[[5],[[4],[[5],[[5],[1,'^gotoSettingPage']],[[4],[[5],[[4],[[5],[1,'handleSetClick']]]]]]]]])
Z([[7],[3,'fromLct']])
Z([[7],[3,'preplaceData']])
Z([[7],[3,'symbol']])
Z([3,'845e1122-1'])
Z(z[1])
Z([[4],[[5],[[5],[[5],[[5],[1,'_div']],[1,'data-v-01886844']],[1,'remind-save-btn']],[[6],[[7],[3,'hqBridge']],[3,'ENV']]]])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'handleSave']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([a,[[2,'?:'],[[7],[3,'fromLct']],[1,'开启提醒'],[1,'开启']]])
Z(z[20])
Z(z[1])
Z([3,'setting-tips _div data-v-01886844'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'handleSetClick']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'调整提醒条件'])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_40_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_40_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_40=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_40=true;
var x=['./pages/quote/stock-remind-setting/openRemindPop.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_40_1()
var l18=_v()
_(r,l18)
if(_oz(z,0,e,s,gg)){l18.wxVkey=1
var a28=_mz(z,'view',['catchtouchmove',1,'class',1,'data-event-opts',2],[],e,s,gg)
var t38=_mz(z,'view',['bindtap',4,'class',1,'data-event-opts',2],[],e,s,gg)
_(a28,t38)
var e48=_n('view')
_rz(z,e48,'class',7,e,s,gg)
var o68=_n('view')
_rz(z,o68,'class',8,e,s,gg)
var x78=_n('label')
_rz(z,x78,'class',9,e,s,gg)
var o88=_oz(z,10,e,s,gg)
_(x78,o88)
_(o68,x78)
var f98=_mz(z,'label',['bindtap',11,'class',1,'data-event-opts',2],[],e,s,gg)
var c08=_mz(z,'image',['class',14,'src',1],[],e,s,gg)
_(f98,c08)
_(o68,f98)
_(e48,o68)
var hA9=_mz(z,'pre-setting-remind',['bind:__l',16,'bind:gotoSettingPage',1,'class',2,'data-event-opts',3,'fromLct',4,'ratios',5,'symbol',6,'vueId',7],[],e,s,gg)
_(e48,hA9)
var oB9=_mz(z,'view',['bindtap',24,'class',1,'data-event-opts',2],[],e,s,gg)
var cC9=_oz(z,27,e,s,gg)
_(oB9,cC9)
_(e48,oB9)
var b58=_v()
_(e48,b58)
if(_oz(z,28,e,s,gg)){b58.wxVkey=1
var oD9=_mz(z,'view',['bindtap',29,'class',1,'data-event-opts',2],[],e,s,gg)
var lE9=_oz(z,32,e,s,gg)
_(oD9,lE9)
_(b58,oD9)
}
b58.wxXCkey=1
_(a28,e48)
_(l18,a28)
}
l18.wxXCkey=1
l18.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_40";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_40();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/quote/stock-remind-setting/openRemindPop.wxml'] = [$gwx6_XC_40, './pages/quote/stock-remind-setting/openRemindPop.wxml'];else __wxAppCode__['pages/quote/stock-remind-setting/openRemindPop.wxml'] = $gwx6_XC_40( './pages/quote/stock-remind-setting/openRemindPop.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/quote/stock-remind-setting/openRemindPop.wxss'] = setCssToHead([".",[1],"stock-remind-setting.",[1],"data-v-01886844{text-align:center}\n.",[1],"stock-remind-setting .",[1],"pop-mask.",[1],"data-v-01886844{background:rgba(0,0,0,.4);bottom:0;left:0;position:fixed;right:0;top:0;z-index:1000}\n.",[1],"stock-remind-setting .",[1],"pop-content-wrap.",[1],"data-v-01886844{background-color:#fff;border-radius:2.133vmin 2.133vmin 0 0;bottom:0;left:0;min-height:82.133vmin;overflow:hidden;padding-bottom:calc(2.667vmin + env(safe-area-inset-bottom));position:fixed;right:0;z-index:5000}\n.",[1],"stock-remind-setting .",[1],"pop-content-wrap .",[1],"nav-bar.",[1],"data-v-01886844{padding:4.267vmin 0;position:relative;text-align:center}\n.",[1],"stock-remind-setting .",[1],"pop-content-wrap .",[1],"nav-bar .",[1],"title.",[1],"data-v-01886844{color:var(--color-heavygray);font-size:4.8vmin;font-weight:500;line-height:6.667vmin}\n.",[1],"stock-remind-setting .",[1],"pop-content-wrap .",[1],"nav-bar .",[1],"close-container.",[1],"data-v-01886844{align-items:center;display:flex;height:12vmin;justify-content:flex-end;position:absolute;right:0;top:1.333vmin;width:20vmin}\n.",[1],"stock-remind-setting .",[1],"pop-content-wrap .",[1],"nav-bar .",[1],"close-container .",[1],"close-btn.",[1],"data-v-01886844{height:2.667vmin;margin-right:3.2vmin;width:2.667vmin}\n.",[1],"stock-remind-setting .",[1],"pop-content-wrap .",[1],"remind-save-btn.",[1],"data-v-01886844{background-color:#e63535;border-radius:1.067vmin;color:#fff;font-size:4.267vmin;font-weight:600;line-height:5.867vmin;margin:4.267vmin 3.2vmin 0;padding:2.933vmin 5.333vmin;text-align:center}\n.",[1],"stock-remind-setting .",[1],"pop-content-wrap .",[1],"remind-save-btn.",[1],"wzq.",[1],"data-v-01886844{background-color:#3077ec}\n.",[1],"stock-remind-setting .",[1],"pop-content-wrap .",[1],"setting-tips.",[1],"data-v-01886844{color:#4774b3;font-size:3.733vmin;margin-top:4.267vmin}\n.",[1],"stock-remind-setting.",[1],"from-lct .",[1],"remind-save-btn.",[1],"data-v-01886844{background-color:#3077ec}\n",],undefined,{path:"./pages/quote/stock-remind-setting/openRemindPop.wxss"});
}$gwx6_XC_41=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_41 || [];
function gz$gwx6_XC_41_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_41_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_41_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_41_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[4],[[5],[[5],[[5],[[5],[1,'md-remind-list']],[1,'_div']],[1,'data-v-7738b733']],[[2,'?:'],[[7],[3,'noData']],[1,'nodata'],[1,'']]]])
Z([[2,'!'],[[7],[3,'noData']]])
Z([3,'list-wrap _div data-v-7738b733'])
Z([3,'list-box _div data-v-7738b733'])
Z([3,'__i0__'])
Z([3,'item'])
Z([[7],[3,'list']])
Z([3,'scode'])
Z([3,'__l'])
Z([3,'__e'])
Z([3,'data-v-7738b733'])
Z([[4],[[5],[[4],[[5],[[5],[1,'^refresh']],[[4],[[5],[[4],[[5],[1,'queryRemindList']]]]]]]]])
Z([[7],[3,'item']])
Z([[2,'+'],[1,'dbc4e370-1-'],[[7],[3,'__i0__']]])
Z([3,'zxg-logo _div data-v-7738b733'])
Z([3,'add-stock-wrap _div data-v-7738b733'])
Z(z[9])
Z([3,'add-stock-btn _div data-v-7738b733'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'handleAddStockClick']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'添加股票提醒'])
Z([3,'nodata-wrap _div data-v-7738b733'])
Z([3,'nodata-img _img data-v-7738b733'])
Z([3,'https://st.gtimg.com/design/5bbbe01fb0c0bc8f3017041334e19929.png'])
Z([3,'nodata-text _div data-v-7738b733'])
Z([3,'你还没有添加股票提醒'])
Z(z[9])
Z([3,'add-btn _div data-v-7738b733'])
Z(z[18])
Z(z[19])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_41_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_41_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_41=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_41=true;
var x=['./pages/quote/stock-remind-setting/remindList.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_41_1()
var tG9=_n('view')
_rz(z,tG9,'class',0,e,s,gg)
var eH9=_v()
_(tG9,eH9)
if(_oz(z,1,e,s,gg)){eH9.wxVkey=1
var bI9=_n('view')
_rz(z,bI9,'class',2,e,s,gg)
var oJ9=_n('view')
_rz(z,oJ9,'class',3,e,s,gg)
var xK9=_v()
_(oJ9,xK9)
var oL9=function(cN9,fM9,hO9,gg){
var cQ9=_mz(z,'remind-item',['bind:__l',8,'bind:refresh',1,'class',2,'data-event-opts',3,'itemData',4,'vueId',5],[],cN9,fM9,gg)
_(hO9,cQ9)
return hO9
}
xK9.wxXCkey=4
_2z(z,6,oL9,e,s,gg,xK9,'item','__i0__','scode')
_(bI9,oJ9)
var oR9=_n('view')
_rz(z,oR9,'class',14,e,s,gg)
_(bI9,oR9)
_(eH9,bI9)
var lS9=_n('view')
_rz(z,lS9,'class',15,e,s,gg)
var aT9=_mz(z,'view',['bindtap',16,'class',1,'data-event-opts',2],[],e,s,gg)
var tU9=_oz(z,19,e,s,gg)
_(aT9,tU9)
_(lS9,aT9)
_(eH9,lS9)
}
else{eH9.wxVkey=2
var eV9=_n('view')
_rz(z,eV9,'class',20,e,s,gg)
var bW9=_mz(z,'image',['class',21,'src',1],[],e,s,gg)
_(eV9,bW9)
var oX9=_n('view')
_rz(z,oX9,'class',23,e,s,gg)
var xY9=_oz(z,24,e,s,gg)
_(oX9,xY9)
_(eV9,oX9)
var oZ9=_mz(z,'view',['bindtap',25,'class',1,'data-event-opts',2],[],e,s,gg)
var f19=_oz(z,28,e,s,gg)
_(oZ9,f19)
_(eV9,oZ9)
_(eH9,eV9)
}
eH9.wxXCkey=1
eH9.wxXCkey=3
_(r,tG9)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_41";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_41();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/quote/stock-remind-setting/remindList.wxml'] = [$gwx6_XC_41, './pages/quote/stock-remind-setting/remindList.wxml'];else __wxAppCode__['pages/quote/stock-remind-setting/remindList.wxml'] = $gwx6_XC_41( './pages/quote/stock-remind-setting/remindList.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/quote/stock-remind-setting/remindList.wxss'] = setCssToHead([".",[1],"md-remind-list.",[1],"data-v-7738b733{background-color:#f5f6f9;padding-top:.133vmin}\n.",[1],"md-remind-list.",[1],"nodata.",[1],"data-v-7738b733{height:100vh;position:relative}\n.",[1],"md-remind-list .",[1],"list-wrap.",[1],"data-v-7738b733{box-sizing:border-box;min-height:100vh;padding-bottom:calc(21.333vmin + env(safe-area-inset-bottom))}\n.",[1],"md-remind-list .",[1],"list-wrap .",[1],"list-box.",[1],"data-v-7738b733{min-height:75vh}\n.",[1],"md-remind-list .",[1],"list-wrap .",[1],"zxg-logo.",[1],"data-v-7738b733{background-image:url(https://st.gtimg.com/design/114b3ab0b5052774e13de00c771146a1.png);background-position:50%;background-repeat:no-repeat;background-size:24.267vmin 4.8vmin;height:17.6vmin}\n.",[1],"md-remind-list .",[1],"add-stock-wrap.",[1],"data-v-7738b733{background-color:#fff;border-top:.133vmin solid #e9ebf0;bottom:0;left:0;padding-bottom:calc(2.667vmin + env(safe-area-inset-bottom));position:fixed;right:0}\n.",[1],"md-remind-list .",[1],"add-stock-wrap .",[1],"add-stock-btn.",[1],"data-v-7738b733{background-color:#e63535;border-radius:1.067vmin;color:#fff;font-size:4.267vmin;font-weight:600;height:11.733vmin;line-height:11.733vmin;margin:3.067vmin 3.2vmin 3.2vmin;text-align:center}\n.",[1],"md-remind-list .",[1],"nodata-wrap.",[1],"data-v-7738b733{align-items:center;display:flex;flex-direction:column;left:50%;position:absolute;top:45%;transform:translate(-50%,-50%)}\n.",[1],"md-remind-list .",[1],"nodata-wrap .",[1],"nodata-img.",[1],"data-v-7738b733{height:16vmin;width:13.333vmin}\n.",[1],"md-remind-list .",[1],"nodata-wrap .",[1],"nodata-text.",[1],"data-v-7738b733{color:#98a0b3;font-size:3.733vmin;line-height:3.733vmin;margin:3.2vmin 0 5.333vmin}\n.",[1],"md-remind-list .",[1],"nodata-wrap .",[1],"add-btn.",[1],"data-v-7738b733{background-color:#e63535;border-radius:1.067vmin;color:#fff;font-size:3.2vmin;font-weight:700;padding:1.467vmin 0;text-align:center;width:23.467vmin}\n",],undefined,{path:"./pages/quote/stock-remind-setting/remindList.wxss"});
}$gwx6_XC_42=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_42 || [];
function gz$gwx6_XC_42_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_42_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_42_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_42_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_div data-v-d9420aac'])
Z([[7],[3,'showTopbar']])
Z([3,'__l'])
Z([3,'__e'])
Z([3,'data-v-d9420aac'])
Z([[4],[[5],[[4],[[5],[[5],[1,'^getTopBarHeight']],[[4],[[5],[[4],[[5],[1,'getTopBarHeight']]]]]]]]])
Z([[7],[3,'fixTopbar']])
Z([3,'4fae1d32-1'])
Z([3,'md-setting-page _div data-v-d9420aac'])
Z([[7],[3,'isDebt']])
Z([3,'stock-info-box md-box debt _div data-v-d9420aac'])
Z([3,'stock-name _div data-v-d9420aac'])
Z([a,[[7],[3,'name']]])
Z([[4],[[5],[[5],[[5],[[5],[[5],[1,'_div']],[1,'data-v-d9420aac']],[1,'stock-price']],[1,'right-text']],[1,'up']]])
Z([a,[[2,'+'],[[7],[3,'zxj']],[1,'%']]])
Z([3,'stock-info-box md-box _div data-v-d9420aac'])
Z(z[11])
Z([a,z[12][1]])
Z([3,'line-right _div data-v-d9420aac'])
Z([[4],[[5],[[5],[[5],[[5],[[5],[1,'_div']],[1,'data-v-d9420aac']],[1,'stock-price']],[1,'right-text']],[[7],[3,'upDown']]]])
Z([a,[[7],[3,'zxj']]])
Z([[4],[[5],[[5],[[5],[[5],[[5],[1,'_div']],[1,'data-v-d9420aac']],[1,'stock-zdf']],[1,'right-text']],[[7],[3,'upDown']]]])
Z([a,[[2,'+'],[[7],[3,'zdf']],[1,'%']]])
Z([[7],[3,'initialData']])
Z(z[2])
Z(z[3])
Z(z[3])
Z([3,'data-v-d9420aac vue-ref'])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'^saveSetting']],[[4],[[5],[[4],[[5],[1,'handleSaveClick']]]]]]]],[[4],[[5],[[5],[1,'^updateRimindData']],[[4],[[5],[[4],[[5],[1,'handleUpdateRimindData']]]]]]]]])
Z([3,'settingDetail'])
Z(z[23])
Z(z[9])
Z([[7],[3,'market']])
Z([[7],[3,'scode']])
Z([[7],[3,'stockOverView']])
Z([3,'4fae1d32-2'])
Z([[7],[3,'zdfMax']])
Z([[7],[3,'zdfTagList']])
Z(z[3])
Z([3,'list-entry _div data-v-d9420aac'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[1,'routeToList']]]]]]]]])
Z([3,'_span data-v-d9420aac'])
Z([3,'查看全部提醒'])
Z([3,'arrow-right _span data-v-d9420aac'])
Z([[2,'==='],[[6],[[7],[3,'hqBridge']],[3,'ENV']],[1,'wzq_light']])
Z([3,'logo-wrap _div data-v-d9420aac'])
Z([3,'zxg-logo _div data-v-d9420aac'])
Z([3,'save-btn-wrap _div data-v-d9420aac'])
Z(z[3])
Z([3,'save-btn _div data-v-d9420aac'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e0']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'保存'])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_42_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_42_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_42=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_42=true;
var x=['./pages/quote/stock-remind-setting/settingPage.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_42_1()
var h39=_n('view')
_rz(z,h39,'class',0,e,s,gg)
var o49=_v()
_(h39,o49)
if(_oz(z,1,e,s,gg)){o49.wxVkey=1
var c59=_mz(z,'topbar',['bind:__l',2,'bind:getTopBarHeight',1,'class',2,'data-event-opts',3,'isFixed',4,'vueId',5],[],e,s,gg)
_(o49,c59)
}
var o69=_n('view')
_rz(z,o69,'class',8,e,s,gg)
var l79=_v()
_(o69,l79)
if(_oz(z,9,e,s,gg)){l79.wxVkey=1
var e09=_n('view')
_rz(z,e09,'class',10,e,s,gg)
var bA0=_n('view')
_rz(z,bA0,'class',11,e,s,gg)
var oB0=_oz(z,12,e,s,gg)
_(bA0,oB0)
_(e09,bA0)
var xC0=_n('view')
_rz(z,xC0,'class',13,e,s,gg)
var oD0=_oz(z,14,e,s,gg)
_(xC0,oD0)
_(e09,xC0)
_(l79,e09)
}
else{l79.wxVkey=2
var fE0=_n('view')
_rz(z,fE0,'class',15,e,s,gg)
var cF0=_n('view')
_rz(z,cF0,'class',16,e,s,gg)
var hG0=_oz(z,17,e,s,gg)
_(cF0,hG0)
_(fE0,cF0)
var oH0=_n('view')
_rz(z,oH0,'class',18,e,s,gg)
var cI0=_n('view')
_rz(z,cI0,'class',19,e,s,gg)
var oJ0=_oz(z,20,e,s,gg)
_(cI0,oJ0)
_(oH0,cI0)
var lK0=_n('view')
_rz(z,lK0,'class',21,e,s,gg)
var aL0=_oz(z,22,e,s,gg)
_(lK0,aL0)
_(oH0,lK0)
_(fE0,oH0)
_(l79,fE0)
}
var a89=_v()
_(o69,a89)
if(_oz(z,23,e,s,gg)){a89.wxVkey=1
var tM0=_mz(z,'setting-detail',['bind:__l',24,'bind:saveSetting',1,'bind:updateRimindData',2,'class',3,'data-event-opts',4,'data-ref',5,'initialData',6,'isDebt',7,'market',8,'scode',9,'stockOverView',10,'vueId',11,'zdfMax',12,'zdfTagList',13],[],e,s,gg)
_(a89,tM0)
}
var eN0=_mz(z,'view',['bindtap',38,'class',1,'data-event-opts',2],[],e,s,gg)
var bO0=_n('label')
_rz(z,bO0,'class',41,e,s,gg)
var oP0=_oz(z,42,e,s,gg)
_(bO0,oP0)
_(eN0,bO0)
var xQ0=_n('label')
_rz(z,xQ0,'class',43,e,s,gg)
_(eN0,xQ0)
_(o69,eN0)
var t99=_v()
_(o69,t99)
if(_oz(z,44,e,s,gg)){t99.wxVkey=1
var oR0=_n('view')
_rz(z,oR0,'class',45,e,s,gg)
var fS0=_n('view')
_rz(z,fS0,'class',46,e,s,gg)
_(oR0,fS0)
_(t99,oR0)
}
var cT0=_n('view')
_rz(z,cT0,'class',47,e,s,gg)
var hU0=_mz(z,'view',['bindtap',48,'class',1,'data-event-opts',2],[],e,s,gg)
var oV0=_oz(z,51,e,s,gg)
_(hU0,oV0)
_(cT0,hU0)
_(o69,cT0)
l79.wxXCkey=1
a89.wxXCkey=1
a89.wxXCkey=3
t99.wxXCkey=1
_(h39,o69)
o49.wxXCkey=1
o49.wxXCkey=3
_(r,h39)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_42";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_42();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/quote/stock-remind-setting/settingPage.wxml'] = [$gwx6_XC_42, './pages/quote/stock-remind-setting/settingPage.wxml'];else __wxAppCode__['pages/quote/stock-remind-setting/settingPage.wxml'] = $gwx6_XC_42( './pages/quote/stock-remind-setting/settingPage.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/quote/stock-remind-setting/settingPage.wxss'] = setCssToHead([".",[1],"md-setting-page.",[1],"data-v-d9420aac{margin-top:3.733vmin;padding:0 3.2vmin 3.2vmin}\n.",[1],"md-setting-page .",[1],"md-box.",[1],"data-v-d9420aac{background-color:#fff;border-radius:2.133vmin}\n.",[1],"md-setting-page .",[1],"stock-info-box.",[1],"data-v-d9420aac{align-items:center;display:flex;font-size:4.267vmin;font-weight:500;height:17.067vmin;justify-content:space-between;padding:0 3.2vmin}\n.",[1],"md-setting-page .",[1],"stock-info-box .",[1],"stock-name.",[1],"data-v-d9420aac{color:#262e40;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"md-setting-page .",[1],"stock-info-box .",[1],"line-right.",[1],"data-v-d9420aac{align-items:center;display:flex}\n.",[1],"md-setting-page .",[1],"stock-info-box .",[1],"stock-zdf.",[1],"data-v-d9420aac{margin-left:3.2vmin;text-align:right}\n.",[1],"md-setting-page .",[1],"stock-info-box .",[1],"right-text.",[1],"data-v-d9420aac{min-width:20%}\n.",[1],"md-setting-page .",[1],"stock-info-box .",[1],"right-text.",[1],"up.",[1],"data-v-d9420aac{color:#f95252}\n.",[1],"md-setting-page .",[1],"stock-info-box .",[1],"right-text.",[1],"down.",[1],"data-v-d9420aac{color:#43a047}\n.",[1],"md-setting-page .",[1],"remind-info-box.",[1],"data-v-d9420aac{margin-top:3.2vmin}\n.",[1],"md-setting-page .",[1],"list-entry.",[1],"data-v-d9420aac{align-items:center;color:#576b95;display:flex;font-size:3.733vmin;font-weight:500;justify-content:center;padding-top:2.133vmin;touch-action:none}\n.",[1],"md-setting-page .",[1],"list-entry .",[1],"arrow-right.",[1],"data-v-d9420aac{background-image:url(https://st.gtimg.com/design/03432ddbcc5b4991a7b33e1872a8587a.svg);background-size:cover;height:3.2vmin;margin-left:1.067vmin;width:3.2vmin}\n.",[1],"md-setting-page .",[1],"save-btn-wrap.",[1],"data-v-d9420aac{background-color:#fff;border-top:.133vmin solid #e9ebf0;bottom:0;left:0;padding-bottom:calc(3.2vmin + env(safe-area-inset-bottom));position:fixed;right:0}\n.",[1],"md-setting-page .",[1],"save-btn-wrap .",[1],"save-btn.",[1],"data-v-d9420aac{background-color:#e63535;border-radius:1.067vmin;color:#fff;font-size:4.267vmin;font-weight:600;height:11.733vmin;line-height:11.733vmin;margin:3.067vmin 3.2vmin 0;text-align:center}\n.",[1],"logo-wrap.",[1],"data-v-d9420aac{bottom:31.2vmin;left:50%;margin-left:-12.133vmin;position:fixed;z-index:99}\n.",[1],"logo-wrap .",[1],"zxg-logo.",[1],"data-v-d9420aac{background-image:url(https://st.gtimg.com/design/114b3ab0b5052774e13de00c771146a1.png);background-position:50%;background-repeat:no-repeat;background-size:24.267vmin 4.8vmin;height:4.8vmin;width:24.267vmin}\n",],undefined,{path:"./pages/quote/stock-remind-setting/settingPage.wxss"});
}$gwx6_XC_43=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_43 || [];
function gz$gwx6_XC_43_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_43_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_43_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_43_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'kline-comp _div'])
Z([3,'__e'])
Z(z[1])
Z(z[1])
Z(z[1])
Z(z[1])
Z(z[1])
Z(z[1])
Z([3,'kline-content vue-ref'])
Z([[4],[[5],[[5],[[5],[[5],[[5],[[5],[[5],[[4],[[5],[[5],[1,'touchstart']],[[4],[[5],[[4],[[5],[[5],[1,'dispatchEvent']],[[4],[[5],[1,'$event']]]]]]]]]],[[4],[[5],[[5],[1,'touchmove']],[[4],[[5],[[4],[[5],[[5],[1,'dispatchEvent']],[[4],[[5],[1,'$event']]]]]]]]]],[[4],[[5],[[5],[1,'touchend']],[[4],[[5],[[4],[[5],[[5],[1,'dispatchEvent']],[[4],[[5],[1,'$event']]]]]]]]]],[[4],[[5],[[5],[1,'mousedown']],[[4],[[5],[[4],[[5],[[5],[1,'dispatchEvent']],[[4],[[5],[1,'$event']]]]]]]]]],[[4],[[5],[[5],[1,'mousemove']],[[4],[[5],[[4],[[5],[[5],[1,'dispatchEvent']],[[4],[[5],[1,'$event']]]]]]]]]],[[4],[[5],[[5],[1,'mouseup']],[[4],[[5],[[4],[[5],[[5],[1,'dispatchEvent']],[[4],[[5],[1,'$event']]]]]]]]]],[[4],[[5],[[5],[1,'mousewheel']],[[4],[[5],[[4],[[5],[[5],[1,'dispatchEvent']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([[2,'+'],[[7],[3,'cid']],[1,'-content-ref']])
Z([[7],[3,'disableScroll']])
Z([[2,'*'],[[7],[3,'height']],[[7],[3,'ratio']]])
Z([[2,'+'],[[7],[3,'cid']],[1,'-content']])
Z([[2,'+'],[[2,'+'],[[2,'+'],[1,'width:'],[[2,'+'],[[7],[3,'width']],[1,'px']]],[1,';']],[[2,'+'],[[2,'+'],[1,'height:'],[[2,'+'],[[7],[3,'height']],[1,'px']]],[1,';']]])
Z([3,'2d'])
Z([[2,'*'],[[7],[3,'width']],[[7],[3,'ratio']]])
Z([[7],[3,'splitLayer']])
Z(z[1])
Z(z[1])
Z(z[1])
Z(z[1])
Z(z[1])
Z(z[1])
Z(z[1])
Z([3,'vue-ref'])
Z(z[9])
Z([[2,'+'],[[7],[3,'cid']],[1,'-cross-ref']])
Z([[7],[3,'dispatchEvent']])
Z(z[12])
Z([[2,'+'],[[7],[3,'cid']],[1,'-cross']])
Z([[2,'+'],[[2,'+'],[[2,'+'],[[2,'+'],[[2,'+'],[1,'width:'],[[2,'+'],[[7],[3,'width']],[1,'px']]],[1,';']],[[2,'+'],[[2,'+'],[1,'height:'],[[2,'+'],[[7],[3,'height']],[1,'px']]],[1,';']]],[[2,'+'],[[2,'+'],[1,'position:'],[1,'absolute']],[1,';']]],[[2,'+'],[[2,'+'],[1,'top:'],[1,0]],[1,';']]])
Z(z[15])
Z(z[16])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_43_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_43_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_43=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_43=true;
var x=['./pages/quote/stockfe-kline/src/kline.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_43_1()
var oX0=_n('view')
_rz(z,oX0,'class',0,e,s,gg)
var aZ0=_mz(z,'canvas',['bindmousedown',1,'bindmousemove',1,'bindmouseup',2,'bindmousewheel',3,'bindtouchend',4,'bindtouchmove',5,'bindtouchstart',6,'class',7,'data-event-opts',8,'data-ref',9,'disableScroll',10,'height',11,'id',12,'style',13,'type',14,'width',15],[],e,s,gg)
_(oX0,aZ0)
var lY0=_v()
_(oX0,lY0)
if(_oz(z,17,e,s,gg)){lY0.wxVkey=1
var t10=_mz(z,'canvas',['bindmousedown',18,'bindmousemove',1,'bindmouseup',2,'bindmousewheel',3,'bindtouchend',4,'bindtouchmove',5,'bindtouchstart',6,'class',7,'data-event-opts',8,'data-ref',9,'disableScroll',10,'height',11,'id',12,'style',13,'type',14,'width',15],[],e,s,gg)
_(lY0,t10)
}
var e20=_n('slot')
_(oX0,e20)
lY0.wxXCkey=1
_(r,oX0)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_43";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_43();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/quote/stockfe-kline/src/kline.wxml'] = [$gwx6_XC_43, './pages/quote/stockfe-kline/src/kline.wxml'];else __wxAppCode__['pages/quote/stockfe-kline/src/kline.wxml'] = $gwx6_XC_43( './pages/quote/stockfe-kline/src/kline.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/quote/stockfe-kline/src/kline.wxss'] = setCssToHead([],undefined,{path:"./pages/quote/stockfe-kline/src/kline.wxss"});
}$gwx6_XC_44=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_44 || [];
function gz$gwx6_XC_44_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_44_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_44_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_44_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showChart']])
Z([3,'mins-comp _div'])
Z([3,'position:relative;'])
Z([3,'__e'])
Z(z[3])
Z(z[3])
Z(z[3])
Z(z[3])
Z(z[3])
Z([3,'vue-ref'])
Z([[4],[[5],[[5],[[5],[[5],[[5],[[5],[[4],[[5],[[5],[1,'touchstart']],[[4],[[5],[[4],[[5],[[5],[1,'dispatchEvent']],[[4],[[5],[1,'$event']]]]]]]]]],[[4],[[5],[[5],[1,'touchmove']],[[4],[[5],[[4],[[5],[[5],[1,'dispatchEvent']],[[4],[[5],[1,'$event']]]]]]]]]],[[4],[[5],[[5],[1,'touchend']],[[4],[[5],[[4],[[5],[[5],[1,'dispatchEvent']],[[4],[[5],[1,'$event']]]]]]]]]],[[4],[[5],[[5],[1,'mousedown']],[[4],[[5],[[4],[[5],[[5],[1,'dispatchEvent']],[[4],[[5],[1,'$event']]]]]]]]]],[[4],[[5],[[5],[1,'mousemove']],[[4],[[5],[[4],[[5],[[5],[1,'dispatchEvent']],[[4],[[5],[1,'$event']]]]]]]]]],[[4],[[5],[[5],[1,'mouseup']],[[4],[[5],[[4],[[5],[[5],[1,'dispatchEvent']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([[7],[3,'refName']])
Z([[7],[3,'disableScroll']])
Z([[2,'*'],[[7],[3,'height']],[[7],[3,'ratio']]])
Z([[7],[3,'cid']])
Z([[2,'+'],[[2,'+'],[[2,'+'],[1,'width:'],[[2,'+'],[[7],[3,'width']],[1,'px']]],[1,';']],[[2,'+'],[[2,'+'],[1,'height:'],[[2,'+'],[[7],[3,'height']],[1,'px']]],[1,';']]])
Z([3,'2d'])
Z([[2,'*'],[[7],[3,'width']],[[7],[3,'ratio']]])
Z([3,'dot-container _div'])
Z([[7],[3,'shinePosStyle']])
Z([3,'shine-dot _div'])
Z([[7],[3,'shineDotStyle']])
Z([3,'dot-inner _span'])
Z(z[21])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_44_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_44_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_44=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_44=true;
var x=['./pages/quote/stockfe-kline/src/mins.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_44_1()
var o40=_v()
_(r,o40)
if(_oz(z,0,e,s,gg)){o40.wxVkey=1
var x50=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var o60=_mz(z,'canvas',['bindmousedown',3,'bindmousemove',1,'bindmouseup',2,'bindtouchend',3,'bindtouchmove',4,'bindtouchstart',5,'class',6,'data-event-opts',7,'data-ref',8,'disableScroll',9,'height',10,'id',11,'style',12,'type',13,'width',14],[],e,s,gg)
_(x50,o60)
var f70=_mz(z,'view',['class',18,'style',1],[],e,s,gg)
var c80=_mz(z,'view',['class',20,'style',1],[],e,s,gg)
var h90=_mz(z,'label',['class',22,'style',1],[],e,s,gg)
_(c80,h90)
_(f70,c80)
_(x50,f70)
_(o40,x50)
}
o40.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_44";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_44();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/quote/stockfe-kline/src/mins.wxml'] = [$gwx6_XC_44, './pages/quote/stockfe-kline/src/mins.wxml'];else __wxAppCode__['pages/quote/stockfe-kline/src/mins.wxml'] = $gwx6_XC_44( './pages/quote/stockfe-kline/src/mins.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/quote/stockfe-kline/src/mins.wxss'] = setCssToHead([".",[1],"dot-container{transform:translate(-50%,-50%)}\n.",[1],"shine-dot{border-radius:50%;display:inline-block;height:4PX;position:relative;width:4PX}\n.",[1],"dot-inner{-webkit-animation:vabDot 2.5s ease-in-out infinite;animation:vabDot 2.5s ease-in-out infinite;border-radius:50%;box-sizing:border-box;display:block;height:100%;left:0;position:absolute;top:0;width:100%}\n@keyframes vabDot{0%{opacity:.6;transform:scale(.8)}\nto{opacity:0;transform:scale(4)}\n}",],undefined,{path:"./pages/quote/stockfe-kline/src/mins.wxss"});
}$gwx6_XC_45=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_45 || [];
function gz$gwx6_XC_45_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_45_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_45_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_45_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'intro-page _div data-v-68d52318'])
Z([3,'__l'])
Z([3,'data-v-68d52318'])
Z([3,'2d53c6c6-1'])
Z([3,'image _img data-v-68d52318'])
Z([3,'widthFix'])
Z([[2,'+'],[[7],[3,'imageUrl']],[1,'/intro-header.png']])
Z([3,'__e'])
Z([3,'top-button _div data-v-68d52318'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'goOpenAccount']],[[4],[[5],[1,'top']]]]]]]]]]])
Z([3,'立即领取'])
Z([3,'content-wrapper _div data-v-68d52318'])
Z([3,'title-general _div data-v-68d52318'])
Z([3,'· 操盘线'])
Z([3,'text _div data-v-68d52318'])
Z([3,'bold _b data-v-68d52318'])
Z([3,'行业领先的波段识别系统，'])
Z([3,'基于人工智能算法，通过量价关系、技术形态、资金流向等多维度判断股票趋势，帮助您把握机会，规避风险。'])
Z([3,'image image-general _img data-v-68d52318'])
Z(z[5])
Z([[2,'+'],[[7],[3,'imageUrl']],[1,'/intro-general.png']])
Z(z[14])
Z(z[15])
Z([3,'波段信号：'])
Z([3,'红色信号代表关注机会；绿色信号代表规避风险；蓝色信号代表短期震荡。'])
Z(z[11])
Z([3,'title-center _div data-v-68d52318'])
Z([3,'title-icon _img data-v-68d52318'])
Z([[2,'+'],[[7],[3,'imageUrl']],[1,'/intro-title-left.png']])
Z([3,'title-text _span data-v-68d52318'])
Z([3,'经典案例'])
Z(z[27])
Z([[2,'+'],[[7],[3,'imageUrl']],[1,'/intro-title-right.png']])
Z(z[14])
Z([3,'XX长虹于2023/03/22触发关注信号，9个交易日累计涨幅高达'])
Z([3,'bold rise _b data-v-68d52318'])
Z([3,'61.02%'])
Z([3,'image image-rise _img data-v-68d52318'])
Z(z[5])
Z([[2,'+'],[[7],[3,'imageUrl']],[1,'/intro-rise.png']])
Z(z[14])
Z([3,'XX高科于2023/03/28触发观望信号，5个交易日累计跌幅'])
Z([3,'bold drop _b data-v-68d52318'])
Z([3,'14.42%'])
Z([3,'image image-drop _img data-v-68d52318'])
Z(z[5])
Z([[2,'+'],[[7],[3,'imageUrl']],[1,'/intro-drop.png']])
Z(z[11])
Z(z[26])
Z(z[27])
Z(z[28])
Z(z[29])
Z([3,'如何使用'])
Z(z[27])
Z(z[32])
Z(z[14])
Z([3,'股票k线下方的决策锦囊，点击操盘线即可打开使用'])
Z([3,'image image-usage _img data-v-68d52318'])
Z(z[5])
Z([[2,'+'],[[7],[3,'imageUrl']],[1,'/intro-usage.png']])
Z([3,'sub-text _div data-v-68d52318'])
Z([3,'支撑压力位：黄色为第一支撑压力位，蓝色为第二支撑压力位；上涨趋势中，曲线表示上升过程中的支撑位；下跌趋势中，曲线表示下跌过程中的压力位'])
Z([3,'disclaimer _div data-v-68d52318'])
Z([3,'免责声明：'])
Z([3,'_br data-v-68d52318'])
Z([3,'操盘线所提供的指标均基于历史数据，过往表现不代表未来趋势，接受本服务的投资者，请注意投资风险。投资者据此操作，风险请自担。'])
Z(z[64])
Z([3,'另备内容仅作为指标的使用演示，不构成投资建议。华林证券不对据此操作产生的盈亏承担任何责任，不承担由此产生的任何责任及损失等。'])
Z([3,'buttom-bar _div data-v-68d52318'])
Z(z[7])
Z([3,'bottom-button _div data-v-68d52318'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'goOpenAccount']],[[4],[[5],[1,'bottom']]]]]]]]]]])
Z([3,'立即开户领取'])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_45_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_45_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_45=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_45=true;
var x=['./pages/quote/tradeLineIntro.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_45_1()
var cAAB=_n('view')
_rz(z,cAAB,'class',0,e,s,gg)
var oBAB=_mz(z,'mp-privacy-dialog',['bind:__l',1,'class',1,'vueId',2],[],e,s,gg)
_(cAAB,oBAB)
var lCAB=_mz(z,'image',['class',4,'mode',1,'src',2],[],e,s,gg)
_(cAAB,lCAB)
var aDAB=_mz(z,'view',['bindtap',7,'class',1,'data-event-opts',2],[],e,s,gg)
var tEAB=_oz(z,10,e,s,gg)
_(aDAB,tEAB)
_(cAAB,aDAB)
var eFAB=_n('view')
_rz(z,eFAB,'class',11,e,s,gg)
var bGAB=_n('view')
_rz(z,bGAB,'class',12,e,s,gg)
var oHAB=_oz(z,13,e,s,gg)
_(bGAB,oHAB)
_(eFAB,bGAB)
var xIAB=_n('view')
_rz(z,xIAB,'class',14,e,s,gg)
var oJAB=_n('view')
_rz(z,oJAB,'class',15,e,s,gg)
var fKAB=_oz(z,16,e,s,gg)
_(oJAB,fKAB)
_(xIAB,oJAB)
var cLAB=_oz(z,17,e,s,gg)
_(xIAB,cLAB)
_(eFAB,xIAB)
var hMAB=_mz(z,'image',['class',18,'mode',1,'src',2],[],e,s,gg)
_(eFAB,hMAB)
var oNAB=_n('view')
_rz(z,oNAB,'class',21,e,s,gg)
var cOAB=_n('view')
_rz(z,cOAB,'class',22,e,s,gg)
var oPAB=_oz(z,23,e,s,gg)
_(cOAB,oPAB)
_(oNAB,cOAB)
var lQAB=_oz(z,24,e,s,gg)
_(oNAB,lQAB)
_(eFAB,oNAB)
_(cAAB,eFAB)
var aRAB=_n('view')
_rz(z,aRAB,'class',25,e,s,gg)
var tSAB=_n('view')
_rz(z,tSAB,'class',26,e,s,gg)
var eTAB=_mz(z,'image',['class',27,'src',1],[],e,s,gg)
_(tSAB,eTAB)
var bUAB=_n('label')
_rz(z,bUAB,'class',29,e,s,gg)
var oVAB=_oz(z,30,e,s,gg)
_(bUAB,oVAB)
_(tSAB,bUAB)
var xWAB=_mz(z,'image',['class',31,'src',1],[],e,s,gg)
_(tSAB,xWAB)
_(aRAB,tSAB)
var oXAB=_n('view')
_rz(z,oXAB,'class',33,e,s,gg)
var fYAB=_oz(z,34,e,s,gg)
_(oXAB,fYAB)
var cZAB=_n('view')
_rz(z,cZAB,'class',35,e,s,gg)
var h1AB=_oz(z,36,e,s,gg)
_(cZAB,h1AB)
_(oXAB,cZAB)
_(aRAB,oXAB)
var o2AB=_mz(z,'image',['class',37,'mode',1,'src',2],[],e,s,gg)
_(aRAB,o2AB)
var c3AB=_n('view')
_rz(z,c3AB,'class',40,e,s,gg)
var o4AB=_oz(z,41,e,s,gg)
_(c3AB,o4AB)
var l5AB=_n('view')
_rz(z,l5AB,'class',42,e,s,gg)
var a6AB=_oz(z,43,e,s,gg)
_(l5AB,a6AB)
_(c3AB,l5AB)
_(aRAB,c3AB)
var t7AB=_mz(z,'image',['class',44,'mode',1,'src',2],[],e,s,gg)
_(aRAB,t7AB)
_(cAAB,aRAB)
var e8AB=_n('view')
_rz(z,e8AB,'class',47,e,s,gg)
var b9AB=_n('view')
_rz(z,b9AB,'class',48,e,s,gg)
var o0AB=_mz(z,'image',['class',49,'src',1],[],e,s,gg)
_(b9AB,o0AB)
var xABB=_n('label')
_rz(z,xABB,'class',51,e,s,gg)
var oBBB=_oz(z,52,e,s,gg)
_(xABB,oBBB)
_(b9AB,xABB)
var fCBB=_mz(z,'image',['class',53,'src',1],[],e,s,gg)
_(b9AB,fCBB)
_(e8AB,b9AB)
var cDBB=_n('view')
_rz(z,cDBB,'class',55,e,s,gg)
var hEBB=_oz(z,56,e,s,gg)
_(cDBB,hEBB)
_(e8AB,cDBB)
var oFBB=_mz(z,'image',['class',57,'mode',1,'src',2],[],e,s,gg)
_(e8AB,oFBB)
var cGBB=_n('view')
_rz(z,cGBB,'class',60,e,s,gg)
var oHBB=_oz(z,61,e,s,gg)
_(cGBB,oHBB)
_(e8AB,cGBB)
_(cAAB,e8AB)
var lIBB=_n('view')
_rz(z,lIBB,'class',62,e,s,gg)
var aJBB=_oz(z,63,e,s,gg)
_(lIBB,aJBB)
var tKBB=_n('view')
_rz(z,tKBB,'class',64,e,s,gg)
_(lIBB,tKBB)
var eLBB=_oz(z,65,e,s,gg)
_(lIBB,eLBB)
var bMBB=_n('view')
_rz(z,bMBB,'class',66,e,s,gg)
_(lIBB,bMBB)
var oNBB=_oz(z,67,e,s,gg)
_(lIBB,oNBB)
_(cAAB,lIBB)
var xOBB=_n('view')
_rz(z,xOBB,'class',68,e,s,gg)
var oPBB=_mz(z,'view',['bindtap',69,'class',1,'data-event-opts',2],[],e,s,gg)
var fQBB=_oz(z,72,e,s,gg)
_(oPBB,fQBB)
_(xOBB,oPBB)
_(cAAB,xOBB)
_(r,cAAB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_45";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_45();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/quote/tradeLineIntro.wxml'] = [$gwx6_XC_45, './pages/quote/tradeLineIntro.wxml'];else __wxAppCode__['pages/quote/tradeLineIntro.wxml'] = $gwx6_XC_45( './pages/quote/tradeLineIntro.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/quote/tradeLineIntro.wxss'] = setCssToHead([".",[1],"intro-page.",[1],"data-v-68d52318{align-items:center;background-image:linear-gradient(180deg,#d63232 68%,#ff957c);display:flex;flex-direction:column;padding-bottom:calc(11.733vmin + env(safe-area-inset-bottom))}\n.",[1],"intro-page .",[1],"image.",[1],"data-v-68d52318{height:0;width:100%}\n.",[1],"intro-page .",[1],"top-button.",[1],"data-v-68d52318{align-items:center;background-image:radial-gradient(circle at 6.1% 14%,#fffaef 0,#fff2d4 43%,#f5dfac 83%,#ffcc81 114%);border-radius:5.867vmin;box-shadow:0 3.2vmin 4.267vmin 0 #0000000f,0 .8vmin 1.6vmin 0 #00000014;color:#461c04;display:flex;font-size:5.333vmin;font-weight:500;height:11.733vmin;justify-content:center;margin:6.4vmin 0 1.333vmin;width:77.467vmin}\n.",[1],"intro-page .",[1],"content-wrapper.",[1],"data-v-68d52318{background-color:#fff;border-radius:2.133vmin;margin:4vmin 4vmin 0;padding:4.267vmin 4vmin 5.333vmin}\n.",[1],"intro-page .",[1],"content-wrapper .",[1],"title-general.",[1],"data-v-68d52318{color:#262e40;font-size:4.8vmin;font-weight:500;line-height:7.2vmin;margin-bottom:2.667vmin}\n.",[1],"intro-page .",[1],"content-wrapper .",[1],"title-center.",[1],"data-v-68d52318{align-items:center;display:flex;justify-content:center;margin-bottom:2.667vmin}\n.",[1],"intro-page .",[1],"content-wrapper .",[1],"title-center .",[1],"title-icon.",[1],"data-v-68d52318{height:3.2vmin;width:4.533vmin}\n.",[1],"intro-page .",[1],"content-wrapper .",[1],"title-center .",[1],"title-text.",[1],"data-v-68d52318{color:#e32725;font-size:4.267vmin;font-weight:500;line-height:6vmin;margin:0 2.667vmin}\n.",[1],"intro-page .",[1],"content-wrapper .",[1],"text.",[1],"data-v-68d52318{color:#475166;font-size:3.733vmin;font-weight:400;line-height:6.133vmin;text-align:justify}\n.",[1],"intro-page .",[1],"content-wrapper .",[1],"text .",[1],"bold.",[1],"data-v-68d52318{display:inline;font-weight:500}\n.",[1],"intro-page .",[1],"content-wrapper .",[1],"text .",[1],"rise.",[1],"data-v-68d52318{color:var(--color-rise)}\n.",[1],"intro-page .",[1],"content-wrapper .",[1],"text .",[1],"drop.",[1],"data-v-68d52318{color:var(--color-drop)}\n.",[1],"intro-page .",[1],"content-wrapper .",[1],"sub-text.",[1],"data-v-68d52318{color:#98a0b3;font-size:3.2vmin;font-weight:400;line-height:4.4vmin;text-align:justify}\n.",[1],"intro-page .",[1],"content-wrapper .",[1],"image-general.",[1],"data-v-68d52318{margin:1.467vmin 0 2.667vmin}\n.",[1],"intro-page .",[1],"content-wrapper .",[1],"image-rise.",[1],"data-v-68d52318{margin:2.4vmin 0 5.067vmin}\n.",[1],"intro-page .",[1],"content-wrapper .",[1],"image-drop.",[1],"data-v-68d52318{margin-top:2.4vmin}\n.",[1],"intro-page .",[1],"content-wrapper .",[1],"image-usage.",[1],"data-v-68d52318{margin:0 -4vmin;width:calc(100% + 8vmin)}\n.",[1],"intro-page .",[1],"disclaimer.",[1],"data-v-68d52318{color:#fff;font-size:3.2vmin;font-weight:400;line-height:4.533vmin;margin:6.133vmin 4vmin;text-align:justify}\n.",[1],"intro-page .",[1],"buttom-bar.",[1],"data-v-68d52318{background-color:#c70a10;bottom:0;left:0;padding-bottom:env(safe-area-inset-bottom);position:fixed;right:0}\n.",[1],"intro-page .",[1],"buttom-bar .",[1],"bottom-button.",[1],"data-v-68d52318{align-items:center;background-color:#c70a10;color:#fff;display:flex;font-size:4.8vmin;font-weight:500;height:11.733vmin;justify-content:center;width:100%}\n",],undefined,{path:"./pages/quote/tradeLineIntro.wxss"});
}$gwx6_XC_46=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_46 || [];
function gz$gwx6_XC_46_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_46_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_46_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_46_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'top-bar-container _div data-v-986bec4a'])
Z([3,'safe-area-padding-top _div data-v-986bec4a'])
Z([[2,'+'],[[2,'+'],[1,'height:'],[[2,'+'],[[2,'?:'],[[7],[3,'isFixed']],[[7],[3,'safeTop']],[1,0]],[1,'px']]],[1,';']])
Z([3,'content-container _div data-v-986bec4a'])
Z([[2,'+'],[[2,'+'],[[2,'+'],[1,'padding-top:'],[[2,'+'],[[7],[3,'safeTop']],[1,'px']]],[1,';']],[[2,'+'],[[2,'+'],[1,'position:'],[[2,'?:'],[[7],[3,'isFixed']],[1,'fixed'],[1,'relative']]],[1,';']]])
Z([3,'title-content _div data-v-986bec4a'])
Z([[2,'&&'],[[7],[3,'showHome']],[[7],[3,'showTopIcon']]])
Z([3,'back-home-icon'])
Z([3,'返回首页'])
Z([3,'__e'])
Z([3,'back-icon _img data-v-986bec4a'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e0']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([[6],[[7],[3,'$root']],[3,'m0']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'showHome']]],[[7],[3,'showTopIcon']]])
Z([3,'back-icon'])
Z([3,'返回按钮'])
Z(z[9])
Z(z[10])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e1']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([[6],[[7],[3,'$root']],[3,'m1']])
Z([[7],[3,'stockName']])
Z([[4],[[5],[[5],[[5],[[5],[1,'_div']],[1,'data-v-986bec4a']],[1,'detail-main-title']],[[6],[[7],[3,'fontFinal']],[3,'fontClass']]]])
Z([3,'name _span data-v-986bec4a'])
Z([a,[[6],[[7],[3,'fontFinal']],[3,'stockName']]])
Z([3,'scode _span data-v-986bec4a'])
Z([a,[[2,'+'],[[2,'+'],[1,'('],[[7],[3,'scode']]],[1,')']]])
Z([[2,'!'],[[7],[3,'showPrice']]])
Z([3,'sub-title-fix _div data-v-986bec4a'])
Z([3,'status _span data-v-986bec4a'])
Z([a,[[7],[3,'status']]])
Z([3,'time _span data-v-986bec4a'])
Z([a,[[7],[3,'timeStr']]])
Z([3,'sub-title-scroll _div data-v-986bec4a'])
Z([[4],[[5],[[5],[[5],[[5],[1,'price']],[1,'_span']],[1,'data-v-986bec4a']],[[7],[3,'zdClass']]]])
Z([a,[[2,'?:'],[[7],[3,'abnormal']],[1,'--'],[[6],[[7],[3,'stockOverView']],[3,'dqj']]]])
Z([[4],[[5],[[5],[[5],[[5],[1,'zde']],[1,'_span']],[1,'data-v-986bec4a']],[[7],[3,'zdClass']]]])
Z([a,[[2,'?:'],[[7],[3,'abnormal']],[1,'--'],[[6],[[7],[3,'stockOverView']],[3,'zde']]]])
Z([[4],[[5],[[5],[[5],[[5],[1,'zdf']],[1,'_span']],[1,'data-v-986bec4a']],[[7],[3,'zdClass']]]])
Z([a,[[2,'?:'],[[7],[3,'abnormal']],[1,'--'],[[2,'+'],[[6],[[7],[3,'stockOverView']],[3,'zdf']],[1,'%']]]])
Z([[7],[3,'isFixed']])
Z([3,'hold-space _div data-v-986bec4a'])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_46_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_46_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_46=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_46=true;
var x=['./pages/quote/wzq-detail-topbar/topBar.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_46_1()
var hSBB=_n('view')
_rz(z,hSBB,'class',0,e,s,gg)
var cUBB=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
_(hSBB,cUBB)
var oVBB=_mz(z,'view',['class',3,'style',1],[],e,s,gg)
var lWBB=_n('view')
_rz(z,lWBB,'class',5,e,s,gg)
var aXBB=_v()
_(lWBB,aXBB)
if(_oz(z,6,e,s,gg)){aXBB.wxVkey=1
var o2BB=_mz(z,'image',['ariaLabel',7,'ariaRole',1,'catchtap',2,'class',3,'data-event-opts',4,'src',5],[],e,s,gg)
_(aXBB,o2BB)
}
var tYBB=_v()
_(lWBB,tYBB)
if(_oz(z,13,e,s,gg)){tYBB.wxVkey=1
var x3BB=_mz(z,'image',['ariaLabel',14,'ariaRole',1,'catchtap',2,'class',3,'data-event-opts',4,'src',5],[],e,s,gg)
_(tYBB,x3BB)
}
var eZBB=_v()
_(lWBB,eZBB)
if(_oz(z,20,e,s,gg)){eZBB.wxVkey=1
var o4BB=_n('view')
_rz(z,o4BB,'class',21,e,s,gg)
var f5BB=_n('label')
_rz(z,f5BB,'class',22,e,s,gg)
var c6BB=_oz(z,23,e,s,gg)
_(f5BB,c6BB)
_(o4BB,f5BB)
var h7BB=_n('label')
_rz(z,h7BB,'class',24,e,s,gg)
var o8BB=_oz(z,25,e,s,gg)
_(h7BB,o8BB)
_(o4BB,h7BB)
_(eZBB,o4BB)
}
var b1BB=_v()
_(lWBB,b1BB)
if(_oz(z,26,e,s,gg)){b1BB.wxVkey=1
var c9BB=_n('view')
_rz(z,c9BB,'class',27,e,s,gg)
var o0BB=_n('label')
_rz(z,o0BB,'class',28,e,s,gg)
var lACB=_oz(z,29,e,s,gg)
_(o0BB,lACB)
_(c9BB,o0BB)
var aBCB=_n('label')
_rz(z,aBCB,'class',30,e,s,gg)
var tCCB=_oz(z,31,e,s,gg)
_(aBCB,tCCB)
_(c9BB,aBCB)
_(b1BB,c9BB)
}
else{b1BB.wxVkey=2
var eDCB=_n('view')
_rz(z,eDCB,'class',32,e,s,gg)
var bECB=_n('label')
_rz(z,bECB,'class',33,e,s,gg)
var oFCB=_oz(z,34,e,s,gg)
_(bECB,oFCB)
_(eDCB,bECB)
var xGCB=_n('label')
_rz(z,xGCB,'class',35,e,s,gg)
var oHCB=_oz(z,36,e,s,gg)
_(xGCB,oHCB)
_(eDCB,xGCB)
var fICB=_n('label')
_rz(z,fICB,'class',37,e,s,gg)
var cJCB=_oz(z,38,e,s,gg)
_(fICB,cJCB)
_(eDCB,fICB)
_(b1BB,eDCB)
}
aXBB.wxXCkey=1
tYBB.wxXCkey=1
eZBB.wxXCkey=1
b1BB.wxXCkey=1
_(oVBB,lWBB)
_(hSBB,oVBB)
var oTBB=_v()
_(hSBB,oTBB)
if(_oz(z,39,e,s,gg)){oTBB.wxVkey=1
var hKCB=_n('view')
_rz(z,hKCB,'class',40,e,s,gg)
_(oTBB,hKCB)
}
oTBB.wxXCkey=1
_(r,hSBB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_46";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_46();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/quote/wzq-detail-topbar/topBar.wxml'] = [$gwx6_XC_46, './pages/quote/wzq-detail-topbar/topBar.wxml'];else __wxAppCode__['pages/quote/wzq-detail-topbar/topBar.wxml'] = $gwx6_XC_46( './pages/quote/wzq-detail-topbar/topBar.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/quote/wzq-detail-topbar/topBar.wxss'] = setCssToHead([".",[1],"color-equal.",[1],"data-v-986bec4a{color:var(--color-equal)!important}\n.",[1],"color-rise.",[1],"data-v-986bec4a{color:var(--color-rise)!important}\n.",[1],"color-drop.",[1],"data-v-986bec4a{color:var(--color-drop)!important}\n.",[1],"top-bar-container.",[1],"data-v-986bec4a{background:var(--fill-2);left:0;top:0;width:100%;z-index:100}\n.",[1],"top-bar-container .",[1],"safe-area-padding-top.",[1],"data-v-986bec4a{height:env(safe-area-inset-top);width:100%}\n.",[1],"top-bar-container .",[1],"content-container.",[1],"data-v-986bec4a{background:var(--fill-2);left:0;top:0;width:100%;z-index:2}\n.",[1],"top-bar-container .",[1],"hold-space.",[1],"data-v-986bec4a{height:11.733vmin}\n.",[1],"top-bar-container .",[1],"title-content.",[1],"data-v-986bec4a{background:var(--fill-2);height:11.733vmin;padding-bottom:.533vmin;position:relative;width:100%}\n.",[1],"top-bar-container .",[1],"title-content .",[1],"back-icon.",[1],"data-v-986bec4a{height:6.4vmin;left:2.667vmin;position:absolute;top:2.667vmin;width:6.4vmin}\n.",[1],"top-bar-container .",[1],"title-content .",[1],"detail-main-title.",[1],"data-v-986bec4a{align-items:center;color:var(--color-heavygray);display:flex;font-size:4.267vmin;font-weight:500;height:6vmin;justify-content:center;line-height:6vmin;margin:0 auto;overflow:hidden;text-align:center;text-overflow:ellipsis;white-space:nowrap;width:45.333vmin}\n.",[1],"top-bar-container .",[1],"title-content .",[1],"detail-main-title.",[1],"font32.",[1],"data-v-986bec4a{font-size:4.267vmin}\n.",[1],"top-bar-container .",[1],"title-content .",[1],"detail-main-title.",[1],"font30.",[1],"data-v-986bec4a{font-size:4vmin}\n.",[1],"top-bar-container .",[1],"title-content .",[1],"detail-main-title.",[1],"font28.",[1],"data-v-986bec4a{align-items:flex-end;font-size:3.733vmin}\n.",[1],"top-bar-container .",[1],"title-content .",[1],"detail-main-title.",[1],"font26.",[1],"data-v-986bec4a{align-items:flex-end;font-size:3.467vmin}\n.",[1],"top-bar-container .",[1],"title-content .",[1],"detail-main-title.",[1],"font24.",[1],"data-v-986bec4a{align-items:flex-end;font-size:3.2vmin}\n.",[1],"top-bar-container .",[1],"title-content .",[1],"detail-main-title .",[1],"name.",[1],"data-v-986bec4a{overflow:hidden}\n.",[1],"top-bar-container .",[1],"title-content .",[1],"sub-title-fix.",[1],"data-v-986bec4a{align-items:center;color:var(--color-lightgray-1);display:flex;font-size:3.2vmin;font-weight:400;height:4.8vmin;justify-content:center}\n.",[1],"top-bar-container .",[1],"title-content .",[1],"sub-title-fix .",[1],"status.",[1],"data-v-986bec4a{margin-right:1.6vmin}\n.",[1],"top-bar-container .",[1],"title-content .",[1],"sub-title-scroll.",[1],"data-v-986bec4a{align-items:center;display:flex;font-size:3.2vmin;font-weight:400;height:4.8vmin;justify-content:center}\n.",[1],"top-bar-container .",[1],"title-content .",[1],"sub-title-scroll .",[1],"price.",[1],"data-v-986bec4a,.",[1],"top-bar-container .",[1],"title-content .",[1],"sub-title-scroll .",[1],"zde.",[1],"data-v-986bec4a{margin-right:1.6vmin}\n",],undefined,{path:"./pages/quote/wzq-detail-topbar/topBar.wxss"});
}$gwx6_XC_47=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_47 || [];
function gz$gwx6_XC_47_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_47_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_47_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_47_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[4],[[5],[[5],[[5],[[5],[1,'trade-detail']],[1,'_div']],[1,'data-v-a5c615ac']],[[2,'?:'],[[7],[3,'landscape']],[1,'landscape-wrapper'],[1,'']]]])
Z([[2,'!'],[[7],[3,'landscape']]])
Z([3,'__l'])
Z([[7],[3,'chartHeight']])
Z([3,'data-v-a5c615ac'])
Z([[7],[3,'market']])
Z([[7],[3,'quote']])
Z([[7],[3,'scode']])
Z([3,'03a2ddc4-1'])
Z(z[2])
Z(z[4])
Z(z[5])
Z(z[6])
Z(z[7])
Z([3,'03a2ddc4-2'])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_47_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_47_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_47=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_47=true;
var x=['./pages/quote/wzq-detail-trade-detail/TradeDetail.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_47_1()
var cMCB=_n('view')
_rz(z,cMCB,'class',0,e,s,gg)
var oNCB=_v()
_(cMCB,oNCB)
if(_oz(z,1,e,s,gg)){oNCB.wxVkey=1
var lOCB=_mz(z,'portrait',['bind:__l',2,'chartHeight',1,'class',2,'market',3,'quote',4,'scode',5,'vueId',6],[],e,s,gg)
_(oNCB,lOCB)
}
else{oNCB.wxVkey=2
var aPCB=_mz(z,'landscape',['bind:__l',9,'class',1,'market',2,'quote',3,'scode',4,'vueId',5],[],e,s,gg)
_(oNCB,aPCB)
}
oNCB.wxXCkey=1
oNCB.wxXCkey=3
oNCB.wxXCkey=3
_(r,cMCB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_47";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_47();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/quote/wzq-detail-trade-detail/TradeDetail.wxml'] = [$gwx6_XC_47, './pages/quote/wzq-detail-trade-detail/TradeDetail.wxml'];else __wxAppCode__['pages/quote/wzq-detail-trade-detail/TradeDetail.wxml'] = $gwx6_XC_47( './pages/quote/wzq-detail-trade-detail/TradeDetail.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/quote/wzq-detail-trade-detail/TradeDetail.wxss'] = setCssToHead([".",[1],"trade-detail.",[1],"data-v-a5c615ac{height:100%;padding-left:.533vmin}\n.",[1],"trade-detail.",[1],"landscape-wrapper.",[1],"data-v-a5c615ac{height:100%;padding-left:3.2vmin;width:35.2vmin}\n",],undefined,{path:"./pages/quote/wzq-detail-trade-detail/TradeDetail.wxss"});
}$gwx6_XC_48=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_48 || [];
function gz$gwx6_XC_48_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_48_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_48_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_48_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[4],[[5],[[5],[[5],[[5],[[5],[1,'item-wrapper']],[1,'_div']],[1,'data-v-5081a5e9']],[[2,'?:'],[[7],[3,'bgColorRise']],[1,'bg-color-rise'],[1,'']]],[[2,'?:'],[[7],[3,'bgColorDrop']],[1,'bg-color-drop'],[1,'']]]])
Z([3,'title _div data-v-5081a5e9'])
Z([a,[[2,'+'],[[2,'?:'],[[2,'==='],[[7],[3,'type']],[1,'mr']],[1,'买'],[1,'卖']],[[7],[3,'i']]]])
Z([[4],[[5],[[5],[[5],[[5],[1,'price']],[1,'_div']],[1,'data-v-5081a5e9']],[[7],[3,'priceColor']]]])
Z([a,[[7],[3,'price']]])
Z([3,'amount _div data-v-5081a5e9'])
Z([a,[[2,'+'],[[2,'+'],[1,''],[[7],[3,'amount']]],[1,'']]])
Z([[4],[[5],[[5],[[5],[[5],[1,'bg-amount']],[1,'_div']],[1,'data-v-5081a5e9']],[[2,'?:'],[[2,'==='],[[7],[3,'type']],[1,'mr']],[1,'color-rise'],[1,'color-drop']]]])
Z([[2,'+'],[[2,'+'],[1,'width:'],[[7],[3,'percentWidth']]],[1,';']])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_48_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_48_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_48=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_48=true;
var x=['./pages/quote/wzq-detail-trade-detail/components/FlashPrice.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_48_1()
var eRCB=_n('view')
_rz(z,eRCB,'class',0,e,s,gg)
var bSCB=_n('view')
_rz(z,bSCB,'class',1,e,s,gg)
var oTCB=_oz(z,2,e,s,gg)
_(bSCB,oTCB)
_(eRCB,bSCB)
var xUCB=_n('view')
_rz(z,xUCB,'class',3,e,s,gg)
var oVCB=_oz(z,4,e,s,gg)
_(xUCB,oVCB)
_(eRCB,xUCB)
var fWCB=_n('view')
_rz(z,fWCB,'class',5,e,s,gg)
var cXCB=_oz(z,6,e,s,gg)
_(fWCB,cXCB)
var hYCB=_mz(z,'view',['class',7,'style',1],[],e,s,gg)
_(fWCB,hYCB)
_(eRCB,fWCB)
_(r,eRCB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_48";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_48();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/quote/wzq-detail-trade-detail/components/FlashPrice.wxml'] = [$gwx6_XC_48, './pages/quote/wzq-detail-trade-detail/components/FlashPrice.wxml'];else __wxAppCode__['pages/quote/wzq-detail-trade-detail/components/FlashPrice.wxml'] = $gwx6_XC_48( './pages/quote/wzq-detail-trade-detail/components/FlashPrice.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/quote/wzq-detail-trade-detail/components/FlashPrice.wxss'] = setCssToHead([".",[1],"item-wrapper.",[1],"data-v-5081a5e9{align-items:center;display:flex;justify-content:space-between;transition:background-color .3s linear;white-space:nowrap}\n.",[1],"item-wrapper.",[1],"bg-color-rise.",[1],"data-v-5081a5e9{background-color:var(--color-rise-bg1)}\n.",[1],"item-wrapper.",[1],"bg-color-drop.",[1],"data-v-5081a5e9{background-color:var(--color-drop-bg1)}\n.",[1],"item-wrapper .",[1],"title.",[1],"data-v-5081a5e9{color:var(--color-lightgray-1);font-size:2.667vmin;font-weight:400;line-height:3.2vmin;width:25%}\n.",[1],"item-wrapper .",[1],"price.",[1],"data-v-5081a5e9{font-size:2.667vmin;font-weight:500;line-height:3.2vmin;padding-right:1.067vmin;text-align:right;width:40%}\n.",[1],"item-wrapper .",[1],"price.",[1],"color-equal.",[1],"data-v-5081a5e9{color:var(--color-gray)}\n.",[1],"item-wrapper .",[1],"price.",[1],"color-rise.",[1],"data-v-5081a5e9{color:var(--color-rise)}\n.",[1],"item-wrapper .",[1],"price.",[1],"color-drop.",[1],"data-v-5081a5e9{color:var(--color-drop)}\n.",[1],"item-wrapper .",[1],"amount.",[1],"data-v-5081a5e9{color:var(--color-heavygray);font-size:2.667vmin;font-weight:500;line-height:3.2vmin;padding-right:1.067vmin;position:relative;text-align:right;width:35%}\n.",[1],"item-wrapper .",[1],"amount .",[1],"bg-amount.",[1],"data-v-5081a5e9{bottom:0;opacity:.3;position:absolute;right:0;top:0}\n.",[1],"item-wrapper .",[1],"amount .",[1],"bg-amount.",[1],"color-rise.",[1],"data-v-5081a5e9{background-color:var(--color-rise)}\n.",[1],"item-wrapper .",[1],"amount .",[1],"bg-amount.",[1],"color-drop.",[1],"data-v-5081a5e9{background-color:var(--color-drop)}\n",],undefined,{path:"./pages/quote/wzq-detail-trade-detail/components/FlashPrice.wxss"});
}$gwx6_XC_49=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_49 || [];
function gz$gwx6_XC_49_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_49_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_49_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_49_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'dataReady']])
Z([[4],[[5],[[5],[[5],[[5],[1,'_div']],[1,'data-v-492c9202']],[1,'wudang-wrapper']],[[2,'?:'],[[7],[3,'showSideTabs']],[1,''],[1,'no-tab-bar']]]])
Z([3,'bar-area _div data-v-492c9202'])
Z([3,'_div data-v-492c9202'])
Z([3,'买'])
Z([[4],[[5],[[5],[[5],[[5],[1,'bar-body']],[1,'_div']],[1,'data-v-492c9202']],[[2,'?:'],[[2,'!'],[[7],[3,'buyPercentWidth']]],[1,'bg-equal'],[1,'']]]])
Z([3,'bg-buy _div data-v-492c9202'])
Z([[2,'+'],[[2,'+'],[1,'width:'],[[7],[3,'buyPercentWidth']]],[1,';']])
Z(z[3])
Z([3,'卖'])
Z([3,'list-area _div data-v-492c9202'])
Z([3,'__i0__'])
Z([3,'i'])
Z([[4],[[5],[[5],[[5],[[5],[[5],[1,5]],[1,4]],[1,3]],[1,2]],[1,1]]])
Z([3,'__l'])
Z([3,'item data-v-492c9202'])
Z([[7],[3,'i']])
Z([[7],[3,'maxAmount']])
Z([[7],[3,'fiveQuote']])
Z([3,'mc'])
Z([[2,'+'],[1,'d073d4bc-1-'],[[7],[3,'__i0__']]])
Z([3,'separate-line _div data-v-492c9202'])
Z([3,'__i1__'])
Z(z[12])
Z([[4],[[5],[[5],[[5],[[5],[[5],[1,1]],[1,2]],[1,3]],[1,4]],[1,5]]])
Z(z[14])
Z(z[15])
Z(z[16])
Z(z[17])
Z(z[18])
Z([3,'mr'])
Z([[2,'+'],[1,'d073d4bc-2-'],[[7],[3,'__i1__']]])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_49_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_49_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_49=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_49=true;
var x=['./pages/quote/wzq-detail-trade-detail/components/Handicap.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_49_1()
var c1CB=_v()
_(r,c1CB)
if(_oz(z,0,e,s,gg)){c1CB.wxVkey=1
var o2CB=_n('view')
_rz(z,o2CB,'class',1,e,s,gg)
var l3CB=_n('view')
_rz(z,l3CB,'class',2,e,s,gg)
var a4CB=_n('view')
_rz(z,a4CB,'class',3,e,s,gg)
var t5CB=_oz(z,4,e,s,gg)
_(a4CB,t5CB)
_(l3CB,a4CB)
var e6CB=_n('view')
_rz(z,e6CB,'class',5,e,s,gg)
var b7CB=_mz(z,'view',['class',6,'style',1],[],e,s,gg)
_(e6CB,b7CB)
_(l3CB,e6CB)
var o8CB=_n('view')
_rz(z,o8CB,'class',8,e,s,gg)
var x9CB=_oz(z,9,e,s,gg)
_(o8CB,x9CB)
_(l3CB,o8CB)
_(o2CB,l3CB)
var o0CB=_n('view')
_rz(z,o0CB,'class',10,e,s,gg)
var fADB=_v()
_(o0CB,fADB)
var cBDB=function(oDDB,hCDB,cEDB,gg){
var lGDB=_mz(z,'flash-price',['bind:__l',14,'class',1,'i',2,'maxAmount',3,'quote',4,'type',5,'vueId',6],[],oDDB,hCDB,gg)
_(cEDB,lGDB)
return cEDB
}
fADB.wxXCkey=4
_2z(z,13,cBDB,e,s,gg,fADB,'i','__i0__','')
var aHDB=_n('view')
_rz(z,aHDB,'class',21,e,s,gg)
_(o0CB,aHDB)
var tIDB=_v()
_(o0CB,tIDB)
var eJDB=function(oLDB,bKDB,xMDB,gg){
var fODB=_mz(z,'flash-price',['bind:__l',25,'class',1,'i',2,'maxAmount',3,'quote',4,'type',5,'vueId',6],[],oLDB,bKDB,gg)
_(xMDB,fODB)
return xMDB
}
tIDB.wxXCkey=4
_2z(z,24,eJDB,e,s,gg,tIDB,'i','__i1__','')
_(o2CB,o0CB)
_(c1CB,o2CB)
}
c1CB.wxXCkey=1
c1CB.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_49";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_49();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/quote/wzq-detail-trade-detail/components/Handicap.wxml'] = [$gwx6_XC_49, './pages/quote/wzq-detail-trade-detail/components/Handicap.wxml'];else __wxAppCode__['pages/quote/wzq-detail-trade-detail/components/Handicap.wxml'] = $gwx6_XC_49( './pages/quote/wzq-detail-trade-detail/components/Handicap.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/quote/wzq-detail-trade-detail/components/Handicap.wxss'] = setCssToHead([".",[1],"wudang-wrapper.",[1],"data-v-492c9202{display:flex;flex-direction:column;flex-shrink:0;flex:1;height:100%;justify-content:flex-start}\n.",[1],"wudang-wrapper .",[1],"bar-area.",[1],"data-v-492c9202{align-items:center;background-color:var(--fill-1);color:var(--color-heavygray);display:flex;font-size:2.667vmin;font-weight:500;height:4vmin;justify-content:space-between;padding:0 1.6vmin}\n.",[1],"wudang-wrapper .",[1],"bar-area .",[1],"bar-body.",[1],"data-v-492c9202{align-items:center;background-color:var(--color-drop);border-radius:1.067vmin;display:flex;flex:1;height:1.333vmin;justify-content:flex-start;margin:0 1.6vmin;overflow:hidden}\n.",[1],"wudang-wrapper .",[1],"bar-area .",[1],"bar-body.",[1],"bg-equal.",[1],"data-v-492c9202{background-color:rgba(152,160,179,.2)}\n.",[1],"wudang-wrapper .",[1],"bar-area .",[1],"bar-body .",[1],"bg-buy.",[1],"data-v-492c9202{background-color:var(--color-rise);height:1.6vmin;transition:width .5s linear}\n.",[1],"wudang-wrapper .",[1],"list-area.",[1],"data-v-492c9202{display:flex;flex:1;flex-direction:column;justify-content:space-around;padding:1.333vmin 0}\n.",[1],"wudang-wrapper .",[1],"list-area .",[1],"separate-line.",[1],"data-v-492c9202{background-color:var(--border-light);height:.133vmin;width:100%}\n.",[1],"wudang-wrapper.",[1],"no-tab-bar .",[1],"list-area.",[1],"data-v-492c9202{padding-bottom:0}\n",],undefined,{path:"./pages/quote/wzq-detail-trade-detail/components/Handicap.wxss"});
}$gwx6_XC_50=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_50 || [];
function gz$gwx6_XC_50_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_50_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_50_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_50_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'mingxi-content-wrapper _div data-v-d91d7e34'])
Z([3,'item wrapper-title _div data-v-d91d7e34'])
Z([3,'time _div data-v-d91d7e34'])
Z([3,'时间'])
Z([3,'price _div data-v-d91d7e34'])
Z([3,'成交价'])
Z([3,'amount _div data-v-d91d7e34'])
Z([3,'成交量'])
Z([[7],[3,'isMP']])
Z([3,'__e'])
Z(z[9])
Z([3,'scroll-list-content data-v-d91d7e34'])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'scroll']],[[4],[[5],[[4],[[5],[[5],[1,'onScroll']],[[4],[[5],[1,'$event']]]]]]]]]],[[4],[[5],[[5],[1,'scrolltolower']],[[4],[[5],[[4],[[5],[[5],[1,'onPullUp']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'true'])
Z([[2,'+'],[[2,'+'],[1,'height:'],[[2,'+'],[[7],[3,'chartHeight']],[1,'px']]],[1,';']])
Z([3,'__i0__'])
Z([3,'item'])
Z([[7],[3,'mingxiList']])
Z([3,'id'])
Z([3,'item _div data-v-d91d7e34'])
Z(z[2])
Z([a,[[6],[[7],[3,'item']],[3,'formatTime']]])
Z([[4],[[5],[[5],[[5],[[5],[1,'price']],[1,'_div']],[1,'data-v-d91d7e34']],[[6],[[7],[3,'item']],[3,'priceClass']]]])
Z([a,[[6],[[7],[3,'item']],[3,'price']]])
Z([[4],[[5],[[5],[[5],[[5],[1,'amount']],[1,'_div']],[1,'data-v-d91d7e34']],[[6],[[7],[3,'item']],[3,'fontClass']]]])
Z([a,[[2,'+'],[[2,'+'],[1,''],[[6],[[7],[3,'item']],[3,'formatAmount']]],[1,'']]])
Z([[4],[[5],[[5],[[5],[1,'_span']],[1,'data-v-d91d7e34']],[[6],[[7],[3,'item']],[3,'colorClass']]]])
Z([a,[[6],[[7],[3,'item']],[3,'type']]])
Z([[2,'&&'],[[7],[3,'mingxiList']],[[2,'==='],[[6],[[7],[3,'mingxiList']],[3,'length']],[1,0]]])
Z([3,'no-data _div data-v-d91d7e34'])
Z([3,'暂无明细数据'])
Z([[2,'!'],[[7],[3,'hasMore']]])
Z([3,'no-data no-more-data _div data-v-d91d7e34'])
Z([3,'没有更多了'])
Z([3,'__l'])
Z(z[9])
Z([3,'scroll-list-content data-v-d91d7e34 vue-ref'])
Z([[4],[[5],[[4],[[5],[[5],[1,'^scroll']],[[4],[[5],[[4],[[5],[1,'onScroll']]]]]]]]])
Z([3,'listWrapper'])
Z([1,false])
Z([[7],[3,'onPullUp']])
Z(z[14])
Z([3,'d02299c0-1'])
Z([[4],[[5],[1,'default']]])
Z([3,'__i1__'])
Z(z[16])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[2])
Z([a,z[21][1]])
Z(z[22])
Z([a,z[23][1]])
Z(z[24])
Z([a,z[25][1]])
Z(z[26])
Z([a,z[27][1]])
Z(z[28])
Z(z[29])
Z(z[30])
Z(z[31])
Z(z[32])
Z(z[33])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_50_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_50_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_50=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_50=true;
var x=['./pages/quote/wzq-detail-trade-detail/components/TradeList.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_50_1()
var hQDB=_n('view')
_rz(z,hQDB,'class',0,e,s,gg)
var cSDB=_n('view')
_rz(z,cSDB,'class',1,e,s,gg)
var oTDB=_n('view')
_rz(z,oTDB,'class',2,e,s,gg)
var lUDB=_oz(z,3,e,s,gg)
_(oTDB,lUDB)
_(cSDB,oTDB)
var aVDB=_n('view')
_rz(z,aVDB,'class',4,e,s,gg)
var tWDB=_oz(z,5,e,s,gg)
_(aVDB,tWDB)
_(cSDB,aVDB)
var eXDB=_n('view')
_rz(z,eXDB,'class',6,e,s,gg)
var bYDB=_oz(z,7,e,s,gg)
_(eXDB,bYDB)
_(cSDB,eXDB)
_(hQDB,cSDB)
var oRDB=_v()
_(hQDB,oRDB)
if(_oz(z,8,e,s,gg)){oRDB.wxVkey=1
var oZDB=_mz(z,'scroll-view',['bindscroll',9,'bindscrolltolower',1,'class',2,'data-event-opts',3,'scrollY',4,'style',5],[],e,s,gg)
var o2DB=_v()
_(oZDB,o2DB)
var f3DB=function(h5DB,c4DB,o6DB,gg){
var o8DB=_n('view')
_rz(z,o8DB,'class',19,h5DB,c4DB,gg)
var l9DB=_n('view')
_rz(z,l9DB,'class',20,h5DB,c4DB,gg)
var a0DB=_oz(z,21,h5DB,c4DB,gg)
_(l9DB,a0DB)
_(o8DB,l9DB)
var tAEB=_n('view')
_rz(z,tAEB,'class',22,h5DB,c4DB,gg)
var eBEB=_oz(z,23,h5DB,c4DB,gg)
_(tAEB,eBEB)
_(o8DB,tAEB)
var bCEB=_n('view')
_rz(z,bCEB,'class',24,h5DB,c4DB,gg)
var oDEB=_oz(z,25,h5DB,c4DB,gg)
_(bCEB,oDEB)
var xEEB=_n('label')
_rz(z,xEEB,'class',26,h5DB,c4DB,gg)
var oFEB=_oz(z,27,h5DB,c4DB,gg)
_(xEEB,oFEB)
_(bCEB,xEEB)
_(o8DB,bCEB)
_(o6DB,o8DB)
return o6DB
}
o2DB.wxXCkey=2
_2z(z,17,f3DB,e,s,gg,o2DB,'item','__i0__','id')
var x1DB=_v()
_(oZDB,x1DB)
if(_oz(z,28,e,s,gg)){x1DB.wxVkey=1
var fGEB=_n('view')
_rz(z,fGEB,'class',29,e,s,gg)
var cHEB=_oz(z,30,e,s,gg)
_(fGEB,cHEB)
_(x1DB,fGEB)
}
else{x1DB.wxVkey=2
var hIEB=_v()
_(x1DB,hIEB)
if(_oz(z,31,e,s,gg)){hIEB.wxVkey=1
var oJEB=_n('view')
_rz(z,oJEB,'class',32,e,s,gg)
var cKEB=_oz(z,33,e,s,gg)
_(oJEB,cKEB)
_(hIEB,oJEB)
}
hIEB.wxXCkey=1
}
x1DB.wxXCkey=1
_(oRDB,oZDB)
}
else{oRDB.wxVkey=2
var oLEB=_mz(z,'st-reach-bottom',['bind:__l',34,'bind:scroll',1,'class',2,'data-event-opts',3,'data-ref',4,'immediateCheck',5,'onReachBottom',6,'style',7,'vueId',8,'vueSlots',9],[],e,s,gg)
var aNEB=_v()
_(oLEB,aNEB)
var tOEB=function(bQEB,ePEB,oREB,gg){
var oTEB=_n('view')
_rz(z,oTEB,'class',48,bQEB,ePEB,gg)
var fUEB=_n('view')
_rz(z,fUEB,'class',49,bQEB,ePEB,gg)
var cVEB=_oz(z,50,bQEB,ePEB,gg)
_(fUEB,cVEB)
_(oTEB,fUEB)
var hWEB=_n('view')
_rz(z,hWEB,'class',51,bQEB,ePEB,gg)
var oXEB=_oz(z,52,bQEB,ePEB,gg)
_(hWEB,oXEB)
_(oTEB,hWEB)
var cYEB=_n('view')
_rz(z,cYEB,'class',53,bQEB,ePEB,gg)
var oZEB=_oz(z,54,bQEB,ePEB,gg)
_(cYEB,oZEB)
var l1EB=_n('label')
_rz(z,l1EB,'class',55,bQEB,ePEB,gg)
var a2EB=_oz(z,56,bQEB,ePEB,gg)
_(l1EB,a2EB)
_(cYEB,l1EB)
_(oTEB,cYEB)
_(oREB,oTEB)
return oREB
}
aNEB.wxXCkey=2
_2z(z,46,tOEB,e,s,gg,aNEB,'item','__i1__','id')
var lMEB=_v()
_(oLEB,lMEB)
if(_oz(z,57,e,s,gg)){lMEB.wxVkey=1
var t3EB=_n('view')
_rz(z,t3EB,'class',58,e,s,gg)
var e4EB=_oz(z,59,e,s,gg)
_(t3EB,e4EB)
_(lMEB,t3EB)
}
else{lMEB.wxVkey=2
var b5EB=_v()
_(lMEB,b5EB)
if(_oz(z,60,e,s,gg)){b5EB.wxVkey=1
var o6EB=_n('view')
_rz(z,o6EB,'class',61,e,s,gg)
var x7EB=_oz(z,62,e,s,gg)
_(o6EB,x7EB)
_(b5EB,o6EB)
}
b5EB.wxXCkey=1
}
lMEB.wxXCkey=1
_(oRDB,oLEB)
}
oRDB.wxXCkey=1
_(r,hQDB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_50";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_50();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/quote/wzq-detail-trade-detail/components/TradeList.wxml'] = [$gwx6_XC_50, './pages/quote/wzq-detail-trade-detail/components/TradeList.wxml'];else __wxAppCode__['pages/quote/wzq-detail-trade-detail/components/TradeList.wxml'] = $gwx6_XC_50( './pages/quote/wzq-detail-trade-detail/components/TradeList.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/quote/wzq-detail-trade-detail/components/TradeList.wxss'] = setCssToHead([".",[1],"mingxi-content-wrapper .",[1],"scroll-list-content.",[1],"data-v-d91d7e34{height:100%;margin-top:1.067vmin;overflow-x:hidden;overflow-y:scroll}\n.",[1],"mingxi-content-wrapper .",[1],"scroll-list-content.",[1],"data-v-d91d7e34::-webkit-scrollbar{display:none}\n.",[1],"mingxi-content-wrapper .",[1],"item.",[1],"data-v-d91d7e34{color:var(--color-heavygray);display:flex;justify-content:space-between;margin-bottom:2.133vmin;white-space:nowrap}\n.",[1],"mingxi-content-wrapper .",[1],"item.",[1],"wrapper-title.",[1],"data-v-d91d7e34{color:var(--color-lightgray-1)}\n.",[1],"mingxi-content-wrapper .",[1],"item.",[1],"wrapper-title .",[1],"amount.",[1],"data-v-d91d7e34,.",[1],"mingxi-content-wrapper .",[1],"item.",[1],"wrapper-title .",[1],"price.",[1],"data-v-d91d7e34,.",[1],"mingxi-content-wrapper .",[1],"item.",[1],"wrapper-title .",[1],"time.",[1],"data-v-d91d7e34{color:var(--color-lightgray-1);font-size:2.667vmin}\n.",[1],"mingxi-content-wrapper .",[1],"item .",[1],"time.",[1],"data-v-d91d7e34{color:var(--color-lightgray-1);font-size:2.667vmin;line-height:2.667vmin;width:25%}\n.",[1],"mingxi-content-wrapper .",[1],"item .",[1],"price.",[1],"data-v-d91d7e34{font-size:2.667vmin;line-height:2.667vmin;padding-right:1.067vmin;text-align:right;width:40%}\n.",[1],"mingxi-content-wrapper .",[1],"item .",[1],"amount.",[1],"data-v-d91d7e34{font-size:2.667vmin;line-height:2.667vmin;text-align:right;width:35%}\n.",[1],"mingxi-content-wrapper .",[1],"item .",[1],"amount .",[1],"color-equal.",[1],"data-v-d91d7e34{color:var(--color-gray)}\n.",[1],"mingxi-content-wrapper .",[1],"item .",[1],"amount .",[1],"color-rise.",[1],"data-v-d91d7e34{color:var(--color-rise)}\n.",[1],"mingxi-content-wrapper .",[1],"item .",[1],"amount .",[1],"color-drop.",[1],"data-v-d91d7e34{color:var(--color-drop)}\n.",[1],"mingxi-content-wrapper .",[1],"item .",[1],"smallft.",[1],"data-v-d91d7e34{font-size:2.133vmin!important}\n.",[1],"mingxi-content-wrapper .",[1],"no-data.",[1],"data-v-d91d7e34{align-items:center;color:var(--color-lightgray-2);display:flex;font-size:3.2vmin;height:100%;justify-content:center;width:100%}\n.",[1],"mingxi-content-wrapper .",[1],"no-data.",[1],"no-more-data.",[1],"data-v-d91d7e34{font-size:2.667vmin;height:5.333vmin;line-height:5.333vmin}\n",],undefined,{path:"./pages/quote/wzq-detail-trade-detail/components/TradeList.wxss"});
}$gwx6_XC_51=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_51 || [];
function gz$gwx6_XC_51_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_51_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_51_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_51_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'wrapper _div data-v-0cf872f8'])
Z([[7],[3,'showFiveBar']])
Z([[4],[[5],[[5],[[5],[[5],[[5],[1,'wudang-wrapper']],[1,'_div']],[1,'data-v-0cf872f8']],[[2,'?:'],[[7],[3,'wudangFold']],[1,'fold'],[1,'']]],[[2,'?:'],[[2,'!'],[[7],[3,'isMP']]],[1,'h5-wudang-wrapper'],[1,'']]]])
Z([3,'bar-area _div data-v-0cf872f8'])
Z([3,'_div data-v-0cf872f8'])
Z([3,'买'])
Z([[4],[[5],[[5],[[5],[[5],[1,'bar-body']],[1,'_div']],[1,'data-v-0cf872f8']],[[2,'?:'],[[2,'!'],[[7],[3,'buyPercentWidth']]],[1,'bg-equal'],[1,'']]]])
Z([3,'bg-buy _div data-v-0cf872f8'])
Z([[2,'+'],[[2,'+'],[1,'width:'],[[7],[3,'buyPercentWidth']]],[1,';']])
Z(z[4])
Z([3,'卖'])
Z([3,'list-area _div data-v-0cf872f8'])
Z([3,'__i0__'])
Z([3,'i'])
Z([[2,'?:'],[[7],[3,'wudangFold']],[[4],[[5],[1,1]]],[[4],[[5],[[5],[[5],[[5],[[5],[1,5]],[1,4]],[1,3]],[1,2]],[1,1]]]])
Z([3,'__l'])
Z([3,'item data-v-0cf872f8'])
Z([[7],[3,'i']])
Z([[7],[3,'maxAmount']])
Z([[7],[3,'quote']])
Z([3,'mc'])
Z([[2,'+'],[1,'b4e37bd0-1-'],[[7],[3,'__i0__']]])
Z([3,'separate-line _div data-v-0cf872f8'])
Z([3,'__i1__'])
Z(z[13])
Z([[2,'?:'],[[7],[3,'wudangFold']],[[4],[[5],[1,1]]],[[4],[[5],[[5],[[5],[[5],[[5],[1,1]],[1,2]],[1,3]],[1,4]],[1,5]]]])
Z(z[15])
Z(z[16])
Z(z[17])
Z(z[18])
Z(z[19])
Z([3,'mr'])
Z([[2,'+'],[1,'b4e37bd0-2-'],[[7],[3,'__i1__']]])
Z([[7],[3,'simpleMode']])
Z([3,'switch _div data-v-0cf872f8'])
Z([3,'text _div data-v-0cf872f8'])
Z([3,'分时成交'])
Z([3,'__e'])
Z(z[34])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e0']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z(z[35])
Z([a,[[2,'?:'],[[7],[3,'wudangFold']],[1,'查看五档'],[1,'分时成交']]])
Z([[4],[[5],[[5],[[5],[[5],[1,'triangle']],[1,'_img']],[1,'data-v-0cf872f8']],[[2,'?:'],[[2,'!'],[[7],[3,'wudangFold']]],[1,'reverse'],[1,'']]]])
Z([3,'https://st.gtimg.com/design/351d96dd310cf05765f184b1df012c50.svg'])
Z([[4],[[5],[[5],[[5],[[5],[[5],[1,'mingxi-wrapper']],[1,'_div']],[1,'data-v-0cf872f8']],[[2,'?:'],[[7],[3,'wudangFold']],[1,'expand'],[1,'']]],[[2,'?:'],[[2,'!'],[[7],[3,'showFiveBar']]],[1,'no-fiveTab'],[1,'']]]])
Z([[7],[3,'isMP']])
Z(z[37])
Z([3,'scroll-list data-v-0cf872f8'])
Z([[4],[[5],[[4],[[5],[[5],[1,'scrolltolower']],[[4],[[5],[[4],[[5],[[5],[1,'onPullUp']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'true'])
Z([3,'__i2__'])
Z([3,'item'])
Z([[7],[3,'mingxiList']])
Z([3,'id'])
Z([3,'item _div data-v-0cf872f8'])
Z([3,'time _div data-v-0cf872f8'])
Z([a,[[6],[[7],[3,'item']],[3,'formatTime']]])
Z([3,'price _div data-v-0cf872f8'])
Z([a,[[6],[[7],[3,'item']],[3,'price']]])
Z([3,'amount _div data-v-0cf872f8'])
Z([a,[[2,'+'],[[2,'+'],[1,''],[[6],[[7],[3,'item']],[3,'formatAmount']]],[1,'']]])
Z([[4],[[5],[[5],[[5],[1,'_span']],[1,'data-v-0cf872f8']],[[6],[[7],[3,'item']],[3,'colorClass']]]])
Z([a,[[6],[[7],[3,'item']],[3,'type']]])
Z([[2,'&&'],[[7],[3,'mingxiList']],[[2,'==='],[[6],[[7],[3,'mingxiList']],[3,'length']],[1,0]]])
Z([3,'no-data _div data-v-0cf872f8'])
Z([3,'暂无明细数据'])
Z(z[15])
Z([3,'scroll-list data-v-0cf872f8 vue-ref'])
Z([3,'listWrapper'])
Z([1,false])
Z([[7],[3,'onPullUp']])
Z([3,'b4e37bd0-3'])
Z([[4],[[5],[1,'default']]])
Z([3,'__i3__'])
Z(z[51])
Z(z[52])
Z(z[53])
Z(z[54])
Z(z[55])
Z([a,z[56][1]])
Z(z[57])
Z([a,z[58][1]])
Z(z[59])
Z([a,z[60][1]])
Z(z[61])
Z([a,z[62][1]])
Z(z[63])
Z(z[64])
Z(z[65])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_51_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_51_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_51=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_51=true;
var x=['./pages/quote/wzq-detail-trade-detail/landscape.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_51_1()
var f9EB=_n('view')
_rz(z,f9EB,'class',0,e,s,gg)
var c0EB=_v()
_(f9EB,c0EB)
if(_oz(z,1,e,s,gg)){c0EB.wxVkey=1
var oBFB=_n('view')
_rz(z,oBFB,'class',2,e,s,gg)
var cCFB=_n('view')
_rz(z,cCFB,'class',3,e,s,gg)
var oDFB=_n('view')
_rz(z,oDFB,'class',4,e,s,gg)
var lEFB=_oz(z,5,e,s,gg)
_(oDFB,lEFB)
_(cCFB,oDFB)
var aFFB=_n('view')
_rz(z,aFFB,'class',6,e,s,gg)
var tGFB=_mz(z,'view',['class',7,'style',1],[],e,s,gg)
_(aFFB,tGFB)
_(cCFB,aFFB)
var eHFB=_n('view')
_rz(z,eHFB,'class',9,e,s,gg)
var bIFB=_oz(z,10,e,s,gg)
_(eHFB,bIFB)
_(cCFB,eHFB)
_(oBFB,cCFB)
var oJFB=_n('view')
_rz(z,oJFB,'class',11,e,s,gg)
var xKFB=_v()
_(oJFB,xKFB)
var oLFB=function(cNFB,fMFB,hOFB,gg){
var cQFB=_mz(z,'flash-price',['bind:__l',15,'class',1,'i',2,'maxAmount',3,'quote',4,'type',5,'vueId',6],[],cNFB,fMFB,gg)
_(hOFB,cQFB)
return hOFB
}
xKFB.wxXCkey=4
_2z(z,14,oLFB,e,s,gg,xKFB,'i','__i0__','')
var oRFB=_n('view')
_rz(z,oRFB,'class',22,e,s,gg)
_(oJFB,oRFB)
var lSFB=_v()
_(oJFB,lSFB)
var aTFB=function(eVFB,tUFB,bWFB,gg){
var xYFB=_mz(z,'flash-price',['bind:__l',26,'class',1,'i',2,'maxAmount',3,'quote',4,'type',5,'vueId',6],[],eVFB,tUFB,gg)
_(bWFB,xYFB)
return bWFB
}
lSFB.wxXCkey=4
_2z(z,25,aTFB,e,s,gg,lSFB,'i','__i1__','')
_(oBFB,oJFB)
_(c0EB,oBFB)
}
var hAFB=_v()
_(f9EB,hAFB)
if(_oz(z,33,e,s,gg)){hAFB.wxVkey=1
var oZFB=_n('view')
_rz(z,oZFB,'class',34,e,s,gg)
var f1FB=_n('view')
_rz(z,f1FB,'class',35,e,s,gg)
var c2FB=_oz(z,36,e,s,gg)
_(f1FB,c2FB)
_(oZFB,f1FB)
_(hAFB,oZFB)
}
else{hAFB.wxVkey=2
var h3FB=_mz(z,'view',['bindtap',37,'class',1,'data-event-opts',2],[],e,s,gg)
var o4FB=_n('view')
_rz(z,o4FB,'class',40,e,s,gg)
var c5FB=_oz(z,41,e,s,gg)
_(o4FB,c5FB)
_(h3FB,o4FB)
var o6FB=_mz(z,'image',['class',42,'src',1],[],e,s,gg)
_(h3FB,o6FB)
_(hAFB,h3FB)
}
var l7FB=_n('view')
_rz(z,l7FB,'class',44,e,s,gg)
var a8FB=_v()
_(l7FB,a8FB)
if(_oz(z,45,e,s,gg)){a8FB.wxVkey=1
var t9FB=_mz(z,'scroll-view',['bindscrolltolower',46,'class',1,'data-event-opts',2,'scrollY',3],[],e,s,gg)
var bAGB=_v()
_(t9FB,bAGB)
var oBGB=function(oDGB,xCGB,fEGB,gg){
var hGGB=_n('view')
_rz(z,hGGB,'class',54,oDGB,xCGB,gg)
var oHGB=_n('view')
_rz(z,oHGB,'class',55,oDGB,xCGB,gg)
var cIGB=_oz(z,56,oDGB,xCGB,gg)
_(oHGB,cIGB)
_(hGGB,oHGB)
var oJGB=_n('view')
_rz(z,oJGB,'class',57,oDGB,xCGB,gg)
var lKGB=_oz(z,58,oDGB,xCGB,gg)
_(oJGB,lKGB)
_(hGGB,oJGB)
var aLGB=_n('view')
_rz(z,aLGB,'class',59,oDGB,xCGB,gg)
var tMGB=_oz(z,60,oDGB,xCGB,gg)
_(aLGB,tMGB)
var eNGB=_n('label')
_rz(z,eNGB,'class',61,oDGB,xCGB,gg)
var bOGB=_oz(z,62,oDGB,xCGB,gg)
_(eNGB,bOGB)
_(aLGB,eNGB)
_(hGGB,aLGB)
_(fEGB,hGGB)
return fEGB
}
bAGB.wxXCkey=2
_2z(z,52,oBGB,e,s,gg,bAGB,'item','__i2__','id')
var e0FB=_v()
_(t9FB,e0FB)
if(_oz(z,63,e,s,gg)){e0FB.wxVkey=1
var oPGB=_n('view')
_rz(z,oPGB,'class',64,e,s,gg)
var xQGB=_oz(z,65,e,s,gg)
_(oPGB,xQGB)
_(e0FB,oPGB)
}
e0FB.wxXCkey=1
_(a8FB,t9FB)
}
else{a8FB.wxVkey=2
var oRGB=_mz(z,'st-reach-bottom',['bind:__l',66,'class',1,'data-ref',2,'immediateCheck',3,'onReachBottom',4,'vueId',5,'vueSlots',6],[],e,s,gg)
var cTGB=_v()
_(oRGB,cTGB)
var hUGB=function(cWGB,oVGB,oXGB,gg){
var aZGB=_n('view')
_rz(z,aZGB,'class',77,cWGB,oVGB,gg)
var t1GB=_n('view')
_rz(z,t1GB,'class',78,cWGB,oVGB,gg)
var e2GB=_oz(z,79,cWGB,oVGB,gg)
_(t1GB,e2GB)
_(aZGB,t1GB)
var b3GB=_n('view')
_rz(z,b3GB,'class',80,cWGB,oVGB,gg)
var o4GB=_oz(z,81,cWGB,oVGB,gg)
_(b3GB,o4GB)
_(aZGB,b3GB)
var x5GB=_n('view')
_rz(z,x5GB,'class',82,cWGB,oVGB,gg)
var o6GB=_oz(z,83,cWGB,oVGB,gg)
_(x5GB,o6GB)
var f7GB=_n('label')
_rz(z,f7GB,'class',84,cWGB,oVGB,gg)
var c8GB=_oz(z,85,cWGB,oVGB,gg)
_(f7GB,c8GB)
_(x5GB,f7GB)
_(aZGB,x5GB)
_(oXGB,aZGB)
return oXGB
}
cTGB.wxXCkey=2
_2z(z,75,hUGB,e,s,gg,cTGB,'item','__i3__','id')
var fSGB=_v()
_(oRGB,fSGB)
if(_oz(z,86,e,s,gg)){fSGB.wxVkey=1
var h9GB=_n('view')
_rz(z,h9GB,'class',87,e,s,gg)
var o0GB=_oz(z,88,e,s,gg)
_(h9GB,o0GB)
_(fSGB,h9GB)
}
fSGB.wxXCkey=1
_(a8FB,oRGB)
}
a8FB.wxXCkey=1
_(f9EB,l7FB)
c0EB.wxXCkey=1
c0EB.wxXCkey=3
hAFB.wxXCkey=1
_(r,f9EB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_51";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_51();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/quote/wzq-detail-trade-detail/landscape.wxml'] = [$gwx6_XC_51, './pages/quote/wzq-detail-trade-detail/landscape.wxml'];else __wxAppCode__['pages/quote/wzq-detail-trade-detail/landscape.wxml'] = $gwx6_XC_51( './pages/quote/wzq-detail-trade-detail/landscape.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/quote/wzq-detail-trade-detail/landscape.wxss'] = setCssToHead([".",[1],"wrapper.",[1],"data-v-0cf872f8{height:100%}\n.",[1],"wrapper .",[1],"wudang-wrapper.",[1],"data-v-0cf872f8{display:flex;flex-direction:column;flex-shrink:0;height:53.333vmin;justify-content:flex-start}\n.",[1],"wrapper .",[1],"wudang-wrapper.",[1],"h5-wudang-wrapper.",[1],"data-v-0cf872f8{animation-duration:.5s;animation-fill-mode:forwards;animation-name:expandAnimation-data-v-0cf872f8}\n@keyframes shrinkAnimation-data-v-0cf872f8{0%{height:400px}\n100%{height:120px}\n}@keyframes expandAnimation-data-v-0cf872f8{0%{height:120px}\n100%{height:400px}\n}.",[1],"wrapper .",[1],"wudang-wrapper.",[1],"fold.",[1],"data-v-0cf872f8{height:16vmin}\n.",[1],"wrapper .",[1],"wudang-wrapper.",[1],"fold.",[1],"h5-wudang-wrapper.",[1],"data-v-0cf872f8{animation-duration:.3s;animation-fill-mode:forwards;animation-name:shrinkAnimation-data-v-0cf872f8}\n.",[1],"wrapper .",[1],"wudang-wrapper .",[1],"bar-area.",[1],"data-v-0cf872f8{align-items:center;background-color:var(--fill-3);color:var(--color-heavygray);display:flex;font-size:2.667vmin;font-weight:500;height:4vmin;justify-content:space-between;padding:0 1.6vmin}\n.",[1],"wrapper .",[1],"wudang-wrapper .",[1],"bar-area .",[1],"bar-body.",[1],"data-v-0cf872f8{background-color:var(--color-drop);flex:1;height:1.333vmin;margin:0 1.6vmin;position:relative}\n.",[1],"wrapper .",[1],"wudang-wrapper .",[1],"bar-area .",[1],"bar-body.",[1],"bg-equal.",[1],"data-v-0cf872f8{background-color:var(--color-equal)}\n.",[1],"wrapper .",[1],"wudang-wrapper .",[1],"bar-area .",[1],"bar-body .",[1],"bg-buy.",[1],"data-v-0cf872f8{background-color:var(--color-rise);bottom:0;left:0;position:absolute;top:0;transition:width .5s linear}\n.",[1],"wrapper .",[1],"wudang-wrapper .",[1],"list-area.",[1],"data-v-0cf872f8{display:flex;flex:1;flex-direction:column;justify-content:space-around;padding:1.333vmin 0}\n.",[1],"wrapper .",[1],"wudang-wrapper .",[1],"list-area .",[1],"separate-line.",[1],"data-v-0cf872f8{background-color:var(--border-light);height:.133vmin;width:100%}\n.",[1],"wrapper .",[1],"switch.",[1],"data-v-0cf872f8{align-items:center;background-color:var(--fill-3);display:flex;height:5.333vmin;justify-content:center}\n.",[1],"wrapper .",[1],"switch .",[1],"text.",[1],"data-v-0cf872f8{color:var(--color-midgray-1);font-size:2.667vmin;font-weight:500}\n.",[1],"wrapper .",[1],"switch .",[1],"triangle.",[1],"data-v-0cf872f8{height:1.067vmin;margin-left:1.067vmin;width:1.6vmin}\n.",[1],"wrapper .",[1],"switch .",[1],"triangle.",[1],"reverse.",[1],"data-v-0cf872f8{transform:rotateX(180deg)}\n.",[1],"wrapper .",[1],"mingxi-wrapper.",[1],"data-v-0cf872f8{height:calc(100% - 58.667vmin);overflow-y:scroll}\n.",[1],"wrapper .",[1],"mingxi-wrapper.",[1],"expand.",[1],"data-v-0cf872f8{height:calc(100% - 21.333vmin)}\n.",[1],"wrapper .",[1],"mingxi-wrapper.",[1],"no-fiveTab.",[1],"data-v-0cf872f8{height:calc(100% - 5.333vmin)}\n.",[1],"wrapper .",[1],"mingxi-wrapper .",[1],"scroll-list.",[1],"data-v-0cf872f8{height:100%;margin-top:1.067vmin}\n.",[1],"wrapper .",[1],"mingxi-wrapper .",[1],"scroll-list .",[1],"item.",[1],"data-v-0cf872f8{display:flex;justify-content:space-between;margin-bottom:1.6vmin;white-space:nowrap}\n.",[1],"wrapper .",[1],"mingxi-wrapper .",[1],"scroll-list .",[1],"item .",[1],"time.",[1],"data-v-0cf872f8{color:var(--color-lightgray-1);font-size:2.667vmin;font-weight:400;line-height:2.667vmin;width:25%}\n.",[1],"wrapper .",[1],"mingxi-wrapper .",[1],"scroll-list .",[1],"item .",[1],"price.",[1],"data-v-0cf872f8{color:var(--color-heavygray);font-size:2.667vmin;font-weight:500;line-height:2.667vmin;padding-right:1.067vmin;text-align:right;width:40%}\n.",[1],"wrapper .",[1],"mingxi-wrapper .",[1],"scroll-list .",[1],"item .",[1],"amount.",[1],"data-v-0cf872f8{color:var(--color-heavygray);font-size:2.667vmin;font-weight:500;line-height:2.667vmin;text-align:right;width:35%}\n.",[1],"wrapper .",[1],"mingxi-wrapper .",[1],"scroll-list .",[1],"item .",[1],"amount .",[1],"color-equal.",[1],"data-v-0cf872f8{color:var(--color-gray)}\n.",[1],"wrapper .",[1],"mingxi-wrapper .",[1],"scroll-list .",[1],"item .",[1],"amount .",[1],"color-rise.",[1],"data-v-0cf872f8{color:var(--color-rise)}\n.",[1],"wrapper .",[1],"mingxi-wrapper .",[1],"scroll-list .",[1],"item .",[1],"amount .",[1],"color-drop.",[1],"data-v-0cf872f8{color:var(--color-drop)}\n.",[1],"wrapper .",[1],"mingxi-wrapper .",[1],"no-data.",[1],"data-v-0cf872f8{align-items:center;color:var(--color-lightgray-2);display:flex;height:100%;justify-content:center;width:100%}\n",],undefined,{path:"./pages/quote/wzq-detail-trade-detail/landscape.wxss"});
}$gwx6_XC_52=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_52 || [];
function gz$gwx6_XC_52_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_52_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_52_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_52_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'wrapper _div data-v-be763be6'])
Z([[4],[[5],[[5],[[5],[[5],[1,'_div']],[1,'data-v-be763be6']],[1,'wraper-inner']],[[2,'?:'],[[7],[3,'showSideTabs']],[1,''],[1,'no-tab-bar']]]])
Z([[2,'==='],[[7],[3,'sideTabKey']],[1,'handicap']])
Z([3,'__l'])
Z([3,'data-v-be763be6'])
Z([[7],[3,'market']])
Z([[7],[3,'quote']])
Z([[7],[3,'scode']])
Z([3,'3ddb18e4-1'])
Z([[2,'==='],[[7],[3,'sideTabKey']],[1,'tradeDetail']])
Z(z[3])
Z([[2,'-'],[[7],[3,'chartHeight']],[[2,'?:'],[[7],[3,'showSideTabs']],[1,45],[1,0]]])
Z(z[4])
Z(z[5])
Z(z[6])
Z(z[7])
Z([3,'3ddb18e4-2'])
Z([[7],[3,'showSideTabs']])
Z([3,'tab-bar mins-tab-bar _div data-v-be763be6'])
Z([3,'__i0__'])
Z([3,'tab'])
Z([[7],[3,'sideTabs']])
Z([3,'key'])
Z([3,'__e'])
Z([[4],[[5],[[5],[[5],[[5],[1,'tab-item']],[1,'_div']],[1,'data-v-be763be6']],[[2,'?:'],[[2,'==='],[[7],[3,'sideTabKey']],[[6],[[7],[3,'tab']],[3,'key']]],[1,'selected'],[1,'']]]])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e0']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([[8],'tab',[[7],[3,'tab']]])
Z([a,[[6],[[7],[3,'tab']],[3,'value']]])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_52_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_52_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_52=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_52=true;
var x=['./pages/quote/wzq-detail-trade-detail/portrait.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_52_1()
var oBHB=_n('view')
_rz(z,oBHB,'class',0,e,s,gg)
var aDHB=_n('view')
_rz(z,aDHB,'class',1,e,s,gg)
var tEHB=_v()
_(aDHB,tEHB)
if(_oz(z,2,e,s,gg)){tEHB.wxVkey=1
var bGHB=_mz(z,'handicap',['bind:__l',3,'class',1,'market',2,'quote',3,'scode',4,'vueId',5],[],e,s,gg)
_(tEHB,bGHB)
}
var eFHB=_v()
_(aDHB,eFHB)
if(_oz(z,9,e,s,gg)){eFHB.wxVkey=1
var oHHB=_mz(z,'trade-list',['bind:__l',10,'chartHeight',1,'class',2,'market',3,'quote',4,'scode',5,'vueId',6],[],e,s,gg)
_(eFHB,oHHB)
}
tEHB.wxXCkey=1
tEHB.wxXCkey=3
eFHB.wxXCkey=1
eFHB.wxXCkey=3
_(oBHB,aDHB)
var lCHB=_v()
_(oBHB,lCHB)
if(_oz(z,17,e,s,gg)){lCHB.wxVkey=1
var xIHB=_n('view')
_rz(z,xIHB,'class',18,e,s,gg)
var oJHB=_v()
_(xIHB,oJHB)
var fKHB=function(hMHB,cLHB,oNHB,gg){
var oPHB=_mz(z,'view',['catchtap',23,'class',1,'data-event-opts',2,'data-event-params',3],[],hMHB,cLHB,gg)
var lQHB=_oz(z,27,hMHB,cLHB,gg)
_(oPHB,lQHB)
_(oNHB,oPHB)
return oNHB
}
oJHB.wxXCkey=2
_2z(z,21,fKHB,e,s,gg,oJHB,'tab','__i0__','key')
_(lCHB,xIHB)
}
lCHB.wxXCkey=1
_(r,oBHB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_52";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_52();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/quote/wzq-detail-trade-detail/portrait.wxml'] = [$gwx6_XC_52, './pages/quote/wzq-detail-trade-detail/portrait.wxml'];else __wxAppCode__['pages/quote/wzq-detail-trade-detail/portrait.wxml'] = $gwx6_XC_52( './pages/quote/wzq-detail-trade-detail/portrait.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/quote/wzq-detail-trade-detail/portrait.wxss'] = setCssToHead([".",[1],"wrapper.",[1],"data-v-be763be6{display:flex;flex-direction:column;height:100%;justify-content:space-between;overflow:hidden;position:relative}\n.",[1],"wrapper .",[1],"wraper-inner.",[1],"data-v-be763be6{flex:1;height:100%;padding-bottom:4.8vmin}\n.",[1],"wrapper .",[1],"wraper-inner.",[1],"no-tab-bar.",[1],"data-v-be763be6{padding-bottom:0}\n.",[1],"wrapper .",[1],"tab-bar.",[1],"data-v-be763be6{bottom:0;box-sizing:border-box;display:flex;flex-grow:1;justify-content:space-around;left:0;margin-top:.533vmin;position:absolute;width:100%}\n.",[1],"wrapper .",[1],"tab-bar.",[1],"mins-tab-bar.",[1],"data-v-be763be6{border:.133vmin solid var(--border-heavy);border-radius:.533vmin;box-sizing:border-box;font-size:2.667vmin;height:4.8vmin}\n.",[1],"wrapper .",[1],"tab-bar.",[1],"mins-tab-bar .",[1],"tab-item.",[1],"data-v-be763be6{align-items:center;color:var(--color-gray);display:flex;flex:1;height:100%;justify-content:center;text-align:center}\n.",[1],"wrapper .",[1],"tab-bar.",[1],"mins-tab-bar .",[1],"tab-item.",[1],"data-v-be763be6:first-child{border-left-width:0}\n.",[1],"wrapper .",[1],"tab-bar.",[1],"mins-tab-bar .",[1],"tab-item.",[1],"selected.",[1],"data-v-be763be6{background-color:var(--fill-1);border:.133vmin solid var(--color-lightgray-2);border-radius:.533vmin;box-sizing:border-box;color:var(--color-heavygray)}\n.",[1],"wrapper .",[1],"tab-bar.",[1],"mins-tab-bar .",[1],"tab-item.",[1],"selected + wx-div.",[1],"data-v-be763be6{border-left-width:0}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/quote/wzq-detail-trade-detail/portrait.wxss:1:1161)",{path:"./pages/quote/wzq-detail-trade-detail/portrait.wxss"});
}$gwx6_XC_53=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_53 || [];
function gz$gwx6_XC_53_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_53_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_53_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_53_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_div data-v-21ca51c6'])
Z([[7],[3,'ahInfo']])
Z([3,'seperate _div data-v-21ca51c6'])
Z(z[1])
Z([3,'__e'])
Z([3,'wrapper _div data-v-21ca51c6'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'goDetail']],[[4],[[5],[[5],[1,'ah']],[1,'$0']]]],[[4],[[5],[1,'ahInfo.aph']]]]]]]]]]])
Z([3,'block _div data-v-21ca51c6'])
Z([3,'title _div data-v-21ca51c6'])
Z([a,[[2,'?:'],[[6],[[7],[3,'ahInfo']],[3,'showHSmarket']],[1,'A股'],[1,'H股']]])
Z([3,'text _div data-v-21ca51c6'])
Z([a,[[2,'+'],[[2,'+'],[[6],[[7],[3,'ahInfo']],[3,'zxj']],[1,' ']],[[2,'?:'],[[6],[[7],[3,'ahInfo']],[3,'showHSmarket']],[1,'CNY'],[1,'HKD']]]])
Z([[4],[[5],[[5],[[5],[[5],[1,'text']],[1,'_div']],[1,'data-v-21ca51c6']],[[6],[[7],[3,'colorClass']],[3,'zdf']]]])
Z([a,[[2,'+'],[[6],[[7],[3,'$root']],[3,'m0']],[1,'%']]])
Z([3,'block right _div data-v-21ca51c6'])
Z(z[8])
Z([a,[[6],[[7],[3,'$root']],[3,'m1']]])
Z([3,'title title-text _div data-v-21ca51c6'])
Z([3,'溢价(H/A)'])
Z([[4],[[5],[[5],[[5],[[5],[1,'text']],[1,'_div']],[1,'data-v-21ca51c6']],[[6],[[7],[3,'colorClass']],[3,'hayj']]]])
Z([a,[[2,'+'],[[6],[[7],[3,'$root']],[3,'m2']],[1,'%']]])
Z([[7],[3,'adrInfo']])
Z(z[2])
Z(z[21])
Z(z[4])
Z(z[5])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e0']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z(z[7])
Z(z[8])
Z([3,'ADR换算价'])
Z(z[10])
Z([a,[[2,'+'],[[6],[[7],[3,'adrInfo']],[1,1]],[1,' HKD']]])
Z(z[14])
Z(z[8])
Z([3,'相对港股'])
Z(z[10])
Z([a,[[2,'+'],[[6],[[7],[3,'$root']],[3,'m3']],[1,' HKD']]])
Z([[4],[[5],[[5],[[5],[[5],[1,'text']],[1,'_div']],[1,'data-v-21ca51c6']],[[6],[[7],[3,'colorClass']],[3,'adr']]]])
Z([a,[[2,'+'],[[6],[[7],[3,'$root']],[3,'m4']],[1,'%']]])
Z([[2,'&&'],[[7],[3,'isUS']],[[7],[3,'hkInfo']]])
Z(z[2])
Z(z[39])
Z(z[4])
Z(z[5])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'goDetail']],[[4],[[5],[[5],[1,'ush']],[1,'$0']]]],[[4],[[5],[1,'hkInfo.__$n0']]]]]]]]]]])
Z(z[7])
Z(z[8])
Z([3,'H股'])
Z(z[10])
Z([a,[[2,'+'],[[6],[[7],[3,'hkInfo']],[1,2]],[1,' HKD']]])
Z([[4],[[5],[[5],[[5],[[5],[1,'text']],[1,'_div']],[1,'data-v-21ca51c6']],[[6],[[7],[3,'colorClass']],[3,'hk']]]])
Z([a,[[2,'+'],[[6],[[7],[3,'$root']],[3,'m5']],[1,'%']]])
Z(z[14])
Z(z[8])
Z([3,'北京时间'])
Z(z[17])
Z([a,[[6],[[7],[3,'$root']],[3,'g0']]])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_53_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_53_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_53=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_53=true;
var x=['./pages/quote/wzq-light-quotation/AHADRBar.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_53_1()
var tSHB=_n('view')
_rz(z,tSHB,'class',0,e,s,gg)
var eTHB=_v()
_(tSHB,eTHB)
if(_oz(z,1,e,s,gg)){eTHB.wxVkey=1
var cZHB=_n('view')
_rz(z,cZHB,'class',2,e,s,gg)
_(eTHB,cZHB)
}
var bUHB=_v()
_(tSHB,bUHB)
if(_oz(z,3,e,s,gg)){bUHB.wxVkey=1
var h1HB=_mz(z,'view',['bindtap',4,'class',1,'data-event-opts',2],[],e,s,gg)
var o2HB=_n('view')
_rz(z,o2HB,'class',7,e,s,gg)
var c3HB=_n('view')
_rz(z,c3HB,'class',8,e,s,gg)
var o4HB=_oz(z,9,e,s,gg)
_(c3HB,o4HB)
_(o2HB,c3HB)
var l5HB=_n('view')
_rz(z,l5HB,'class',10,e,s,gg)
var a6HB=_oz(z,11,e,s,gg)
_(l5HB,a6HB)
_(o2HB,l5HB)
var t7HB=_n('view')
_rz(z,t7HB,'class',12,e,s,gg)
var e8HB=_oz(z,13,e,s,gg)
_(t7HB,e8HB)
_(o2HB,t7HB)
_(h1HB,o2HB)
var b9HB=_n('view')
_rz(z,b9HB,'class',14,e,s,gg)
var o0HB=_n('view')
_rz(z,o0HB,'class',15,e,s,gg)
var xAIB=_oz(z,16,e,s,gg)
_(o0HB,xAIB)
_(b9HB,o0HB)
var oBIB=_n('view')
_rz(z,oBIB,'class',17,e,s,gg)
var fCIB=_oz(z,18,e,s,gg)
_(oBIB,fCIB)
_(b9HB,oBIB)
var cDIB=_n('view')
_rz(z,cDIB,'class',19,e,s,gg)
var hEIB=_oz(z,20,e,s,gg)
_(cDIB,hEIB)
_(b9HB,cDIB)
_(h1HB,b9HB)
_(bUHB,h1HB)
}
var oVHB=_v()
_(tSHB,oVHB)
if(_oz(z,21,e,s,gg)){oVHB.wxVkey=1
var oFIB=_n('view')
_rz(z,oFIB,'class',22,e,s,gg)
_(oVHB,oFIB)
}
var xWHB=_v()
_(tSHB,xWHB)
if(_oz(z,23,e,s,gg)){xWHB.wxVkey=1
var cGIB=_mz(z,'view',['bindtap',24,'class',1,'data-event-opts',2],[],e,s,gg)
var oHIB=_n('view')
_rz(z,oHIB,'class',27,e,s,gg)
var lIIB=_n('view')
_rz(z,lIIB,'class',28,e,s,gg)
var aJIB=_oz(z,29,e,s,gg)
_(lIIB,aJIB)
_(oHIB,lIIB)
var tKIB=_n('view')
_rz(z,tKIB,'class',30,e,s,gg)
var eLIB=_oz(z,31,e,s,gg)
_(tKIB,eLIB)
_(oHIB,tKIB)
_(cGIB,oHIB)
var bMIB=_n('view')
_rz(z,bMIB,'class',32,e,s,gg)
var oNIB=_n('view')
_rz(z,oNIB,'class',33,e,s,gg)
var xOIB=_oz(z,34,e,s,gg)
_(oNIB,xOIB)
_(bMIB,oNIB)
var oPIB=_n('view')
_rz(z,oPIB,'class',35,e,s,gg)
var fQIB=_oz(z,36,e,s,gg)
_(oPIB,fQIB)
_(bMIB,oPIB)
var cRIB=_n('view')
_rz(z,cRIB,'class',37,e,s,gg)
var hSIB=_oz(z,38,e,s,gg)
_(cRIB,hSIB)
_(bMIB,cRIB)
_(cGIB,bMIB)
_(xWHB,cGIB)
}
var oXHB=_v()
_(tSHB,oXHB)
if(_oz(z,39,e,s,gg)){oXHB.wxVkey=1
var oTIB=_n('view')
_rz(z,oTIB,'class',40,e,s,gg)
_(oXHB,oTIB)
}
var fYHB=_v()
_(tSHB,fYHB)
if(_oz(z,41,e,s,gg)){fYHB.wxVkey=1
var cUIB=_mz(z,'view',['bindtap',42,'class',1,'data-event-opts',2],[],e,s,gg)
var oVIB=_n('view')
_rz(z,oVIB,'class',45,e,s,gg)
var lWIB=_n('view')
_rz(z,lWIB,'class',46,e,s,gg)
var aXIB=_oz(z,47,e,s,gg)
_(lWIB,aXIB)
_(oVIB,lWIB)
var tYIB=_n('view')
_rz(z,tYIB,'class',48,e,s,gg)
var eZIB=_oz(z,49,e,s,gg)
_(tYIB,eZIB)
_(oVIB,tYIB)
var b1IB=_n('view')
_rz(z,b1IB,'class',50,e,s,gg)
var o2IB=_oz(z,51,e,s,gg)
_(b1IB,o2IB)
_(oVIB,b1IB)
_(cUIB,oVIB)
var x3IB=_n('view')
_rz(z,x3IB,'class',52,e,s,gg)
var o4IB=_n('view')
_rz(z,o4IB,'class',53,e,s,gg)
var f5IB=_oz(z,54,e,s,gg)
_(o4IB,f5IB)
_(x3IB,o4IB)
var c6IB=_n('view')
_rz(z,c6IB,'class',55,e,s,gg)
var h7IB=_oz(z,56,e,s,gg)
_(c6IB,h7IB)
_(x3IB,c6IB)
_(cUIB,x3IB)
_(fYHB,cUIB)
}
eTHB.wxXCkey=1
bUHB.wxXCkey=1
oVHB.wxXCkey=1
xWHB.wxXCkey=1
oXHB.wxXCkey=1
fYHB.wxXCkey=1
_(r,tSHB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_53";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_53();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/quote/wzq-light-quotation/AHADRBar.wxml'] = [$gwx6_XC_53, './pages/quote/wzq-light-quotation/AHADRBar.wxml'];else __wxAppCode__['pages/quote/wzq-light-quotation/AHADRBar.wxml'] = $gwx6_XC_53( './pages/quote/wzq-light-quotation/AHADRBar.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/quote/wzq-light-quotation/AHADRBar.wxss'] = setCssToHead([".",[1],"color-equal.",[1],"data-v-21ca51c6{color:var(--color-equal)!important}\n.",[1],"color-rise.",[1],"data-v-21ca51c6{color:var(--color-rise)!important}\n.",[1],"color-drop.",[1],"data-v-21ca51c6{color:var(--color-drop)!important}\n.",[1],"wrapper.",[1],"data-v-21ca51c6{align-items:center;display:flex;font-size:3.2vmin;justify-content:space-between;line-height:4.533vmin;margin-top:2.133vmin}\n.",[1],"wrapper .",[1],"block.",[1],"data-v-21ca51c6{align-items:center;display:flex;width:50%}\n.",[1],"wrapper .",[1],"block.",[1],"right.",[1],"data-v-21ca51c6{justify-content:flex-end}\n.",[1],"wrapper .",[1],"block .",[1],"title.",[1],"data-v-21ca51c6{color:var(--color-gray);font-weight:400;margin-right:.533vmin;white-space:nowrap}\n.",[1],"wrapper .",[1],"block .",[1],"text.",[1],"data-v-21ca51c6{color:var(--color-heavygray);font-weight:500;margin-left:1.6vmin;white-space:nowrap}\n.",[1],"wrapper .",[1],"block .",[1],"title-text.",[1],"data-v-21ca51c6{margin-left:1.067vmin}\n.",[1],"seperate.",[1],"data-v-21ca51c6{background-image:linear-gradient(90deg,#dcdfe6,#dcdfe6 50%,transparent 0,transparent);background-repeat:repeat-x;background-size:1.333vmin .667vmin;height:1PX;margin-top:2.133vmin;width:100%}\n",],undefined,{path:"./pages/quote/wzq-light-quotation/AHADRBar.wxss"});
}$gwx6_XC_54=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_54 || [];
function gz$gwx6_XC_54_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_54_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_54_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_54_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_div data-v-08d6396d'])
Z([[7],[3,'bondInfo']])
Z([3,'seperate _div data-v-08d6396d'])
Z(z[1])
Z([3,'__e'])
Z([3,'wrapper _div data-v-08d6396d'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'goDetail']],[[4],[[5],[1,'$0']]]],[[4],[[5],[1,'bondInfo.symbol']]]]]]]]]]])
Z([3,'block _div data-v-08d6396d'])
Z([3,'title _div data-v-08d6396d'])
Z([a,[[6],[[7],[3,'bondInfo']],[3,'name']]])
Z([3,'text _div data-v-08d6396d'])
Z([a,[[6],[[7],[3,'bondInfo']],[3,'zxj']]])
Z([[4],[[5],[[5],[[5],[[5],[1,'text']],[1,'_div']],[1,'data-v-08d6396d']],[[6],[[7],[3,'colorClass']],[3,'zdf']]]])
Z([a,[[2,'+'],[[6],[[7],[3,'$root']],[3,'m0']],[1,'%']]])
Z([3,'block right _div data-v-08d6396d'])
Z(z[8])
Z([3,'转股溢价率'])
Z([[4],[[5],[[5],[[5],[[5],[1,'text']],[1,'_div']],[1,'data-v-08d6396d']],[[6],[[7],[3,'colorClass']],[3,'yjl']]]])
Z([a,[[2,'+'],[[7],[3,'yjl']],[1,'%']]])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_54_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_54_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_54=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_54=true;
var x=['./pages/quote/wzq-light-quotation/BondBar.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_54_1()
var c9IB=_n('view')
_rz(z,c9IB,'class',0,e,s,gg)
var o0IB=_v()
_(c9IB,o0IB)
if(_oz(z,1,e,s,gg)){o0IB.wxVkey=1
var aBJB=_n('view')
_rz(z,aBJB,'class',2,e,s,gg)
_(o0IB,aBJB)
}
var lAJB=_v()
_(c9IB,lAJB)
if(_oz(z,3,e,s,gg)){lAJB.wxVkey=1
var tCJB=_mz(z,'view',['bindtap',4,'class',1,'data-event-opts',2],[],e,s,gg)
var eDJB=_n('view')
_rz(z,eDJB,'class',7,e,s,gg)
var bEJB=_n('view')
_rz(z,bEJB,'class',8,e,s,gg)
var oFJB=_oz(z,9,e,s,gg)
_(bEJB,oFJB)
_(eDJB,bEJB)
var xGJB=_n('view')
_rz(z,xGJB,'class',10,e,s,gg)
var oHJB=_oz(z,11,e,s,gg)
_(xGJB,oHJB)
_(eDJB,xGJB)
var fIJB=_n('view')
_rz(z,fIJB,'class',12,e,s,gg)
var cJJB=_oz(z,13,e,s,gg)
_(fIJB,cJJB)
_(eDJB,fIJB)
_(tCJB,eDJB)
var hKJB=_n('view')
_rz(z,hKJB,'class',14,e,s,gg)
var oLJB=_n('view')
_rz(z,oLJB,'class',15,e,s,gg)
var cMJB=_oz(z,16,e,s,gg)
_(oLJB,cMJB)
_(hKJB,oLJB)
var oNJB=_n('view')
_rz(z,oNJB,'class',17,e,s,gg)
var lOJB=_oz(z,18,e,s,gg)
_(oNJB,lOJB)
_(hKJB,oNJB)
_(tCJB,hKJB)
_(lAJB,tCJB)
}
o0IB.wxXCkey=1
lAJB.wxXCkey=1
_(r,c9IB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_54";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_54();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/quote/wzq-light-quotation/BondBar.wxml'] = [$gwx6_XC_54, './pages/quote/wzq-light-quotation/BondBar.wxml'];else __wxAppCode__['pages/quote/wzq-light-quotation/BondBar.wxml'] = $gwx6_XC_54( './pages/quote/wzq-light-quotation/BondBar.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/quote/wzq-light-quotation/BondBar.wxss'] = setCssToHead([".",[1],"color-equal.",[1],"data-v-08d6396d{color:var(--color-equal)!important}\n.",[1],"color-rise.",[1],"data-v-08d6396d{color:var(--color-rise)!important}\n.",[1],"color-drop.",[1],"data-v-08d6396d{color:var(--color-drop)!important}\n.",[1],"wrapper.",[1],"data-v-08d6396d{align-items:center;display:flex;font-size:3.2vmin;justify-content:space-between;line-height:4.533vmin;margin-top:2.133vmin}\n.",[1],"wrapper .",[1],"block.",[1],"data-v-08d6396d{align-items:center;display:flex;width:50%}\n.",[1],"wrapper .",[1],"block.",[1],"right.",[1],"data-v-08d6396d{justify-content:flex-end}\n.",[1],"wrapper .",[1],"block .",[1],"title.",[1],"data-v-08d6396d{color:var(--color-gray);font-weight:400;margin-right:.533vmin}\n.",[1],"wrapper .",[1],"block .",[1],"text.",[1],"data-v-08d6396d{color:var(--color-heavygray);font-weight:500;margin-left:1.6vmin}\n.",[1],"seperate.",[1],"data-v-08d6396d{background-image:linear-gradient(90deg,#dcdfe6,#dcdfe6 50%,transparent 0,transparent);background-repeat:repeat-x;background-size:1.333vmin .667vmin;height:1PX;margin-top:2.133vmin;width:100%}\n",],undefined,{path:"./pages/quote/wzq-light-quotation/BondBar.wxss"});
}$gwx6_XC_55=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_55 || [];
function gz$gwx6_XC_55_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_55_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_55_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_55_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showBar']])
Z([3,'__e'])
Z([3,'delist-bar _div data-v-67471a55'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e0']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([[7],[3,'toNeeq']])
Z([3,'left-area _div data-v-67471a55'])
Z([3,'text _div data-v-67471a55'])
Z([3,'该公司已从当前市场退市，最新行情查看：'])
Z([3,'info _div data-v-67471a55'])
Z([a,[[2,'+'],[[2,'+'],[[2,'+'],[[6],[[7],[3,'data']],[3,'neeqname']],[1,' (']],[[6],[[7],[3,'data']],[3,'neeqScode']]],[1,')']]])
Z([3,'arrow _img data-v-67471a55'])
Z([3,'https://st.gtimg.com/design/f73e3187fa829a7f886400cca980b402.png'])
Z(z[5])
Z([[7],[3,'delisted']])
Z(z[6])
Z([3,'该公司已从当前市场退市，查看退市说明'])
Z([[7],[3,'delisting']])
Z(z[6])
Z([3,'该公司已进入退市整理期，请注意风险'])
Z([[7],[3,'st']])
Z(z[6])
Z([3,'该公司已被实施ST，查看ST风险说明'])
Z(z[1])
Z([3,'tip _img data-v-67471a55'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e1']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'https://st.gtimg.com/design/7e58c8307bb799b28471cc60a4cbced5.svg'])
Z([[7],[3,'showPopup']])
Z(z[1])
Z(z[1])
Z([[4],[[5],[[5],[[5],[[5],[1,'shadow-layer']],[1,'_div']],[1,'data-v-67471a55']],[[2,'?:'],[[7],[3,'popupIn']],[1,'fade-in'],[1,'fade-out']]]])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e2']],[[4],[[5],[1,'$event']]]]]]]]]],[[4],[[5],[[5],[1,'touchmove']],[[4],[[5],[[4],[[5],[[5],[1,'e3']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z(z[1])
Z([[4],[[5],[[5],[[5],[[5],[1,'content-layer']],[1,'_div']],[1,'data-v-67471a55']],[[2,'?:'],[[7],[3,'popupIn']],[1,'slide-in'],[1,'slide-out']]]])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e4']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'title-wrapper _div data-v-67471a55'])
Z(z[13])
Z([3,'title _div data-v-67471a55'])
Z([3,'股票退市说明'])
Z(z[16])
Z(z[36])
Z([3,'退市整理期说明'])
Z(z[19])
Z(z[36])
Z([3,'ST风险说明'])
Z(z[1])
Z([3,'close _img data-v-67471a55'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e5']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'https://st.gtimg.com/design/c88bacb6962581df77d488e45027061b.png'])
Z(z[13])
Z(z[6])
Z([3,'上市公司被交易所终止上市后，相应股份将转移至全国中小企业股份转让系统（老三板）或者直接退市，具体取决于上市公司，请投资者关注上市公司公告。'])
Z(z[16])
Z(z[6])
Z([3,'退市整理期是沪深交易所设置的一个特殊交易阶段。当上市公司的股票被证券交易所作出强制终止上市的决定后的5到15个交易日后，该股票会进入退市整理期进行交易。退市整理期的期限通常为30个交易日。'])
Z([3,'_br data-v-67471a55'])
Z(z[54])
Z([3,'退市整理期的主要目的是为投资者提供股票正式退市前必要的交易卖出机会，充分释放风险。在退市整理期届满后的5个交易日内，证券交易所会对该股票进行摘牌，公司股票正式终止上市，届时股票将不支持在沪深交易所继续交易。'])
Z(z[54])
Z(z[54])
Z([3,'请投资者关注相关风险，谨慎投资。'])
Z(z[19])
Z(z[6])
Z([3,'ST意为“特别处理”，当上市公司出现财务或其他方面的问题时，证券交易所向投资者发出风险警示并在股票名称前贴上ST标签，提示投资者关注公司风险。'])
Z(z[54])
Z(z[54])
Z([3,'当被交易所实施退市风险警示，在股票简称前会冠以*ST字样，如果上市公司在规定时间内未能改善业绩或解决问题，可能会面临退市，届时相关股票将不支持在沪深交易所继续交易。'])
Z(z[54])
Z(z[54])
Z([3,'请投资者关注公司动态和风险变化，谨慎投资。'])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_55_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_55_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_55=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_55=true;
var x=['./pages/quote/wzq-light-quotation/DelistBar.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_55_1()
var tQJB=_v()
_(r,tQJB)
if(_oz(z,0,e,s,gg)){tQJB.wxVkey=1
var eRJB=_mz(z,'view',['catchtap',1,'class',1,'data-event-opts',2],[],e,s,gg)
var bSJB=_v()
_(eRJB,bSJB)
if(_oz(z,4,e,s,gg)){bSJB.wxVkey=1
var xUJB=_n('view')
_rz(z,xUJB,'class',5,e,s,gg)
var oVJB=_n('view')
_rz(z,oVJB,'class',6,e,s,gg)
var fWJB=_oz(z,7,e,s,gg)
_(oVJB,fWJB)
_(xUJB,oVJB)
var cXJB=_n('view')
_rz(z,cXJB,'class',8,e,s,gg)
var hYJB=_oz(z,9,e,s,gg)
_(cXJB,hYJB)
_(xUJB,cXJB)
_(bSJB,xUJB)
var oZJB=_mz(z,'image',['class',10,'src',1],[],e,s,gg)
_(bSJB,oZJB)
}
else{bSJB.wxVkey=2
var c1JB=_n('view')
_rz(z,c1JB,'class',12,e,s,gg)
var o2JB=_v()
_(c1JB,o2JB)
if(_oz(z,13,e,s,gg)){o2JB.wxVkey=1
var l3JB=_n('view')
_rz(z,l3JB,'class',14,e,s,gg)
var a4JB=_oz(z,15,e,s,gg)
_(l3JB,a4JB)
_(o2JB,l3JB)
}
else{o2JB.wxVkey=2
var t5JB=_v()
_(o2JB,t5JB)
if(_oz(z,16,e,s,gg)){t5JB.wxVkey=1
var e6JB=_n('view')
_rz(z,e6JB,'class',17,e,s,gg)
var b7JB=_oz(z,18,e,s,gg)
_(e6JB,b7JB)
_(t5JB,e6JB)
}
else{t5JB.wxVkey=2
var o8JB=_v()
_(t5JB,o8JB)
if(_oz(z,19,e,s,gg)){o8JB.wxVkey=1
var x9JB=_n('view')
_rz(z,x9JB,'class',20,e,s,gg)
var o0JB=_oz(z,21,e,s,gg)
_(x9JB,o0JB)
_(o8JB,x9JB)
}
o8JB.wxXCkey=1
}
t5JB.wxXCkey=1
}
var fAKB=_mz(z,'image',['catchtap',22,'class',1,'data-event-opts',2,'src',3],[],e,s,gg)
_(c1JB,fAKB)
o2JB.wxXCkey=1
_(bSJB,c1JB)
}
var oTJB=_v()
_(eRJB,oTJB)
if(_oz(z,26,e,s,gg)){oTJB.wxVkey=1
var cBKB=_mz(z,'view',['catchtap',27,'catchtouchmove',1,'class',2,'data-event-opts',3],[],e,s,gg)
var hCKB=_mz(z,'view',['catchtap',31,'class',1,'data-event-opts',2],[],e,s,gg)
var cEKB=_n('view')
_rz(z,cEKB,'class',34,e,s,gg)
var oFKB=_v()
_(cEKB,oFKB)
if(_oz(z,35,e,s,gg)){oFKB.wxVkey=1
var lGKB=_n('view')
_rz(z,lGKB,'class',36,e,s,gg)
var aHKB=_oz(z,37,e,s,gg)
_(lGKB,aHKB)
_(oFKB,lGKB)
}
else{oFKB.wxVkey=2
var tIKB=_v()
_(oFKB,tIKB)
if(_oz(z,38,e,s,gg)){tIKB.wxVkey=1
var eJKB=_n('view')
_rz(z,eJKB,'class',39,e,s,gg)
var bKKB=_oz(z,40,e,s,gg)
_(eJKB,bKKB)
_(tIKB,eJKB)
}
else{tIKB.wxVkey=2
var oLKB=_v()
_(tIKB,oLKB)
if(_oz(z,41,e,s,gg)){oLKB.wxVkey=1
var xMKB=_n('view')
_rz(z,xMKB,'class',42,e,s,gg)
var oNKB=_oz(z,43,e,s,gg)
_(xMKB,oNKB)
_(oLKB,xMKB)
}
oLKB.wxXCkey=1
}
tIKB.wxXCkey=1
}
var fOKB=_mz(z,'image',['catchtap',44,'class',1,'data-event-opts',2,'src',3],[],e,s,gg)
_(cEKB,fOKB)
oFKB.wxXCkey=1
_(hCKB,cEKB)
var oDKB=_v()
_(hCKB,oDKB)
if(_oz(z,48,e,s,gg)){oDKB.wxVkey=1
var cPKB=_n('view')
_rz(z,cPKB,'class',49,e,s,gg)
var hQKB=_oz(z,50,e,s,gg)
_(cPKB,hQKB)
_(oDKB,cPKB)
}
else{oDKB.wxVkey=2
var oRKB=_v()
_(oDKB,oRKB)
if(_oz(z,51,e,s,gg)){oRKB.wxVkey=1
var cSKB=_n('view')
_rz(z,cSKB,'class',52,e,s,gg)
var oTKB=_oz(z,53,e,s,gg)
_(cSKB,oTKB)
var lUKB=_n('view')
_rz(z,lUKB,'class',54,e,s,gg)
_(cSKB,lUKB)
var aVKB=_n('view')
_rz(z,aVKB,'class',55,e,s,gg)
_(cSKB,aVKB)
var tWKB=_oz(z,56,e,s,gg)
_(cSKB,tWKB)
var eXKB=_n('view')
_rz(z,eXKB,'class',57,e,s,gg)
_(cSKB,eXKB)
var bYKB=_n('view')
_rz(z,bYKB,'class',58,e,s,gg)
_(cSKB,bYKB)
var oZKB=_oz(z,59,e,s,gg)
_(cSKB,oZKB)
_(oRKB,cSKB)
}
else{oRKB.wxVkey=2
var x1KB=_v()
_(oRKB,x1KB)
if(_oz(z,60,e,s,gg)){x1KB.wxVkey=1
var o2KB=_n('view')
_rz(z,o2KB,'class',61,e,s,gg)
var f3KB=_oz(z,62,e,s,gg)
_(o2KB,f3KB)
var c4KB=_n('view')
_rz(z,c4KB,'class',63,e,s,gg)
_(o2KB,c4KB)
var h5KB=_n('view')
_rz(z,h5KB,'class',64,e,s,gg)
_(o2KB,h5KB)
var o6KB=_oz(z,65,e,s,gg)
_(o2KB,o6KB)
var c7KB=_n('view')
_rz(z,c7KB,'class',66,e,s,gg)
_(o2KB,c7KB)
var o8KB=_n('view')
_rz(z,o8KB,'class',67,e,s,gg)
_(o2KB,o8KB)
var l9KB=_oz(z,68,e,s,gg)
_(o2KB,l9KB)
_(x1KB,o2KB)
}
x1KB.wxXCkey=1
}
oRKB.wxXCkey=1
}
oDKB.wxXCkey=1
_(cBKB,hCKB)
_(oTJB,cBKB)
}
bSJB.wxXCkey=1
oTJB.wxXCkey=1
_(tQJB,eRJB)
}
tQJB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_55";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_55();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/quote/wzq-light-quotation/DelistBar.wxml'] = [$gwx6_XC_55, './pages/quote/wzq-light-quotation/DelistBar.wxml'];else __wxAppCode__['pages/quote/wzq-light-quotation/DelistBar.wxml'] = $gwx6_XC_55( './pages/quote/wzq-light-quotation/DelistBar.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/quote/wzq-light-quotation/DelistBar.wxss'] = setCssToHead([".",[1],"delist-bar.",[1],"data-v-67471a55{align-items:center;background-color:#fff;display:flex;height:6.667vmin;justify-content:space-between}\n.",[1],"delist-bar .",[1],"left-area.",[1],"data-v-67471a55{align-items:center;display:flex;font-size:3.2vmin;white-space:nowrap}\n.",[1],"delist-bar .",[1],"left-area .",[1],"text.",[1],"data-v-67471a55{color:#7a8499;font-weight:400}\n.",[1],"delist-bar .",[1],"left-area .",[1],"info.",[1],"data-v-67471a55{color:#576b95;font-weight:500}\n.",[1],"delist-bar .",[1],"left-area .",[1],"tip.",[1],"data-v-67471a55{height:3.2vmin;margin-left:1.067vmin;width:3.2vmin}\n.",[1],"delist-bar .",[1],"arrow.",[1],"data-v-67471a55{height:2.667vmin;width:1.6vmin}\n.",[1],"delist-bar .",[1],"shadow-layer.",[1],"data-v-67471a55{bottom:0;left:0;position:fixed;right:0;top:0;z-index:9999}\n.",[1],"delist-bar .",[1],"shadow-layer.",[1],"fade-in.",[1],"data-v-67471a55{animation:fadeIn-data-v-67471a55 .3s ease forwards}\n.",[1],"delist-bar .",[1],"shadow-layer.",[1],"fade-out.",[1],"data-v-67471a55{animation:fadeOut-data-v-67471a55 .3s ease forwards}\n@keyframes fadeIn-data-v-67471a55{from{background:transparent}\nto{background:rgba(0,0,0,.4)}\n}@keyframes fadeOut-data-v-67471a55{from{background:rgba(0,0,0,.4)}\nto{background:transparent}\n}.",[1],"delist-bar .",[1],"shadow-layer .",[1],"content-layer.",[1],"data-v-67471a55{background-color:#fff;border-top-left-radius:2.133vmin;border-top-right-radius:2.133vmin;bottom:0;left:0;padding-bottom:calc(4.267vmin + env(safe-area-inset-bottom));position:fixed;right:0}\n.",[1],"delist-bar .",[1],"shadow-layer .",[1],"content-layer.",[1],"slide-in.",[1],"data-v-67471a55{animation:slideIn-data-v-67471a55 .3s ease forwards}\n.",[1],"delist-bar .",[1],"shadow-layer .",[1],"content-layer.",[1],"slide-out.",[1],"data-v-67471a55{animation:slideOut-data-v-67471a55 .3s ease forwards}\n@keyframes slideIn-data-v-67471a55{from{transform:translateY(100%)}\nto{transform:translateY(0)}\n}@keyframes slideOut-data-v-67471a55{from{transform:translateY(0)}\nto{transform:translateY(100%)}\n}.",[1],"delist-bar .",[1],"shadow-layer .",[1],"content-layer .",[1],"title-wrapper.",[1],"data-v-67471a55{align-items:center;display:flex;height:15.2vmin;justify-content:center}\n.",[1],"delist-bar .",[1],"shadow-layer .",[1],"content-layer .",[1],"title-wrapper .",[1],"title.",[1],"data-v-67471a55{color:#262e40;font-size:4.8vmin;font-weight:500;line-height:6.667vmin}\n.",[1],"delist-bar .",[1],"shadow-layer .",[1],"content-layer .",[1],"title-wrapper .",[1],"close.",[1],"data-v-67471a55{height:4.267vmin;position:absolute;right:4.267vmin;width:4.267vmin}\n.",[1],"delist-bar .",[1],"shadow-layer .",[1],"content-layer .",[1],"text.",[1],"data-v-67471a55{color:#475166;font-size:3.733vmin;font-weight:400;line-height:5.6vmin;padding:0 3.2vmin;text-align:justify}\n",],undefined,{path:"./pages/quote/wzq-light-quotation/DelistBar.wxss"});
}$gwx6_XC_56=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_56 || [];
function gz$gwx6_XC_56_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_56_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_56_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_56_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showEtf']])
Z([3,'etf-bar-outter _div data-v-13f57fb2'])
Z([3,'seperate _div data-v-13f57fb2'])
Z([3,'__e'])
Z([3,'etf-bar-cantainer _div data-v-13f57fb2'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'goDetail']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'text-content _div data-v-13f57fb2'])
Z(z[3])
Z([3,'title _div data-v-13f57fb2'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e0']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'相关ETF'])
Z([3,'tip _img data-v-13f57fb2'])
Z([3,'https://st.gtimg.com/design/7e58c8307bb799b28471cc60a4cbced5.svg'])
Z([3,'sub-des _div data-v-13f57fb2'])
Z([3,'des-left _div data-v-13f57fb2'])
Z([3,'text _span data-v-13f57fb2'])
Z([a,[[6],[[7],[3,'etfData']],[3,'name']]])
Z([3,'zd-percent _span data-v-13f57fb2'])
Z([[2,'+'],[[2,'+'],[1,'color:'],[[7],[3,'colorRatio']]],[1,';']])
Z([a,[[2,'+'],[[2,'+'],[1,''],[[7],[3,'dealPriceRatio']]],[1,'%']]])
Z([3,'des-right _div data-v-13f57fb2'])
Z([3,'成分股占比'])
Z([3,'percent _span data-v-13f57fb2'])
Z([[2,'+'],[[2,'+'],[1,'color:'],[[7],[3,'colorPosRatio']]],[1,';']])
Z([a,[[2,'+'],[[2,'+'],[1,''],[[6],[[7],[3,'etfData']],[3,'posRatio']]],[1,'%']]])
Z([3,'go-detail _img data-v-13f57fb2'])
Z([3,'https://st.gtimg.com/design/f73e3187fa829a7f886400cca980b402.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_56_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_56_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_56=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_56=true;
var x=['./pages/quote/wzq-light-quotation/ETFBar.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_56_1()
var tALB=_v()
_(r,tALB)
if(_oz(z,0,e,s,gg)){tALB.wxVkey=1
var eBLB=_n('view')
_rz(z,eBLB,'class',1,e,s,gg)
var bCLB=_n('view')
_rz(z,bCLB,'class',2,e,s,gg)
_(eBLB,bCLB)
var oDLB=_mz(z,'view',['bindtap',3,'class',1,'data-event-opts',2],[],e,s,gg)
var xELB=_n('view')
_rz(z,xELB,'class',6,e,s,gg)
var oFLB=_mz(z,'view',['catchtap',7,'class',1,'data-event-opts',2],[],e,s,gg)
var fGLB=_oz(z,10,e,s,gg)
_(oFLB,fGLB)
var cHLB=_mz(z,'image',['class',11,'src',1],[],e,s,gg)
_(oFLB,cHLB)
_(xELB,oFLB)
var hILB=_n('view')
_rz(z,hILB,'class',13,e,s,gg)
var oJLB=_n('view')
_rz(z,oJLB,'class',14,e,s,gg)
var cKLB=_n('label')
_rz(z,cKLB,'class',15,e,s,gg)
var oLLB=_oz(z,16,e,s,gg)
_(cKLB,oLLB)
_(oJLB,cKLB)
var lMLB=_mz(z,'label',['class',17,'style',1],[],e,s,gg)
var aNLB=_oz(z,19,e,s,gg)
_(lMLB,aNLB)
_(oJLB,lMLB)
_(hILB,oJLB)
var tOLB=_n('view')
_rz(z,tOLB,'class',20,e,s,gg)
var ePLB=_oz(z,21,e,s,gg)
_(tOLB,ePLB)
var bQLB=_mz(z,'label',['class',22,'style',1],[],e,s,gg)
var oRLB=_oz(z,24,e,s,gg)
_(bQLB,oRLB)
_(tOLB,bQLB)
_(hILB,tOLB)
_(xELB,hILB)
_(oDLB,xELB)
var xSLB=_mz(z,'image',['class',25,'src',1],[],e,s,gg)
_(oDLB,xSLB)
_(eBLB,oDLB)
_(tALB,eBLB)
}
tALB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_56";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_56();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/quote/wzq-light-quotation/ETFBar.wxml'] = [$gwx6_XC_56, './pages/quote/wzq-light-quotation/ETFBar.wxml'];else __wxAppCode__['pages/quote/wzq-light-quotation/ETFBar.wxml'] = $gwx6_XC_56( './pages/quote/wzq-light-quotation/ETFBar.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/quote/wzq-light-quotation/ETFBar.wxss'] = setCssToHead([".",[1],"etf-bar-outter .",[1],"seperate.",[1],"data-v-13f57fb2{background-image:linear-gradient(90deg,#dcdfe6,#dcdfe6 50%,transparent 0,transparent);background-repeat:repeat-x;background-size:1.333vmin .667vmin;height:.133vmin;margin-top:2.133vmin;width:100%}\n.",[1],"etf-bar-cantainer.",[1],"data-v-13f57fb2{align-items:center;color:var(--color-lightgray-1);display:flex;font-size:3.2vmin;justify-content:space-between;padding-top:2.133vmin}\n.",[1],"etf-bar-cantainer .",[1],"text-content.",[1],"data-v-13f57fb2{display:flex;flex:1;justify-content:space-between}\n.",[1],"etf-bar-cantainer .",[1],"text-content .",[1],"title.",[1],"data-v-13f57fb2{align-items:center;display:flex}\n.",[1],"etf-bar-cantainer .",[1],"text-content .",[1],"title .",[1],"tip.",[1],"data-v-13f57fb2{height:3.2vmin;margin-left:1.067vmin;width:3.2vmin}\n.",[1],"etf-bar-cantainer .",[1],"text-content .",[1],"sub-des.",[1],"data-v-13f57fb2{display:flex}\n.",[1],"etf-bar-cantainer .",[1],"text-content .",[1],"sub-des .",[1],"des-left .",[1],"zd-percent.",[1],"data-v-13f57fb2{margin-left:1.6vmin}\n.",[1],"etf-bar-cantainer .",[1],"text-content .",[1],"sub-des .",[1],"des-right.",[1],"data-v-13f57fb2{margin-left:3.2vmin}\n.",[1],"etf-bar-cantainer .",[1],"text-content .",[1],"sub-des .",[1],"des-right .",[1],"percent.",[1],"data-v-13f57fb2{margin-left:1.6vmin}\n.",[1],"etf-bar-cantainer .",[1],"go-detail.",[1],"data-v-13f57fb2{height:1.867vmin;margin-left:2vmin;width:.933vmin}\n",],undefined,{path:"./pages/quote/wzq-light-quotation/ETFBar.wxss"});
}$gwx6_XC_57=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_57 || [];
function gz$gwx6_XC_57_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_57_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_57_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_57_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[4],[[5],[[5],[[5],[[5],[[5],[1,'value-transition']],[1,'_div']],[1,'data-v-b5d64ab2']],[[7],[3,'color']]],[[4],[[5],[[5],[[2,'?:'],[[7],[3,'bgColorRise']],[1,'bg-color-rise'],[1,'']]],[[2,'?:'],[[7],[3,'bgColorDrop']],[1,'bg-color-drop'],[1,'']]]]]])
Z([[6],[[7],[3,'$slots']],[3,'default']])
Z([a,[[7],[3,'price']]])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_57_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_57_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_57=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_57=true;
var x=['./pages/quote/wzq-light-quotation/FlashPrice.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_57_1()
var fULB=_n('view')
_rz(z,fULB,'class',0,e,s,gg)
var cVLB=_v()
_(fULB,cVLB)
if(_oz(z,1,e,s,gg)){cVLB.wxVkey=1
var hWLB=_n('slot')
_(cVLB,hWLB)
}
else{cVLB.wxVkey=2
var oXLB=_oz(z,2,e,s,gg)
_(cVLB,oXLB)
}
cVLB.wxXCkey=1
_(r,fULB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_57";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_57();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/quote/wzq-light-quotation/FlashPrice.wxml'] = [$gwx6_XC_57, './pages/quote/wzq-light-quotation/FlashPrice.wxml'];else __wxAppCode__['pages/quote/wzq-light-quotation/FlashPrice.wxml'] = $gwx6_XC_57( './pages/quote/wzq-light-quotation/FlashPrice.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/quote/wzq-light-quotation/FlashPrice.wxss'] = setCssToHead([".",[1],"color-equal.",[1],"data-v-b5d64ab2{color:var(--color-equal)!important}\n.",[1],"color-rise.",[1],"data-v-b5d64ab2{color:var(--color-rise)!important}\n.",[1],"color-drop.",[1],"data-v-b5d64ab2{color:var(--color-drop)!important}\n.",[1],"value-transition.",[1],"data-v-b5d64ab2{transition:background-color .3s linear}\n.",[1],"value-transition.",[1],"bg-color-rise.",[1],"data-v-b5d64ab2{background-color:var(--color-rise-bg1)}\n.",[1],"value-transition.",[1],"bg-color-drop.",[1],"data-v-b5d64ab2{background-color:var(--color-drop-bg1)}\n",],undefined,{path:"./pages/quote/wzq-light-quotation/FlashPrice.wxss"});
}$gwx6_XC_58=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_58 || [];
function gz$gwx6_XC_58_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_58_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_58_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_58_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'indexInfo']])
Z([3,'_div data-v-5e25abdc'])
Z([3,'seperate _div data-v-5e25abdc'])
Z([3,'__e'])
Z([3,'wrapper _div data-v-5e25abdc'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'goDetail']],[[4],[[5],[1,'$0']]]],[[4],[[5],[1,'indexInfo.code']]]]]]]]]]])
Z([3,'block _div data-v-5e25abdc'])
Z([3,'title _div data-v-5e25abdc'])
Z([3,'跟踪指数'])
Z([3,'block right _div data-v-5e25abdc'])
Z(z[7])
Z([a,[[6],[[7],[3,'indexInfo']],[3,'name']]])
Z([[4],[[5],[[5],[[5],[[5],[1,'text']],[1,'_div']],[1,'data-v-5e25abdc']],[[6],[[7],[3,'colorClass']],[3,'zdf']]]])
Z([a,[[2,'+'],[[6],[[7],[3,'$root']],[3,'m0']],[1,'%']]])
Z([3,'title margin _div data-v-5e25abdc'])
Z([a,[[6],[[6],[[7],[3,'indexInfo']],[3,'history_ratio']],[3,'desc']]])
Z([[4],[[5],[[5],[[5],[[5],[1,'text']],[1,'_div']],[1,'data-v-5e25abdc']],[[6],[[7],[3,'colorClass']],[3,'historyZdf']]]])
Z([a,[[2,'+'],[[6],[[7],[3,'$root']],[3,'m1']],[1,'%']]])
Z([3,'arrow _img data-v-5e25abdc'])
Z([3,'https://st.gtimg.com/design/fd9a288e0a3511afe0ab85345f537373.svg'])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_58_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_58_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_58=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_58=true;
var x=['./pages/quote/wzq-light-quotation/IndexBar.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_58_1()
var oZLB=_v()
_(r,oZLB)
if(_oz(z,0,e,s,gg)){oZLB.wxVkey=1
var l1LB=_n('view')
_rz(z,l1LB,'class',1,e,s,gg)
var a2LB=_n('view')
_rz(z,a2LB,'class',2,e,s,gg)
_(l1LB,a2LB)
var t3LB=_mz(z,'view',['bindtap',3,'class',1,'data-event-opts',2],[],e,s,gg)
var e4LB=_n('view')
_rz(z,e4LB,'class',6,e,s,gg)
var b5LB=_n('view')
_rz(z,b5LB,'class',7,e,s,gg)
var o6LB=_oz(z,8,e,s,gg)
_(b5LB,o6LB)
_(e4LB,b5LB)
_(t3LB,e4LB)
var x7LB=_n('view')
_rz(z,x7LB,'class',9,e,s,gg)
var o8LB=_n('view')
_rz(z,o8LB,'class',10,e,s,gg)
var f9LB=_oz(z,11,e,s,gg)
_(o8LB,f9LB)
_(x7LB,o8LB)
var c0LB=_n('view')
_rz(z,c0LB,'class',12,e,s,gg)
var hAMB=_oz(z,13,e,s,gg)
_(c0LB,hAMB)
_(x7LB,c0LB)
var oBMB=_n('view')
_rz(z,oBMB,'class',14,e,s,gg)
var cCMB=_oz(z,15,e,s,gg)
_(oBMB,cCMB)
_(x7LB,oBMB)
var oDMB=_n('view')
_rz(z,oDMB,'class',16,e,s,gg)
var lEMB=_oz(z,17,e,s,gg)
_(oDMB,lEMB)
_(x7LB,oDMB)
var aFMB=_mz(z,'image',['class',18,'src',1],[],e,s,gg)
_(x7LB,aFMB)
_(t3LB,x7LB)
_(l1LB,t3LB)
_(oZLB,l1LB)
}
oZLB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_58";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_58();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/quote/wzq-light-quotation/IndexBar.wxml'] = [$gwx6_XC_58, './pages/quote/wzq-light-quotation/IndexBar.wxml'];else __wxAppCode__['pages/quote/wzq-light-quotation/IndexBar.wxml'] = $gwx6_XC_58( './pages/quote/wzq-light-quotation/IndexBar.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/quote/wzq-light-quotation/IndexBar.wxss'] = setCssToHead([".",[1],"color-equal.",[1],"data-v-5e25abdc{color:var(--color-equal)!important}\n.",[1],"color-rise.",[1],"data-v-5e25abdc{color:var(--color-rise)!important}\n.",[1],"color-drop.",[1],"data-v-5e25abdc{color:var(--color-drop)!important}\n.",[1],"wrapper.",[1],"data-v-5e25abdc{font-size:3.2vmin;justify-content:space-between;line-height:4.533vmin;margin-top:2.133vmin}\n.",[1],"wrapper .",[1],"block.",[1],"data-v-5e25abdc,.",[1],"wrapper.",[1],"data-v-5e25abdc{align-items:center;display:flex}\n.",[1],"wrapper .",[1],"block.",[1],"right.",[1],"data-v-5e25abdc{justify-content:flex-end}\n.",[1],"wrapper .",[1],"block .",[1],"title.",[1],"data-v-5e25abdc{color:var(--color-gray);font-weight:400}\n.",[1],"wrapper .",[1],"block .",[1],"title.",[1],"margin.",[1],"data-v-5e25abdc{margin-left:3.2vmin}\n.",[1],"wrapper .",[1],"block .",[1],"text.",[1],"data-v-5e25abdc{color:var(--color-heavygray);font-weight:500;margin-left:1.6vmin}\n.",[1],"wrapper .",[1],"block .",[1],"arrow.",[1],"data-v-5e25abdc{height:2.133vmin;margin-left:.8vmin;width:2.133vmin}\n.",[1],"seperate.",[1],"data-v-5e25abdc{background-image:linear-gradient(90deg,#dcdfe6,#dcdfe6 50%,transparent 0,transparent);background-repeat:repeat-x;background-size:1.333vmin .667vmin;height:1PX;margin-top:2.133vmin;width:100%}\n",],undefined,{path:"./pages/quote/wzq-light-quotation/IndexBar.wxss"});
}$gwx6_XC_59=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_59 || [];
function gz$gwx6_XC_59_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_59_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_59_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_59_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'dataReady']])
Z([3,'_div data-v-b4bc75c8'])
Z([[2,'!'],[[7],[3,'landscape']]])
Z([[4],[[5],[[5],[[5],[[5],[1,'_div']],[1,'data-v-b4bc75c8']],[1,'stock-overview']],[[2,'&&'],[[2,'==='],[[7],[3,'env']],[1,'wzq_light']],[1,'minPadding']]]])
Z([[4],[[5],[[5],[[5],[[5],[1,'price-info']],[1,'_div']],[1,'data-v-b4bc75c8']],[[2,'?:'],[[7],[3,'isMP']],[1,'center'],[1,'']]]])
Z([[4],[[5],[[5],[[5],[[5],[1,'price-wrapper']],[1,'_div']],[1,'data-v-b4bc75c8']],[[2,'?:'],[[2,'!'],[[7],[3,'isPinkSheet']]],[1,'baseline'],[1,'']]]])
Z([[7],[3,'abnormal']])
Z([3,'price color-equal _div data-v-b4bc75c8'])
Z([3,'--'])
Z([3,'__l'])
Z([3,'price data-v-b4bc75c8'])
Z([[6],[[7],[3,'stockOverView']],[3,'dqj']])
Z([3,'3f98b2c2-1'])
Z([[6],[[7],[3,'stockOverView']],[3,'zde']])
Z([[7],[3,'showT0Tag']])
Z([3,'t0-tag _div data-v-b4bc75c8'])
Z([3,'tag-img _img data-v-b4bc75c8'])
Z([3,'https://st.gtimg.com/design/508e3168b5c887e7f34141ec92d46bee.png'])
Z([[7],[3,'isPinkSheet']])
Z([3,'pink-sheet _div data-v-b4bc75c8'])
Z(z[1])
Z([3,'USD'])
Z([3,'bottom-area _div data-v-b4bc75c8'])
Z([3,'is-delay _div data-v-b4bc75c8'])
Z([3,'延时'])
Z([3,'otc-seperate _div data-v-b4bc75c8'])
Z([3,'__e'])
Z([3,'otc-wrapper _div data-v-b4bc75c8'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[1,'goUSIntro']]]]]]]]])
Z(z[1])
Z([3,'OTC'])
Z([3,'arrow _img data-v-b4bc75c8'])
Z([3,'https://st.gtimg.com/design/fd9a288e0a3511afe0ab85345f537373.svg'])
Z([[7],[3,'showUnit']])
Z([3,'unit _div data-v-b4bc75c8'])
Z([a,[[2,'+'],[[2,'+'],[1,''],[[2,'||'],[[6],[[7],[3,'stockOverView']],[3,'hblx']],[1,'']]],[1,'']]])
Z([[7],[3,'showDelay']])
Z([3,'delay _div data-v-b4bc75c8'])
Z(z[24])
Z([3,'right-wrapper _div data-v-b4bc75c8'])
Z([[2,'!'],[[7],[3,'isMP']]])
Z([3,'status _div data-v-b4bc75c8'])
Z([a,[[2,'+'],[[2,'+'],[[2,'+'],[[2,'+'],[1,''],[[7],[3,'compositeStatus']]],[1,' ']],[[7],[3,'timeStr']]],[1,'']]])
Z([[7],[3,'showAddBotton']])
Z([[2,'==='],[[7],[3,'added']],[1,true]])
Z(z[26])
Z([[4],[[5],[[5],[[5],[[5],[1,'btn-add']],[1,'_img']],[1,'data-v-b4bc75c8']],[[2,'?:'],[[2,'!'],[[7],[3,'isMP']]],[1,'absolute'],[1,'']]]])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[1,'toggleAdded']]]]]]]]])
Z([3,'https://st.gtimg.com/design/0667186f5359a78ce53efc1fa39a1f11.png'])
Z([[2,'==='],[[7],[3,'added']],[1,false]])
Z(z[26])
Z([[4],[[5],[[5],[[5],[[5],[[5],[1,'btn-add']],[1,'unadd']],[1,'_img']],[1,'data-v-b4bc75c8']],[[2,'?:'],[[2,'!'],[[7],[3,'isMP']]],[1,'absolute'],[1,'']]]])
Z(z[47])
Z([3,'https://st.gtimg.com/design/dca10e6bf1a3ebab90054961781ab090.png'])
Z([3,'zd-info _div data-v-b4bc75c8 vue-ref'])
Z([3,'zdInfo'])
Z(z[55])
Z([[4],[[5],[[5],[[5],[[5],[1,'zd']],[1,'_div']],[1,'data-v-b4bc75c8']],[[7],[3,'zdClass']]]])
Z([a,[[2,'+'],[[2,'+'],[1,''],[[2,'?:'],[[7],[3,'abnormal']],[1,'--'],[[6],[[7],[3,'stockOverView']],[3,'zde']]]],[1,'']]])
Z(z[57])
Z([a,[[2,'+'],[[2,'+'],[1,''],[[2,'?:'],[[7],[3,'abnormal']],[1,'--'],[[2,'+'],[[6],[[7],[3,'stockOverView']],[3,'zdf']],[1,'%']]]],[1,'']]])
Z([[7],[3,'plateInfo']])
Z([3,'zd-seperate _div data-v-b4bc75c8'])
Z(z[61])
Z(z[26])
Z([3,'plate _div data-v-b4bc75c8'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[1,'goPlate']]]]]]]]])
Z([3,'plate-name _div data-v-b4bc75c8'])
Z([a,[[2,'+'],[[2,'+'],[1,''],[[6],[[7],[3,'plateInfo']],[3,'name']]],[1,'']]])
Z([[4],[[5],[[5],[[5],[[5],[1,'plate-zdf']],[1,'_div']],[1,'data-v-b4bc75c8']],[[6],[[7],[3,'$root']],[3,'m0']]]])
Z([a,[[2,'+'],[[2,'+'],[[2,'+'],[1,''],[[2,'?:'],[[2,'>'],[[6],[[7],[3,'plateInfo']],[3,'zdf']],[1,0]],[1,'+'],[1,'']]],[[6],[[7],[3,'plateInfo']],[3,'zdf']]],[1,'%']]])
Z([3,'plate-arrow _img data-v-b4bc75c8'])
Z(z[32])
Z(z[26])
Z([[4],[[5],[[5],[[5],[[5],[1,'item-info']],[1,'_div']],[1,'data-v-b4bc75c8']],[[2,'?:'],[[7],[3,'isFold']],[1,'fold'],[1,'']]]])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[1,'toggleFold']]]]]]]]])
Z([3,'__i0__'])
Z([3,'item'])
Z([[7],[3,'infoItems']])
Z([3,'item _div data-v-b4bc75c8'])
Z([3,'key _div data-v-b4bc75c8'])
Z([a,[[2,'+'],[[2,'+'],[1,''],[[6],[[7],[3,'item']],[1,1]]],[1,'']]])
Z([[6],[[7],[3,'item']],[1,2]])
Z([3,'upper-text _div data-v-b4bc75c8'])
Z([a,[[2,'+'],[[2,'+'],[1,''],[[6],[[7],[3,'item']],[1,2]]],[1,'']]])
Z([[4],[[5],[[5],[[5],[[5],[1,'value']],[1,'_div']],[1,'data-v-b4bc75c8']],[[6],[[7],[3,'valueClass']],[[6],[[7],[3,'item']],[1,0]]]]])
Z([a,[[2,'+'],[[2,'+'],[1,''],[[2,'||'],[[6],[[7],[3,'stockOverView']],[[6],[[7],[3,'item']],[1,0]]],[1,'--']]],[1,'']]])
Z([[2,'!'],[[7],[3,'isFold']]])
Z([[7],[3,'infoItemsExtra']])
Z(z[26])
Z([3,'extra-wrapper _div data-v-b4bc75c8'])
Z(z[75])
Z([3,'item-seperate _div data-v-b4bc75c8'])
Z([3,'item-info _div data-v-b4bc75c8'])
Z([3,'__i1__'])
Z(z[77])
Z(z[88])
Z(z[79])
Z(z[80])
Z([a,z[81][1]])
Z([3,'value _div data-v-b4bc75c8'])
Z([a,z[86][1]])
Z([[2,'&&'],[[7],[3,'panData']],[[6],[[7],[3,'panData']],[3,'tag']]])
Z(z[9])
Z([3,'data-v-b4bc75c8'])
Z([[7],[3,'panData']])
Z([[7],[3,'showAHADRBar']])
Z([3,'3f98b2c2-2'])
Z(z[106])
Z(z[9])
Z(z[26])
Z([3,'data-v-b4bc75c8 vue-ref'])
Z([[4],[[5],[[4],[[5],[[5],[1,'^hasData']],[[4],[[5],[[4],[[5],[1,'e0']]]]]]]]])
Z([3,'ahadrBar'])
Z([[7],[3,'isTrading']])
Z([[7],[3,'market']])
Z([[7],[3,'scode']])
Z([3,'3f98b2c2-3'])
Z([[7],[3,'showBondBar']])
Z(z[9])
Z(z[26])
Z(z[26])
Z(z[111])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'^addBondPush']],[[4],[[5],[[4],[[5],[1,'addBondPush']]]]]]]],[[4],[[5],[[5],[1,'^hasData']],[[4],[[5],[[4],[[5],[1,'e1']]]]]]]]])
Z([3,'bondBar'])
Z(z[11])
Z([[7],[3,'stockType']])
Z([[7],[3,'symbol']])
Z([3,'3f98b2c2-4'])
Z([[7],[3,'showIndexBar']])
Z(z[9])
Z(z[26])
Z(z[26])
Z(z[111])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'^addIndexPush']],[[4],[[5],[[4],[[5],[1,'addIndexPush']]]]]]]],[[4],[[5],[[5],[1,'^hasData']],[[4],[[5],[[4],[[5],[1,'e2']]]]]]]]])
Z([3,'indexBar'])
Z(z[127])
Z([3,'3f98b2c2-5'])
Z([[7],[3,'showETFBar']])
Z(z[9])
Z(z[26])
Z(z[26])
Z(z[111])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'^addETFPush']],[[4],[[5],[[4],[[5],[1,'addETFPush']]]]]]]],[[4],[[5],[[5],[1,'^hasData']],[[4],[[5],[[4],[[5],[1,'e3']]]]]]]]])
Z([3,'etfBar'])
Z([[7],[3,'formattedSymbol']])
Z(z[115])
Z(z[116])
Z(z[127])
Z([3,'3f98b2c2-6'])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isFold']]],[[7],[3,'needSeperate']]])
Z(z[92])
Z([[2,'>'],[[6],[[7],[3,'infoItems']],[3,'length']],[1,3]])
Z(z[26])
Z([[4],[[5],[[5],[[5],[[5],[1,'folder']],[1,'_div']],[1,'data-v-b4bc75c8']],[[2,'?:'],[[7],[3,'isFold']],[1,'no-margin'],[1,'']]]])
Z(z[75])
Z([[4],[[5],[[5],[[5],[[5],[1,'arrow']],[1,'_img']],[1,'data-v-b4bc75c8']],[[2,'?:'],[[2,'!'],[[7],[3,'isFold']]],[1,'reverse'],[1,'']]]])
Z([3,'https://st.gtimg.com/design/6d2ca5e159766c2ea6289449ac57c8a1.svg'])
Z([[7],[3,'showDelistBar']])
Z(z[9])
Z(z[104])
Z(z[115])
Z([[7],[3,'stockOverView']])
Z(z[127])
Z([3,'3f98b2c2-7'])
Z([3,'stock-overview-landscape _div data-v-b4bc75c8'])
Z([3,'stock-info-landscape _div data-v-b4bc75c8'])
Z([3,'stock-info-title _div data-v-b4bc75c8'])
Z([a,[[2,'+'],[[2,'+'],[[2,'+'],[[2,'+'],[1,''],[[6],[[7],[3,'stockOverView']],[3,'secu_name']]],[1,'(']],[[7],[3,'scode']]],[1,')']]])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'touchData']],[[2,'!'],[[7],[3,'isKlineChart']]]],[[7],[3,'isAuction']]])
Z([3,'auction-text-main-p _div data-v-b4bc75c8'])
Z([3,'价'])
Z([3,'auction-text-right _span data-v-b4bc75c8'])
Z([3,'竞'])
Z([[4],[[5],[[5],[[5],[[5],[1,'_div']],[1,'data-v-b4bc75c8']],[1,'auction-price-count']],[[6],[[7],[3,'touchData']],[3,'zdClass']]]])
Z([a,[[2,'+'],[[2,'+'],[1,''],[[6],[[7],[3,'touchData']],[3,'price']]],[1,'']]])
Z([3,'auction-zdf _div data-v-b4bc75c8'])
Z([3,'幅'])
Z([[4],[[5],[[5],[[5],[[5],[1,'_span']],[1,'data-v-b4bc75c8']],[1,'auction-zdf-count']],[[6],[[7],[3,'touchData']],[3,'zdClass']]]])
Z([a,[[6],[[7],[3,'touchData']],[3,'zdf']]])
Z([3,'auction-text-main-l _div data-v-b4bc75c8'])
Z([3,'量'])
Z(z[172])
Z([3,'匹配'])
Z([3,'auction-price-count _div data-v-b4bc75c8'])
Z([a,[[2,'+'],[[2,'+'],[1,''],[[6],[[7],[3,'touchData']],[3,'volumeMatch']]],[1,'']]])
Z(z[180])
Z(z[181])
Z(z[172])
Z([3,'未配'])
Z(z[174])
Z([a,[[2,'+'],[[2,'+'],[1,''],[[6],[[7],[3,'touchData']],[3,'volumeUnmatch']]],[1,'']]])
Z([3,'auction-time _div data-v-b4bc75c8'])
Z([3,'time-text _span data-v-b4bc75c8'])
Z([3,'时间'])
Z([3,'time-count _span data-v-b4bc75c8'])
Z([a,[[6],[[7],[3,'touchData']],[3,'time']]])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'touchData']],[[2,'!'],[[7],[3,'isKlineChart']]]],[[2,'!'],[[7],[3,'isAuction']]]])
Z([3,'stock-item-content _div data-v-b4bc75c8'])
Z([3,'_span data-v-b4bc75c8'])
Z([3,'价格'])
Z([[4],[[5],[[5],[[5],[[5],[1,'_span']],[1,'data-v-b4bc75c8']],[1,'stock-item-after']],[[6],[[7],[3,'touchData']],[3,'zdClass']]]])
Z([a,[[6],[[7],[3,'touchData']],[3,'price']]])
Z(z[198])
Z(z[199])
Z([3,'涨跌幅'])
Z(z[201])
Z([a,z[179][1]])
Z(z[198])
Z(z[199])
Z(z[194])
Z([3,'stock-item-after _span data-v-b4bc75c8'])
Z([a,z[196][1]])
Z([[2,'&&'],[[7],[3,'touchData']],[[7],[3,'isKlineChart']]])
Z(z[198])
Z([3,'stock-item-after timeSpan _span data-v-b4bc75c8'])
Z([a,z[196][1]])
Z([3,'stock-item-content touching _div data-v-b4bc75c8'])
Z(z[199])
Z([3,'开'])
Z([[4],[[5],[[5],[[5],[[5],[1,'_span']],[1,'data-v-b4bc75c8']],[1,'stock-item-after']],[[6],[[7],[3,'touchData']],[3,'openClass']]]])
Z([a,[[6],[[7],[3,'touchData']],[3,'jkj']]])
Z(z[217])
Z(z[199])
Z([3,'收'])
Z([[4],[[5],[[5],[[5],[[5],[1,'_span']],[1,'data-v-b4bc75c8']],[1,'stock-item-after']],[[6],[[7],[3,'touchData']],[3,'closeClass']]]])
Z([a,[[6],[[7],[3,'touchData']],[3,'dqj']]])
Z(z[217])
Z(z[199])
Z(z[177])
Z(z[201])
Z([a,z[179][1]])
Z([[2,'&&'],[[2,'!'],[[7],[3,'touchData']]],[[2,'!'],[[7],[3,'isAuction']]]])
Z(z[198])
Z(z[199])
Z(z[200])
Z(z[211])
Z([[4],[[5],[[5],[[5],[[5],[1,'stock-info-price']],[1,'_div']],[1,'data-v-b4bc75c8']],[[2,'?:'],[[2,'||'],[[7],[3,'isIndex']],[[7],[3,'isPlate']]],[1,'stock-pl-zs'],[1,'']]]])
Z(z[6])
Z(z[7])
Z(z[8])
Z(z[9])
Z(z[10])
Z(z[11])
Z([3,'3f98b2c2-8'])
Z(z[13])
Z(z[198])
Z(z[199])
Z([3,'成交'])
Z(z[211])
Z([a,[[6],[[7],[3,'stockOverView']],[3,'cjl']]])
Z(z[198])
Z(z[199])
Z(z[194])
Z(z[211])
Z([a,[[7],[3,'timeShort']]])
Z(z[26])
Z([3,'stock-info-close _div data-v-b4bc75c8'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e4']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'close _img data-v-b4bc75c8'])
Z([3,'https://st.gtimg.com/design/01a158c30bdf5b12e614d1d6d15de8e1.svg'])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_59_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_59_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_59=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_59=true;
var x=['./pages/quote/wzq-light-quotation/MiniQuotation.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_59_1()
var eHMB=_v()
_(r,eHMB)
if(_oz(z,0,e,s,gg)){eHMB.wxVkey=1
var bIMB=_n('view')
_rz(z,bIMB,'class',1,e,s,gg)
var oJMB=_v()
_(bIMB,oJMB)
if(_oz(z,2,e,s,gg)){oJMB.wxVkey=1
var xKMB=_n('view')
_rz(z,xKMB,'class',3,e,s,gg)
var oPMB=_n('view')
_rz(z,oPMB,'class',4,e,s,gg)
var cQMB=_n('view')
_rz(z,cQMB,'class',5,e,s,gg)
var oRMB=_v()
_(cQMB,oRMB)
if(_oz(z,6,e,s,gg)){oRMB.wxVkey=1
var tUMB=_n('view')
_rz(z,tUMB,'class',7,e,s,gg)
var eVMB=_oz(z,8,e,s,gg)
_(tUMB,eVMB)
_(oRMB,tUMB)
}
else{oRMB.wxVkey=2
var bWMB=_mz(z,'flash-price',['bind:__l',9,'class',1,'price',2,'vueId',3,'zde',4],[],e,s,gg)
_(oRMB,bWMB)
}
var lSMB=_v()
_(cQMB,lSMB)
if(_oz(z,14,e,s,gg)){lSMB.wxVkey=1
var oXMB=_n('view')
_rz(z,oXMB,'class',15,e,s,gg)
var xYMB=_mz(z,'image',['alt',-1,'class',16,'src',1],[],e,s,gg)
_(oXMB,xYMB)
_(lSMB,oXMB)
}
var aTMB=_v()
_(cQMB,aTMB)
if(_oz(z,18,e,s,gg)){aTMB.wxVkey=1
var oZMB=_n('view')
_rz(z,oZMB,'class',19,e,s,gg)
var f1MB=_n('view')
_rz(z,f1MB,'class',20,e,s,gg)
var c2MB=_oz(z,21,e,s,gg)
_(f1MB,c2MB)
_(oZMB,f1MB)
var h3MB=_n('view')
_rz(z,h3MB,'class',22,e,s,gg)
var o4MB=_n('view')
_rz(z,o4MB,'class',23,e,s,gg)
var c5MB=_oz(z,24,e,s,gg)
_(o4MB,c5MB)
_(h3MB,o4MB)
var o6MB=_n('view')
_rz(z,o6MB,'class',25,e,s,gg)
_(h3MB,o6MB)
var l7MB=_mz(z,'view',['bindtap',26,'class',1,'data-event-opts',2],[],e,s,gg)
var a8MB=_n('view')
_rz(z,a8MB,'class',29,e,s,gg)
var t9MB=_oz(z,30,e,s,gg)
_(a8MB,t9MB)
_(l7MB,a8MB)
var e0MB=_mz(z,'image',['class',31,'src',1],[],e,s,gg)
_(l7MB,e0MB)
_(h3MB,l7MB)
_(oZMB,h3MB)
_(aTMB,oZMB)
}
else{aTMB.wxVkey=2
var bANB=_v()
_(aTMB,bANB)
if(_oz(z,33,e,s,gg)){bANB.wxVkey=1
var xCNB=_n('view')
_rz(z,xCNB,'class',34,e,s,gg)
var oDNB=_oz(z,35,e,s,gg)
_(xCNB,oDNB)
_(bANB,xCNB)
}
var oBNB=_v()
_(aTMB,oBNB)
if(_oz(z,36,e,s,gg)){oBNB.wxVkey=1
var fENB=_n('view')
_rz(z,fENB,'class',37,e,s,gg)
var cFNB=_oz(z,38,e,s,gg)
_(fENB,cFNB)
_(oBNB,fENB)
}
bANB.wxXCkey=1
oBNB.wxXCkey=1
}
oRMB.wxXCkey=1
oRMB.wxXCkey=3
lSMB.wxXCkey=1
aTMB.wxXCkey=1
_(oPMB,cQMB)
var hGNB=_n('view')
_rz(z,hGNB,'class',39,e,s,gg)
var oHNB=_v()
_(hGNB,oHNB)
if(_oz(z,40,e,s,gg)){oHNB.wxVkey=1
var oJNB=_n('view')
_rz(z,oJNB,'class',41,e,s,gg)
var lKNB=_oz(z,42,e,s,gg)
_(oJNB,lKNB)
_(oHNB,oJNB)
}
var cINB=_v()
_(hGNB,cINB)
if(_oz(z,43,e,s,gg)){cINB.wxVkey=1
var aLNB=_v()
_(cINB,aLNB)
if(_oz(z,44,e,s,gg)){aLNB.wxVkey=1
var tMNB=_mz(z,'image',['bindtap',45,'class',1,'data-event-opts',2,'src',3],[],e,s,gg)
_(aLNB,tMNB)
}
else{aLNB.wxVkey=2
var eNNB=_v()
_(aLNB,eNNB)
if(_oz(z,49,e,s,gg)){eNNB.wxVkey=1
var bONB=_mz(z,'image',['bindtap',50,'class',1,'data-event-opts',2,'src',3],[],e,s,gg)
_(eNNB,bONB)
}
eNNB.wxXCkey=1
}
aLNB.wxXCkey=1
}
oHNB.wxXCkey=1
cINB.wxXCkey=1
_(oPMB,hGNB)
_(xKMB,oPMB)
var oPNB=_mz(z,'view',['class',54,'data-ref',1,'id',2],[],e,s,gg)
var fSNB=_n('view')
_rz(z,fSNB,'class',57,e,s,gg)
var cTNB=_oz(z,58,e,s,gg)
_(fSNB,cTNB)
_(oPNB,fSNB)
var hUNB=_n('view')
_rz(z,hUNB,'class',59,e,s,gg)
var oVNB=_oz(z,60,e,s,gg)
_(hUNB,oVNB)
_(oPNB,hUNB)
var xQNB=_v()
_(oPNB,xQNB)
if(_oz(z,61,e,s,gg)){xQNB.wxVkey=1
var cWNB=_n('view')
_rz(z,cWNB,'class',62,e,s,gg)
_(xQNB,cWNB)
}
var oRNB=_v()
_(oPNB,oRNB)
if(_oz(z,63,e,s,gg)){oRNB.wxVkey=1
var oXNB=_mz(z,'view',['bindtap',64,'class',1,'data-event-opts',2],[],e,s,gg)
var lYNB=_n('view')
_rz(z,lYNB,'class',67,e,s,gg)
var aZNB=_oz(z,68,e,s,gg)
_(lYNB,aZNB)
_(oXNB,lYNB)
var t1NB=_n('view')
_rz(z,t1NB,'class',69,e,s,gg)
var e2NB=_oz(z,70,e,s,gg)
_(t1NB,e2NB)
_(oXNB,t1NB)
var b3NB=_mz(z,'image',['class',71,'src',1],[],e,s,gg)
_(oXNB,b3NB)
_(oRNB,oXNB)
}
xQNB.wxXCkey=1
oRNB.wxXCkey=1
_(xKMB,oPNB)
var o4NB=_mz(z,'view',['bindtap',73,'class',1,'data-event-opts',2],[],e,s,gg)
var x5NB=_v()
_(o4NB,x5NB)
var o6NB=function(c8NB,f7NB,h9NB,gg){
var cAOB=_n('view')
_rz(z,cAOB,'class',79,c8NB,f7NB,gg)
var oBOB=_n('view')
_rz(z,oBOB,'class',80,c8NB,f7NB,gg)
var aDOB=_oz(z,81,c8NB,f7NB,gg)
_(oBOB,aDOB)
var lCOB=_v()
_(oBOB,lCOB)
if(_oz(z,82,c8NB,f7NB,gg)){lCOB.wxVkey=1
var tEOB=_n('view')
_rz(z,tEOB,'class',83,c8NB,f7NB,gg)
var eFOB=_oz(z,84,c8NB,f7NB,gg)
_(tEOB,eFOB)
_(lCOB,tEOB)
}
lCOB.wxXCkey=1
_(cAOB,oBOB)
var bGOB=_n('view')
_rz(z,bGOB,'class',85,c8NB,f7NB,gg)
var oHOB=_oz(z,86,c8NB,f7NB,gg)
_(bGOB,oHOB)
_(cAOB,bGOB)
_(h9NB,cAOB)
return h9NB
}
x5NB.wxXCkey=2
_2z(z,78,o6NB,e,s,gg,x5NB,'item','__i0__','')
_(xKMB,o4NB)
var oLMB=_v()
_(xKMB,oLMB)
if(_oz(z,87,e,s,gg)){oLMB.wxVkey=1
var xIOB=_v()
_(oLMB,xIOB)
if(_oz(z,88,e,s,gg)){xIOB.wxVkey=1
var cOOB=_mz(z,'view',['bindtap',89,'class',1,'data-event-opts',2],[],e,s,gg)
var oPOB=_n('view')
_rz(z,oPOB,'class',92,e,s,gg)
_(cOOB,oPOB)
var lQOB=_n('view')
_rz(z,lQOB,'class',93,e,s,gg)
var aROB=_v()
_(lQOB,aROB)
var tSOB=function(bUOB,eTOB,oVOB,gg){
var oXOB=_n('view')
_rz(z,oXOB,'class',97,bUOB,eTOB,gg)
var fYOB=_n('view')
_rz(z,fYOB,'class',98,bUOB,eTOB,gg)
var cZOB=_oz(z,99,bUOB,eTOB,gg)
_(fYOB,cZOB)
_(oXOB,fYOB)
var h1OB=_n('view')
_rz(z,h1OB,'class',100,bUOB,eTOB,gg)
var o2OB=_oz(z,101,bUOB,eTOB,gg)
_(h1OB,o2OB)
_(oXOB,h1OB)
_(oVOB,oXOB)
return oVOB
}
aROB.wxXCkey=2
_2z(z,96,tSOB,e,s,gg,aROB,'item','__i1__','')
_(cOOB,lQOB)
_(xIOB,cOOB)
}
var oJOB=_v()
_(oLMB,oJOB)
if(_oz(z,102,e,s,gg)){oJOB.wxVkey=1
var c3OB=_mz(z,'u-s-pan',['bind:__l',103,'class',1,'panData',2,'showAHADRBar',3,'vueId',4],[],e,s,gg)
_(oJOB,c3OB)
}
var fKOB=_v()
_(oLMB,fKOB)
if(_oz(z,108,e,s,gg)){fKOB.wxVkey=1
var o4OB=_mz(z,'a-h-a-d-r-bar',['bind:__l',109,'bind:hasData',1,'class',2,'data-event-opts',3,'data-ref',4,'isTrading',5,'market',6,'scode',7,'vueId',8],[],e,s,gg)
_(fKOB,o4OB)
}
var cLOB=_v()
_(oLMB,cLOB)
if(_oz(z,118,e,s,gg)){cLOB.wxVkey=1
var l5OB=_mz(z,'bond-bar',['bind:__l',119,'bind:addBondPush',1,'bind:hasData',2,'class',3,'data-event-opts',4,'data-ref',5,'price',6,'stockType',7,'symbol',8,'vueId',9],[],e,s,gg)
_(cLOB,l5OB)
}
var hMOB=_v()
_(oLMB,hMOB)
if(_oz(z,129,e,s,gg)){hMOB.wxVkey=1
var a6OB=_mz(z,'index-bar',['bind:__l',130,'bind:addIndexPush',1,'bind:hasData',2,'class',3,'data-event-opts',4,'data-ref',5,'symbol',6,'vueId',7],[],e,s,gg)
_(hMOB,a6OB)
}
var oNOB=_v()
_(oLMB,oNOB)
if(_oz(z,138,e,s,gg)){oNOB.wxVkey=1
var t7OB=_mz(z,'e-t-f-bar',['bind:__l',139,'bind:addETFPush',1,'bind:hasData',2,'class',3,'data-event-opts',4,'data-ref',5,'formattedSymbol',6,'market',7,'scode',8,'symbol',9,'vueId',10],[],e,s,gg)
_(oNOB,t7OB)
}
xIOB.wxXCkey=1
oJOB.wxXCkey=1
oJOB.wxXCkey=3
fKOB.wxXCkey=1
fKOB.wxXCkey=3
cLOB.wxXCkey=1
cLOB.wxXCkey=3
hMOB.wxXCkey=1
hMOB.wxXCkey=3
oNOB.wxXCkey=1
oNOB.wxXCkey=3
}
var fMMB=_v()
_(xKMB,fMMB)
if(_oz(z,150,e,s,gg)){fMMB.wxVkey=1
var e8OB=_n('view')
_rz(z,e8OB,'class',151,e,s,gg)
_(fMMB,e8OB)
}
var cNMB=_v()
_(xKMB,cNMB)
if(_oz(z,152,e,s,gg)){cNMB.wxVkey=1
var b9OB=_mz(z,'view',['bindtap',153,'class',1,'data-event-opts',2],[],e,s,gg)
var o0OB=_mz(z,'image',['class',156,'src',1],[],e,s,gg)
_(b9OB,o0OB)
_(cNMB,b9OB)
}
var hOMB=_v()
_(xKMB,hOMB)
if(_oz(z,158,e,s,gg)){hOMB.wxVkey=1
var xAPB=_mz(z,'delist-bar',['bind:__l',159,'class',1,'market',2,'stockOverView',3,'symbol',4,'vueId',5],[],e,s,gg)
_(hOMB,xAPB)
}
oLMB.wxXCkey=1
oLMB.wxXCkey=3
fMMB.wxXCkey=1
cNMB.wxXCkey=1
hOMB.wxXCkey=1
hOMB.wxXCkey=3
_(oJMB,xKMB)
}
else{oJMB.wxVkey=2
var oBPB=_n('view')
_rz(z,oBPB,'class',165,e,s,gg)
var fCPB=_n('view')
_rz(z,fCPB,'class',166,e,s,gg)
var oHPB=_n('view')
_rz(z,oHPB,'class',167,e,s,gg)
var lIPB=_oz(z,168,e,s,gg)
_(oHPB,lIPB)
_(fCPB,oHPB)
var cDPB=_v()
_(fCPB,cDPB)
if(_oz(z,169,e,s,gg)){cDPB.wxVkey=1
var aJPB=_n('view')
_rz(z,aJPB,'class',170,e,s,gg)
var tKPB=_oz(z,171,e,s,gg)
_(aJPB,tKPB)
var eLPB=_n('label')
_rz(z,eLPB,'class',172,e,s,gg)
var bMPB=_oz(z,173,e,s,gg)
_(eLPB,bMPB)
_(aJPB,eLPB)
_(cDPB,aJPB)
var oNPB=_n('view')
_rz(z,oNPB,'class',174,e,s,gg)
var xOPB=_oz(z,175,e,s,gg)
_(oNPB,xOPB)
_(cDPB,oNPB)
var oPPB=_n('view')
_rz(z,oPPB,'class',176,e,s,gg)
var fQPB=_oz(z,177,e,s,gg)
_(oPPB,fQPB)
var cRPB=_n('label')
_rz(z,cRPB,'class',178,e,s,gg)
var hSPB=_oz(z,179,e,s,gg)
_(cRPB,hSPB)
_(oPPB,cRPB)
_(cDPB,oPPB)
var oTPB=_n('view')
_rz(z,oTPB,'class',180,e,s,gg)
var cUPB=_oz(z,181,e,s,gg)
_(oTPB,cUPB)
var oVPB=_n('label')
_rz(z,oVPB,'class',182,e,s,gg)
var lWPB=_oz(z,183,e,s,gg)
_(oVPB,lWPB)
_(oTPB,oVPB)
_(cDPB,oTPB)
var aXPB=_n('view')
_rz(z,aXPB,'class',184,e,s,gg)
var tYPB=_oz(z,185,e,s,gg)
_(aXPB,tYPB)
_(cDPB,aXPB)
var eZPB=_n('view')
_rz(z,eZPB,'class',186,e,s,gg)
var b1PB=_oz(z,187,e,s,gg)
_(eZPB,b1PB)
var o2PB=_n('label')
_rz(z,o2PB,'class',188,e,s,gg)
var x3PB=_oz(z,189,e,s,gg)
_(o2PB,x3PB)
_(eZPB,o2PB)
_(cDPB,eZPB)
var o4PB=_n('view')
_rz(z,o4PB,'class',190,e,s,gg)
var f5PB=_oz(z,191,e,s,gg)
_(o4PB,f5PB)
_(cDPB,o4PB)
var c6PB=_n('view')
_rz(z,c6PB,'class',192,e,s,gg)
var h7PB=_n('label')
_rz(z,h7PB,'class',193,e,s,gg)
var o8PB=_oz(z,194,e,s,gg)
_(h7PB,o8PB)
_(c6PB,h7PB)
var c9PB=_n('label')
_rz(z,c9PB,'class',195,e,s,gg)
var o0PB=_oz(z,196,e,s,gg)
_(c9PB,o0PB)
_(c6PB,c9PB)
_(cDPB,c6PB)
}
var hEPB=_v()
_(fCPB,hEPB)
if(_oz(z,197,e,s,gg)){hEPB.wxVkey=1
var lAQB=_n('view')
_rz(z,lAQB,'class',198,e,s,gg)
var aBQB=_n('label')
_rz(z,aBQB,'class',199,e,s,gg)
var tCQB=_oz(z,200,e,s,gg)
_(aBQB,tCQB)
_(lAQB,aBQB)
var eDQB=_n('label')
_rz(z,eDQB,'class',201,e,s,gg)
var bEQB=_oz(z,202,e,s,gg)
_(eDQB,bEQB)
_(lAQB,eDQB)
_(hEPB,lAQB)
var oFQB=_n('view')
_rz(z,oFQB,'class',203,e,s,gg)
var xGQB=_n('label')
_rz(z,xGQB,'class',204,e,s,gg)
var oHQB=_oz(z,205,e,s,gg)
_(xGQB,oHQB)
_(oFQB,xGQB)
var fIQB=_n('label')
_rz(z,fIQB,'class',206,e,s,gg)
var cJQB=_oz(z,207,e,s,gg)
_(fIQB,cJQB)
_(oFQB,fIQB)
_(hEPB,oFQB)
var hKQB=_n('view')
_rz(z,hKQB,'class',208,e,s,gg)
var oLQB=_n('label')
_rz(z,oLQB,'class',209,e,s,gg)
var cMQB=_oz(z,210,e,s,gg)
_(oLQB,cMQB)
_(hKQB,oLQB)
var oNQB=_n('label')
_rz(z,oNQB,'class',211,e,s,gg)
var lOQB=_oz(z,212,e,s,gg)
_(oNQB,lOQB)
_(hKQB,oNQB)
_(hEPB,hKQB)
}
var oFPB=_v()
_(fCPB,oFPB)
if(_oz(z,213,e,s,gg)){oFPB.wxVkey=1
var aPQB=_n('view')
_rz(z,aPQB,'class',214,e,s,gg)
var tQQB=_n('label')
_rz(z,tQQB,'class',215,e,s,gg)
var eRQB=_oz(z,216,e,s,gg)
_(tQQB,eRQB)
_(aPQB,tQQB)
_(oFPB,aPQB)
var bSQB=_n('view')
_rz(z,bSQB,'class',217,e,s,gg)
var oTQB=_n('label')
_rz(z,oTQB,'class',218,e,s,gg)
var xUQB=_oz(z,219,e,s,gg)
_(oTQB,xUQB)
_(bSQB,oTQB)
var oVQB=_n('label')
_rz(z,oVQB,'class',220,e,s,gg)
var fWQB=_oz(z,221,e,s,gg)
_(oVQB,fWQB)
_(bSQB,oVQB)
_(oFPB,bSQB)
var cXQB=_n('view')
_rz(z,cXQB,'class',222,e,s,gg)
var hYQB=_n('label')
_rz(z,hYQB,'class',223,e,s,gg)
var oZQB=_oz(z,224,e,s,gg)
_(hYQB,oZQB)
_(cXQB,hYQB)
var c1QB=_n('label')
_rz(z,c1QB,'class',225,e,s,gg)
var o2QB=_oz(z,226,e,s,gg)
_(c1QB,o2QB)
_(cXQB,c1QB)
_(oFPB,cXQB)
var l3QB=_n('view')
_rz(z,l3QB,'class',227,e,s,gg)
var a4QB=_n('label')
_rz(z,a4QB,'class',228,e,s,gg)
var t5QB=_oz(z,229,e,s,gg)
_(a4QB,t5QB)
_(l3QB,a4QB)
var e6QB=_n('label')
_rz(z,e6QB,'class',230,e,s,gg)
var b7QB=_oz(z,231,e,s,gg)
_(e6QB,b7QB)
_(l3QB,e6QB)
_(oFPB,l3QB)
}
var cGPB=_v()
_(fCPB,cGPB)
if(_oz(z,232,e,s,gg)){cGPB.wxVkey=1
var o8QB=_n('view')
_rz(z,o8QB,'class',233,e,s,gg)
var x9QB=_n('label')
_rz(z,x9QB,'class',234,e,s,gg)
var o0QB=_oz(z,235,e,s,gg)
_(x9QB,o0QB)
_(o8QB,x9QB)
var fARB=_n('label')
_rz(z,fARB,'class',236,e,s,gg)
var cBRB=_n('view')
_rz(z,cBRB,'class',237,e,s,gg)
var hCRB=_v()
_(cBRB,hCRB)
if(_oz(z,238,e,s,gg)){hCRB.wxVkey=1
var oDRB=_n('view')
_rz(z,oDRB,'class',239,e,s,gg)
var cERB=_oz(z,240,e,s,gg)
_(oDRB,cERB)
_(hCRB,oDRB)
}
else{hCRB.wxVkey=2
var oFRB=_mz(z,'flash-price',['bind:__l',241,'class',1,'price',2,'vueId',3,'zde',4],[],e,s,gg)
_(hCRB,oFRB)
}
hCRB.wxXCkey=1
hCRB.wxXCkey=3
_(fARB,cBRB)
_(o8QB,fARB)
_(cGPB,o8QB)
var lGRB=_n('view')
_rz(z,lGRB,'class',246,e,s,gg)
var aHRB=_n('label')
_rz(z,aHRB,'class',247,e,s,gg)
var tIRB=_oz(z,248,e,s,gg)
_(aHRB,tIRB)
_(lGRB,aHRB)
var eJRB=_n('label')
_rz(z,eJRB,'class',249,e,s,gg)
var bKRB=_oz(z,250,e,s,gg)
_(eJRB,bKRB)
_(lGRB,eJRB)
_(cGPB,lGRB)
var oLRB=_n('view')
_rz(z,oLRB,'class',251,e,s,gg)
var xMRB=_n('label')
_rz(z,xMRB,'class',252,e,s,gg)
var oNRB=_oz(z,253,e,s,gg)
_(xMRB,oNRB)
_(oLRB,xMRB)
var fORB=_n('label')
_rz(z,fORB,'class',254,e,s,gg)
var cPRB=_oz(z,255,e,s,gg)
_(fORB,cPRB)
_(oLRB,fORB)
_(cGPB,oLRB)
}
cDPB.wxXCkey=1
hEPB.wxXCkey=1
oFPB.wxXCkey=1
cGPB.wxXCkey=1
cGPB.wxXCkey=3
_(oBPB,fCPB)
var hQRB=_mz(z,'view',['catchtap',256,'class',1,'data-event-opts',2],[],e,s,gg)
var oRRB=_mz(z,'image',['class',259,'src',1],[],e,s,gg)
_(hQRB,oRRB)
_(oBPB,hQRB)
_(oJMB,oBPB)
}
oJMB.wxXCkey=1
oJMB.wxXCkey=3
oJMB.wxXCkey=3
_(eHMB,bIMB)
}
eHMB.wxXCkey=1
eHMB.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_59";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_59();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/quote/wzq-light-quotation/MiniQuotation.wxml'] = [$gwx6_XC_59, './pages/quote/wzq-light-quotation/MiniQuotation.wxml'];else __wxAppCode__['pages/quote/wzq-light-quotation/MiniQuotation.wxml'] = $gwx6_XC_59( './pages/quote/wzq-light-quotation/MiniQuotation.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/quote/wzq-light-quotation/MiniQuotation.wxss'] = setCssToHead([".",[1],"color-equal.",[1],"data-v-b4bc75c8{color:#9299aa!important}\n.",[1],"color-rise.",[1],"data-v-b4bc75c8{color:#e63535!important}\n.",[1],"color-drop.",[1],"data-v-b4bc75c8{color:#2db955!important}\n.",[1],"hk-hint-bar.",[1],"data-v-b4bc75c8{align-items:center;background-color:#fbf4e1;color:#715732;display:flex;font-size:3.733vmin;font-weight:400;height:8.533vmin;justify-content:space-between;padding:0 3.2vmin}\n.",[1],"stock-overview.",[1],"data-v-b4bc75c8{padding:4.267vmin 3.2vmin 0}\n.",[1],"stock-overview.",[1],"minPadding.",[1],"data-v-b4bc75c8{padding-top:3.2vmin}\n.",[1],"stock-overview .",[1],"price-info.",[1],"data-v-b4bc75c8{display:flex;justify-content:space-between}\n.",[1],"stock-overview .",[1],"price-info.",[1],"center.",[1],"data-v-b4bc75c8{align-items:center}\n.",[1],"stock-overview .",[1],"price-info .",[1],"price-wrapper.",[1],"data-v-b4bc75c8{display:flex}\n.",[1],"stock-overview .",[1],"price-info .",[1],"price-wrapper.",[1],"baseline.",[1],"data-v-b4bc75c8{align-items:baseline}\n.",[1],"stock-overview .",[1],"price-info .",[1],"price-wrapper .",[1],"price.",[1],"data-v-b4bc75c8{font-size:9.6vmin;font-weight:600;line-height:11.467vmin}\n.",[1],"stock-overview .",[1],"price-info .",[1],"price-wrapper .",[1],"unit.",[1],"data-v-b4bc75c8{color:var(--color-lightgray-1);font-size:3.733vmin;font-weight:400;line-height:5.333vmin;margin-left:2.133vmin}\n.",[1],"stock-overview .",[1],"price-info .",[1],"price-wrapper .",[1],"delay.",[1],"data-v-b4bc75c8{color:var(--color-lightgray-1);font-size:3.733vmin;font-weight:400;line-height:5.333vmin;margin-left:1.067vmin}\n.",[1],"stock-overview .",[1],"price-info .",[1],"price-wrapper .",[1],"t0-tag.",[1],"data-v-b4bc75c8{margin-left:2.133vmin}\n.",[1],"stock-overview .",[1],"price-info .",[1],"price-wrapper .",[1],"t0-tag .",[1],"tag-img.",[1],"data-v-b4bc75c8{height:3.733vmin;width:7.067vmin}\n.",[1],"stock-overview .",[1],"price-info .",[1],"price-wrapper .",[1],"pink-sheet.",[1],"data-v-b4bc75c8{color:var(--color-lightgray-1);font-size:3.733vmin;font-weight:400;line-height:5.333vmin;margin-left:2.133vmin}\n.",[1],"stock-overview .",[1],"price-info .",[1],"price-wrapper .",[1],"pink-sheet .",[1],"bottom-area.",[1],"data-v-b4bc75c8{align-items:center;display:flex;margin-top:.533vmin}\n.",[1],"stock-overview .",[1],"price-info .",[1],"price-wrapper .",[1],"pink-sheet .",[1],"bottom-area .",[1],"is-delay.",[1],"data-v-b4bc75c8{white-space:nowrap}\n.",[1],"stock-overview .",[1],"price-info .",[1],"price-wrapper .",[1],"pink-sheet .",[1],"bottom-area .",[1],"otc-seperate.",[1],"data-v-b4bc75c8{background-color:var(--border-heavy);height:3.2vmin;margin:0 1.6vmin;width:.133vmin}\n.",[1],"stock-overview .",[1],"price-info .",[1],"price-wrapper .",[1],"pink-sheet .",[1],"bottom-area .",[1],"otc-wrapper.",[1],"data-v-b4bc75c8{align-items:center;display:flex}\n.",[1],"stock-overview .",[1],"price-info .",[1],"price-wrapper .",[1],"pink-sheet .",[1],"bottom-area .",[1],"otc-wrapper .",[1],"arrow.",[1],"data-v-b4bc75c8{height:2.133vmin;margin-left:.4vmin;width:2.133vmin}\n.",[1],"stock-overview .",[1],"price-info .",[1],"right-wrapper.",[1],"data-v-b4bc75c8{align-items:flex-end;display:flex;flex-direction:column;position:relative}\n.",[1],"stock-overview .",[1],"price-info .",[1],"right-wrapper .",[1],"status.",[1],"data-v-b4bc75c8{align-items:center;background-color:var(--fill-1);border-radius:.533vmin;color:var(--color-lightgray-1);display:flex;font-size:2.667vmin;height:4.8vmin;padding:0 1.6vmin;white-space:nowrap}\n.",[1],"stock-overview .",[1],"price-info .",[1],"right-wrapper .",[1],"btn-add.",[1],"data-v-b4bc75c8{height:6.4vmin;width:6.4vmin}\n.",[1],"stock-overview .",[1],"price-info .",[1],"right-wrapper .",[1],"btn-add.",[1],"absolute.",[1],"data-v-b4bc75c8{position:absolute;top:6.933vmin}\n.",[1],"stock-overview .",[1],"zd-info.",[1],"data-v-b4bc75c8{align-items:center;display:flex;margin-top:1.067vmin}\n.",[1],"stock-overview .",[1],"zd-info .",[1],"zd.",[1],"data-v-b4bc75c8{font-size:3.733vmin;font-weight:500;line-height:4.4vmin;margin-right:2.133vmin}\n.",[1],"stock-overview .",[1],"zd-info .",[1],"zd-seperate.",[1],"data-v-b4bc75c8{background-color:var(--border-heavy);height:3.2vmin;width:.133vmin}\n.",[1],"stock-overview .",[1],"zd-info .",[1],"plate.",[1],"data-v-b4bc75c8{align-items:center;color:var(--color-gray);display:flex;font-size:3.2vmin;line-height:3.2vmin;margin-left:2.133vmin}\n.",[1],"stock-overview .",[1],"zd-info .",[1],"plate-zdf.",[1],"data-v-b4bc75c8{margin-left:1.067vmin}\n.",[1],"stock-overview .",[1],"zd-info .",[1],"plate-arrow.",[1],"data-v-b4bc75c8{height:2.133vmin;margin-left:.4vmin;width:2.133vmin}\n.",[1],"stock-overview .",[1],"plate-zdf.",[1],"data-v-b4bc75c8{font-weight:500}\n.",[1],"stock-overview .",[1],"item-info.",[1],"data-v-b4bc75c8{display:flex;flex-wrap:wrap;justify-content:space-between;margin-top:2.133vmin;overflow:hidden;transition:max-height .2s}\n.",[1],"stock-overview .",[1],"item-info.",[1],"fold.",[1],"data-v-b4bc75c8{max-height:5.333vmin}\n.",[1],"stock-overview .",[1],"item-info .",[1],"item.",[1],"data-v-b4bc75c8{align-items:center;display:flex;font-size:3.2vmin;justify-content:space-between;line-height:4.533vmin;margin:1.067vmin 0 0 3.2vmin;white-space:nowrap;width:calc((100% - 6.4vmin) / 3)}\n.",[1],"stock-overview .",[1],"item-info .",[1],"item.",[1],"data-v-b4bc75c8:nth-child(3n+1){margin-left:0}\n.",[1],"stock-overview .",[1],"item-info .",[1],"item .",[1],"key.",[1],"data-v-b4bc75c8{color:#7a8499;display:flex;font-weight:400}\n.",[1],"stock-overview .",[1],"item-info .",[1],"item .",[1],"key .",[1],"upper-text.",[1],"data-v-b4bc75c8{font-size:2.4vmin;line-height:2.8vmin;margin-left:.533vmin}\n.",[1],"stock-overview .",[1],"item-info .",[1],"item .",[1],"value.",[1],"data-v-b4bc75c8{color:#262e40;font-weight:500}\n.",[1],"stock-overview .",[1],"item-info .",[1],"item .",[1],"value.",[1],"small.",[1],"data-v-b4bc75c8{font-size:2.667vmin}\n.",[1],"stock-overview .",[1],"extra-wrapper .",[1],"item-info.",[1],"data-v-b4bc75c8{margin-top:1.067vmin}\n.",[1],"stock-overview .",[1],"item-seperate.",[1],"data-v-b4bc75c8{background-image:linear-gradient(90deg,#dcdfe6,#dcdfe6 50%,transparent 0,transparent);background-repeat:repeat-x;background-size:1.333vmin .667vmin;height:1PX;margin-top:2.133vmin;width:100%}\n.",[1],"stock-overview .",[1],"folder.",[1],"data-v-b4bc75c8{align-items:center;display:flex;justify-content:center;margin:.267vmin 0 .533vmin}\n.",[1],"stock-overview .",[1],"folder.",[1],"no-margin.",[1],"data-v-b4bc75c8{margin-top:0}\n.",[1],"stock-overview .",[1],"folder .",[1],"arrow.",[1],"data-v-b4bc75c8{height:2.133vmin;width:2.133vmin}\n.",[1],"stock-overview .",[1],"folder .",[1],"arrow.",[1],"reverse.",[1],"data-v-b4bc75c8{transform:rotate(180deg)}\n.",[1],"stock-overview-landscape.",[1],"data-v-b4bc75c8{align-items:center;background-color:var(--fill-2);box-sizing:border-box;display:flex;height:9.6vmin;justify-content:space-between;white-space:nowrap}\n.",[1],"stock-overview-landscape .",[1],"stock-info-landscape.",[1],"data-v-b4bc75c8{align-items:center;display:flex;font-size:3.733vmin;padding-left:12vmin}\n.",[1],"stock-overview-landscape .",[1],"stock-info-landscape .",[1],"stock-info-title.",[1],"data-v-b4bc75c8{color:var(--color-heavygray);font-weight:600;margin-right:8vmin;max-width:53.333vmin;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"stock-overview-landscape .",[1],"stock-info-landscape .",[1],"stock-info-price.",[1],"data-v-b4bc75c8{line-height:100%}\n.",[1],"stock-overview-landscape .",[1],"stock-info-landscape .",[1],"stock-item-content.",[1],"data-v-b4bc75c8{color:var(--color-lightgray-1);margin-right:5.333vmin}\n.",[1],"stock-overview-landscape .",[1],"stock-info-landscape .",[1],"stock-item-content .",[1],"stock-item-after.",[1],"data-v-b4bc75c8{color:var(--color-heavygray);display:inline-block;font-weight:500;margin-left:3.2vmin;min-width:16vmin}\n.",[1],"stock-overview-landscape .",[1],"stock-info-landscape .",[1],"stock-item-content .",[1],"stock-item-after.",[1],"timeSpan.",[1],"data-v-b4bc75c8{margin-left:0;min-width:24vmin}\n.",[1],"stock-overview-landscape .",[1],"stock-info-landscape .",[1],"stock-ol.",[1],"data-v-b4bc75c8{margin-right:3.733vmin;padding-top:.8vmin}\n.",[1],"stock-overview-landscape .",[1],"stock-info-landscape .",[1],"stock-ol .",[1],"stock-title.",[1],"data-v-b4bc75c8{color:var(--color-heavygray);font-size:5.333vmin;line-height:100%;margin-bottom:2.667vmin}\n.",[1],"stock-overview-landscape .",[1],"stock-info-landscape .",[1],"stock-ol .",[1],"stock-code.",[1],"data-v-b4bc75c8{color:var(--color-heavygray);font-size:4.267vmin;line-height:100%}\n.",[1],"stock-overview-landscape .",[1],"stock-info-landscape .",[1],"stock-pl.",[1],"data-v-b4bc75c8{margin-right:3.733vmin}\n.",[1],"stock-overview-landscape .",[1],"stock-info-landscape .",[1],"stock-pl-zs.",[1],"data-v-b4bc75c8{align-items:center;display:flex}\n.",[1],"stock-overview-landscape .",[1],"stock-info-landscape .",[1],"stock-pl .",[1],"price.",[1],"data-v-b4bc75c8{font-size:8vmin;line-height:100%;margin-bottom:.8vmin}\n.",[1],"stock-overview-landscape .",[1],"stock-info-landscape .",[1],"stock-pl .",[1],"stock-brief-zs.",[1],"data-v-b4bc75c8{display:flex;flex-direction:column;margin-left:3.733vmin}\n.",[1],"stock-overview-landscape .",[1],"stock-info-landscape .",[1],"stock-pl .",[1],"stock-brief .",[1],"zd.",[1],"data-v-b4bc75c8:first-child{margin-right:2.667vmin}\n.",[1],"stock-overview-landscape .",[1],"stock-info-landscape .",[1],"stock-bl.",[1],"data-v-b4bc75c8{display:flex;flex-wrap:wrap;justify-content:space-between;width:64vmin}\n.",[1],"stock-overview-landscape .",[1],"stock-info-landscape .",[1],"stock-bl .",[1],"stock-info-item.",[1],"data-v-b4bc75c8{font-size:4.8vmin;line-height:100%}\n.",[1],"stock-overview-landscape .",[1],"stock-info-landscape .",[1],"stock-bl .",[1],"stock-info-item.",[1],"data-v-b4bc75c8:first-child{margin-bottom:3.733vmin}\n.",[1],"stock-overview-landscape .",[1],"stock-info-landscape .",[1],"stock-bl .",[1],"label.",[1],"data-v-b4bc75c8{color:var(--color-midgray-1)}\n.",[1],"stock-overview-landscape .",[1],"stock-info-landscape .",[1],"stock-bl .",[1],"label-p.",[1],"data-v-b4bc75c8{color:var(--color-heavygray);display:inline-block;width:9.333vmin}\n.",[1],"stock-overview-landscape .",[1],"stock-info-landscape .",[1],"auction-time.",[1],"data-v-b4bc75c8{align-items:center;display:flex;font-size:3.733vmin;height:5.333vmin;justify-content:space-between;margin-right:2.133vmin}\n.",[1],"stock-overview-landscape .",[1],"stock-info-landscape .",[1],"auction-time .",[1],"time-text.",[1],"data-v-b4bc75c8{color:#7a8499;margin-right:1.067vmin}\n.",[1],"stock-overview-landscape .",[1],"stock-info-landscape .",[1],"auction-time .",[1],"time-count.",[1],"data-v-b4bc75c8{color:#262e40;font-weight:500}\n.",[1],"stock-overview-landscape .",[1],"stock-info-landscape .",[1],"auction-text-main-p.",[1],"data-v-b4bc75c8{align-items:center;color:#7a8499;display:flex;font-size:3.733vmin;font-weight:400;height:5.333vmin;justify-content:space-between;margin-right:1.067vmin;position:relative;width:5.867vmin}\n.",[1],"stock-overview-landscape .",[1],"stock-info-landscape .",[1],"auction-text-main-p .",[1],"auction-text-right.",[1],"data-v-b4bc75c8{color:#7a8499;font-size:2.133vmin;position:absolute;right:0;top:0}\n.",[1],"stock-overview-landscape .",[1],"stock-info-landscape .",[1],"auction-price-count.",[1],"data-v-b4bc75c8{align-items:center;color:#262e40;display:flex;font-size:3.733vmin;font-weight:500;height:5.333vmin;justify-content:space-between;margin-right:3.733vmin}\n.",[1],"stock-overview-landscape .",[1],"stock-info-landscape .",[1],"auction-zdf.",[1],"data-v-b4bc75c8{align-items:center;color:#7a8499;display:flex;font-size:3.733vmin;font-weight:400;height:5.333vmin;justify-content:space-between;margin-right:3.733vmin}\n.",[1],"stock-overview-landscape .",[1],"stock-info-landscape .",[1],"auction-zdf .",[1],"auction-zdf-count.",[1],"data-v-b4bc75c8{font-weight:500;margin-left:1.067vmin}\n.",[1],"stock-overview-landscape .",[1],"stock-info-landscape .",[1],"auction-text-main-l.",[1],"data-v-b4bc75c8{align-items:center;color:#7a8499;display:flex;font-size:3.733vmin;font-weight:400;height:5.333vmin;justify-content:space-between;margin-right:1.067vmin;position:relative;width:8vmin}\n.",[1],"stock-overview-landscape .",[1],"stock-info-landscape .",[1],"auction-text-main-l .",[1],"auction-text-right.",[1],"data-v-b4bc75c8{font-size:2.133vmin;position:absolute;right:0;top:0}\n.",[1],"stock-overview-landscape .",[1],"stock-info-close.",[1],"data-v-b4bc75c8{align-items:center;display:flex;flex:1;height:9.6vmin;justify-content:flex-end;position:relative}\n.",[1],"stock-overview-landscape .",[1],"close.",[1],"data-v-b4bc75c8{height:4vmin;position:absolute;right:37.333vmin;top:2.133vmin;width:4vmin}\n.",[1],"stock-overview-landscape .",[1],"close.",[1],"right.",[1],"data-v-b4bc75c8{position:relative;right:4vmin;top:0}\n@media screen and (orientation:landscape) and (max-width:800px){.",[1],"stock-overview-landscape .",[1],"stock-info-landscape.",[1],"data-v-b4bc75c8{padding-left:20px}\n.",[1],"stock-overview-landscape .",[1],"stock-info-landscape .",[1],"stock-info-title.",[1],"data-v-b4bc75c8{margin-right:20px}\n.",[1],"stock-overview-landscape .",[1],"stock-info-landscape .",[1],"stock-item-content.",[1],"data-v-b4bc75c8{margin-right:15px}\n.",[1],"stock-overview-landscape .",[1],"stock-info-landscape .",[1],"stock-item-content.",[1],"touching.",[1],"data-v-b4bc75c8{margin-right:8px}\n.",[1],"stock-overview-landscape .",[1],"stock-info-landscape .",[1],"stock-item-content .",[1],"stock-item-after.",[1],"data-v-b4bc75c8{margin-left:5px;min-width:0}\n.",[1],"stock-overview-landscape .",[1],"stock-info-landscape .",[1],"stock-item-content .",[1],"stock-item-after.",[1],"timeSpan.",[1],"data-v-b4bc75c8{margin-left:0;min-width:0}\n.",[1],"stock-overview-landscape .",[1],"close.",[1],"data-v-b4bc75c8{height:15px;width:15px}\n}@media screen and (orientation:landscape) and (min-width:1000px) and (max-width:1200px){.",[1],"stock-overview-landscape .",[1],"stock-info-landscape.",[1],"data-v-b4bc75c8{font-size:22px;padding-left:10px}\n.",[1],"stock-overview-landscape .",[1],"stock-info-landscape .",[1],"stock-info-title.",[1],"data-v-b4bc75c8{margin-right:24px}\n.",[1],"stock-overview-landscape .",[1],"stock-info-landscape .",[1],"stock-item-content.",[1],"data-v-b4bc75c8{margin-right:16px}\n.",[1],"stock-overview-landscape .",[1],"stock-info-landscape .",[1],"stock-item-content .",[1],"stock-item-after.",[1],"data-v-b4bc75c8{margin-left:10px;min-width:60px}\n.",[1],"stock-overview-landscape .",[1],"stock-info-landscape .",[1],"stock-item-content .",[1],"stock-item-after.",[1],"timeSpan.",[1],"data-v-b4bc75c8{margin-left:0;min-width:60px}\n.",[1],"stock-overview-landscape .",[1],"close.",[1],"data-v-b4bc75c8{height:20px;top:30px;width:20px}\n}",],undefined,{path:"./pages/quote/wzq-light-quotation/MiniQuotation.wxss"});
}$gwx6_XC_60=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_60 || [];
function gz$gwx6_XC_60_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_60_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_60_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_60_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_div data-v-1fe12efb'])
Z([3,'seperate _div data-v-1fe12efb'])
Z([3,'pan-info _div data-v-1fe12efb'])
Z([3,'label1 _div data-v-1fe12efb'])
Z([a,[[2,'+'],[[2,'+'],[1,''],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'panData']],[3,'tag']],[1,'before']],[1,'盘前'],[1,'盘后']]],[1,'']]])
Z([[2,'>'],[[6],[[7],[3,'panData']],[3,'volume']],[1,0]])
Z([[4],[[5],[[5],[[5],[[5],[1,'label2']],[1,'_div']],[1,'data-v-1fe12efb']],[[7],[3,'colorClass']]]])
Z([3,'number-item _div data-v-1fe12efb'])
Z([a,[[2,'+'],[[2,'+'],[1,''],[[6],[[7],[3,'panData']],[3,'last']]],[1,'']]])
Z(z[7])
Z([a,[[2,'+'],[[2,'+'],[1,''],[[6],[[7],[3,'panData']],[3,'netchange']]],[1,'']]])
Z(z[7])
Z([a,[[2,'+'],[[2,'+'],[1,''],[[6],[[7],[3,'panData']],[3,'pct']]],[1,'%']]])
Z([3,'label3 _div data-v-1fe12efb'])
Z([3,'text _span data-v-1fe12efb'])
Z([a,[[6],[[7],[3,'$root']],[3,'g0']]])
Z(z[14])
Z([3,'美东时间'])
Z([3,'label2 _div data-v-1fe12efb'])
Z([3,'暂无对盘成交数据'])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_60_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_60_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_60=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_60=true;
var x=['./pages/quote/wzq-light-quotation/USPan.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_60_1()
var oTRB=_n('view')
_rz(z,oTRB,'class',0,e,s,gg)
var lURB=_n('view')
_rz(z,lURB,'class',1,e,s,gg)
_(oTRB,lURB)
var aVRB=_n('view')
_rz(z,aVRB,'class',2,e,s,gg)
var eXRB=_n('view')
_rz(z,eXRB,'class',3,e,s,gg)
var bYRB=_oz(z,4,e,s,gg)
_(eXRB,bYRB)
_(aVRB,eXRB)
var tWRB=_v()
_(aVRB,tWRB)
if(_oz(z,5,e,s,gg)){tWRB.wxVkey=1
var oZRB=_n('view')
_rz(z,oZRB,'class',6,e,s,gg)
var x1RB=_n('view')
_rz(z,x1RB,'class',7,e,s,gg)
var o2RB=_oz(z,8,e,s,gg)
_(x1RB,o2RB)
_(oZRB,x1RB)
var f3RB=_n('view')
_rz(z,f3RB,'class',9,e,s,gg)
var c4RB=_oz(z,10,e,s,gg)
_(f3RB,c4RB)
_(oZRB,f3RB)
var h5RB=_n('view')
_rz(z,h5RB,'class',11,e,s,gg)
var o6RB=_oz(z,12,e,s,gg)
_(h5RB,o6RB)
_(oZRB,h5RB)
_(tWRB,oZRB)
var c7RB=_n('view')
_rz(z,c7RB,'class',13,e,s,gg)
var o8RB=_n('label')
_rz(z,o8RB,'class',14,e,s,gg)
var l9RB=_oz(z,15,e,s,gg)
_(o8RB,l9RB)
_(c7RB,o8RB)
var a0RB=_n('label')
_rz(z,a0RB,'class',16,e,s,gg)
var tASB=_oz(z,17,e,s,gg)
_(a0RB,tASB)
_(c7RB,a0RB)
_(tWRB,c7RB)
}
else{tWRB.wxVkey=2
var eBSB=_n('view')
_rz(z,eBSB,'class',18,e,s,gg)
var bCSB=_oz(z,19,e,s,gg)
_(eBSB,bCSB)
_(tWRB,eBSB)
}
tWRB.wxXCkey=1
_(oTRB,aVRB)
_(r,oTRB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_60";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_60();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/quote/wzq-light-quotation/USPan.wxml'] = [$gwx6_XC_60, './pages/quote/wzq-light-quotation/USPan.wxml'];else __wxAppCode__['pages/quote/wzq-light-quotation/USPan.wxml'] = $gwx6_XC_60( './pages/quote/wzq-light-quotation/USPan.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/quote/wzq-light-quotation/USPan.wxss'] = setCssToHead([".",[1],"color-equal.",[1],"data-v-1fe12efb{color:#9299aa!important}\n.",[1],"color-rise.",[1],"data-v-1fe12efb{color:#e63535!important}\n.",[1],"color-drop.",[1],"data-v-1fe12efb{color:#2db955!important}\n.",[1],"pan-info.",[1],"data-v-1fe12efb{align-items:center;box-sizing:border-box;color:var(--color-heavygray);display:flex;font-size:3.2vmin;line-height:4.533vmin;margin-top:2.133vmin}\n.",[1],"pan-info .",[1],"label1.",[1],"data-v-1fe12efb{color:var(--color-gray)}\n.",[1],"pan-info .",[1],"label2.",[1],"data-v-1fe12efb{display:flex;margin-left:2.133vmin}\n.",[1],"pan-info .",[1],"label2 .",[1],"number-item.",[1],"data-v-1fe12efb{font-weight:500;margin-right:1.6vmin}\n.",[1],"pan-info .",[1],"label3.",[1],"data-v-1fe12efb{align-items:center;color:var(--color-gray);display:flex;flex-direction:row;flex-grow:1;justify-content:flex-end}\n.",[1],"pan-info .",[1],"label3 .",[1],"text.",[1],"data-v-1fe12efb{margin-left:1.6vmin}\n.",[1],"seperate.",[1],"data-v-1fe12efb{background-image:linear-gradient(90deg,#dcdfe6,#dcdfe6 50%,transparent 0,transparent);background-repeat:repeat-x;background-size:1.333vmin .667vmin;height:1PX;margin-top:2.133vmin;width:100%}\n",],undefined,{path:"./pages/quote/wzq-light-quotation/USPan.wxss"});
}$gwx6_XC_61=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_61 || [];
function gz$gwx6_XC_61_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_61_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_61_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_61_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'news-container _div data-v-c8230db8'])
Z([3,'news-list _ul data-v-c8230db8'])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'list']])
Z([3,'id'])
Z([3,'_li data-v-c8230db8'])
Z([3,'__l'])
Z([3,'__e'])
Z([3,'data-v-c8230db8'])
Z([[4],[[5],[[4],[[5],[[5],[1,'^openFolder']],[[4],[[5],[[4],[[5],[1,'openFolder']]]]]]]]])
Z([[7],[3,'index']])
Z([[7],[3,'item']])
Z([[7],[3,'symbol']])
Z([[2,'+'],[1,'2cec415a-1-'],[[7],[3,'index']]])
Z([[2,'&&'],[[2,'!'],[[7],[3,'lastPage']]],[[2,'>'],[[6],[[7],[3,'list']],[3,'length']],[1,4]]])
Z(z[8])
Z([3,'see-more-bottom _div data-v-c8230db8'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'getMoreNews']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'查看更多'])
Z([3,'down-icon _img data-v-c8230db8'])
Z([3,'https://st.gtimg.com/design/62bc000b62c77df08cfd83275a4c20ec.png'])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'loading']]],[[2,'!'],[[7],[3,'error']]]],[[2,'||'],[[2,'!'],[[7],[3,'list']]],[[2,'==='],[[6],[[7],[3,'list']],[3,'length']],[1,0]]]])
Z(z[7])
Z(z[9])
Z([3,'2cec415a-2'])
Z([[4],[[5],[1,'default']]])
Z([[6],[[7],[3,'$slots']],[3,'default']])
Z([3,'暂无新闻数据'])
Z([[2,'&&'],[[7],[3,'error']],[[2,'!=='],[[7],[3,'app']],[1,'zxg_xcx']]])
Z([3,'error-status _div data-v-c8230db8'])
Z(z[7])
Z(z[8])
Z(z[9])
Z([[4],[[5],[[4],[[5],[[5],[1,'^handleError']],[[4],[[5],[[4],[[5],[1,'retryTab']]]]]]]]])
Z([[7],[3,'error']])
Z([3,'2cec415a-3'])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_61_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_61_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_61=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_61=true;
var x=['./pages/quote/wzq-lite-mergenews/MergeNews.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_61_1()
var xESB=_n('view')
_rz(z,xESB,'class',0,e,s,gg)
var hISB=_n('view')
_rz(z,hISB,'class',1,e,s,gg)
var oJSB=_v()
_(hISB,oJSB)
var cKSB=function(lMSB,oLSB,aNSB,gg){
var ePSB=_n('view')
_rz(z,ePSB,'class',6,lMSB,oLSB,gg)
var bQSB=_mz(z,'news-item',['bind:__l',7,'bind:openFolder',1,'class',2,'data-event-opts',3,'index',4,'item',5,'symbol',6,'vueId',7],[],lMSB,oLSB,gg)
_(ePSB,bQSB)
_(aNSB,ePSB)
return aNSB
}
oJSB.wxXCkey=4
_2z(z,4,cKSB,e,s,gg,oJSB,'item','index','id')
_(xESB,hISB)
var oFSB=_v()
_(xESB,oFSB)
if(_oz(z,15,e,s,gg)){oFSB.wxVkey=1
var oRSB=_mz(z,'view',['bindtap',16,'class',1,'data-event-opts',2],[],e,s,gg)
var xSSB=_oz(z,19,e,s,gg)
_(oRSB,xSSB)
var oTSB=_mz(z,'image',['class',20,'src',1],[],e,s,gg)
_(oRSB,oTSB)
_(oFSB,oRSB)
}
var fGSB=_v()
_(xESB,fGSB)
if(_oz(z,22,e,s,gg)){fGSB.wxVkey=1
var fUSB=_mz(z,'no-data',['bind:__l',23,'class',1,'vueId',2,'vueSlots',3],[],e,s,gg)
var cVSB=_v()
_(fUSB,cVSB)
if(_oz(z,27,e,s,gg)){cVSB.wxVkey=1
var hWSB=_n('slot')
_(cVSB,hWSB)
}
else{cVSB.wxVkey=2
var oXSB=_oz(z,28,e,s,gg)
_(cVSB,oXSB)
}
cVSB.wxXCkey=1
_(fGSB,fUSB)
}
var cHSB=_v()
_(xESB,cHSB)
if(_oz(z,29,e,s,gg)){cHSB.wxVkey=1
var cYSB=_n('view')
_rz(z,cYSB,'class',30,e,s,gg)
var oZSB=_mz(z,'st-status',['bind:__l',31,'bind:handleError',1,'class',2,'data-event-opts',3,'type',4,'vueId',5],[],e,s,gg)
_(cYSB,oZSB)
_(cHSB,cYSB)
}
oFSB.wxXCkey=1
fGSB.wxXCkey=1
fGSB.wxXCkey=3
cHSB.wxXCkey=1
cHSB.wxXCkey=3
_(r,xESB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_61";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_61();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/quote/wzq-lite-mergenews/MergeNews.wxml'] = [$gwx6_XC_61, './pages/quote/wzq-lite-mergenews/MergeNews.wxml'];else __wxAppCode__['pages/quote/wzq-lite-mergenews/MergeNews.wxml'] = $gwx6_XC_61( './pages/quote/wzq-lite-mergenews/MergeNews.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/quote/wzq-lite-mergenews/MergeNews.wxss'] = setCssToHead([".",[1],"news-container.",[1],"data-v-c8230db8{background:var(--fill-2);border-radius:2.133vmin;box-sizing:border-box}\n.",[1],"news-container .",[1],"news-list.",[1],"data-v-c8230db8{background:var(--fill-2);border-bottom-left-radius:2.133vmin;border-bottom-right-radius:2.133vmin;padding:0 3.2vmin}\n.",[1],"news-container .",[1],"see-more-bottom.",[1],"data-v-c8230db8{align-items:center;color:#98a0b3;display:flex;font-size:3.733vmin;height:10.667vmin;justify-content:center;width:100%}\n.",[1],"news-container .",[1],"see-more-bottom .",[1],"down-icon.",[1],"data-v-c8230db8{font-weight:400;height:3.2vmin;margin-left:.533vmin;width:3.2vmin}\n.",[1],"news-container .",[1],"error-status.",[1],"data-v-c8230db8{padding-bottom:2.667vmin;padding-top:4vmin}\n",],undefined,{path:"./pages/quote/wzq-lite-mergenews/MergeNews.wxss"});
}$gwx6_XC_62=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_62 || [];
function gz$gwx6_XC_62_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_62_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_62_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_62_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'no-data _div data-v-6aed4866'])
Z([3,'no-data-img _img data-v-6aed4866'])
Z([3,'https://st.gtimg.com/design/cc161019a22c31a146e54b29a21e8abb.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_62_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_62_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_62=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_62=true;
var x=['./pages/quote/wzq-lite-mergenews/NoData.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_62_1()
var a2SB=_n('view')
_rz(z,a2SB,'class',0,e,s,gg)
var t3SB=_mz(z,'image',['class',1,'src',1],[],e,s,gg)
_(a2SB,t3SB)
var e4SB=_n('slot')
_(a2SB,e4SB)
_(r,a2SB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_62";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_62();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/quote/wzq-lite-mergenews/NoData.wxml'] = [$gwx6_XC_62, './pages/quote/wzq-lite-mergenews/NoData.wxml'];else __wxAppCode__['pages/quote/wzq-lite-mergenews/NoData.wxml'] = $gwx6_XC_62( './pages/quote/wzq-lite-mergenews/NoData.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/quote/wzq-lite-mergenews/NoData.wxss'] = setCssToHead([".",[1],"no-data.",[1],"data-v-6aed4866{align-items:center;color:#98a0b3;display:flex;flex-direction:column;font-size:3.733vmin;justify-content:center;line-height:3.733vmin;padding-bottom:16vmin;padding-top:10.667vmin;text-align:center;width:100%}\n.",[1],"no-data .",[1],"no-data-img.",[1],"data-v-6aed4866{height:16vmin;padding-bottom:3.2vmin;width:13.333vmin}\n",],undefined,{path:"./pages/quote/wzq-lite-mergenews/NoData.wxss"});
}$gwx6_XC_63=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_63 || [];
function gz$gwx6_XC_63_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_63_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_63_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_63_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[4],[[5],[[5],[[5],[[5],[[5],[1,'_div']],[1,'data-v-6fc26e9e']],[1,'vue-ref']],[1,'news-item-container']],[[2,'?:'],[[2,'=='],[[7],[3,'index']],[1,0]],[1,'first-item'],[1,'']]]])
Z([3,'news-item-container'])
Z([3,'__e'])
Z([3,'news-item _div data-v-6fc26e9e'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e0']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([[4],[[5],[[5],[[5],[[5],[[5],[1,'_div']],[1,'data-v-6fc26e9e']],[1,'vue-ref']],[1,'content']],[[2,'?:'],[[6],[[7],[3,'item']],[3,'isChinese']],[1,'chinese'],[1,'english']]]])
Z([3,'showContentContainer'])
Z(z[6])
Z([3,'contents _div data-v-6fc26e9e vue-ref'])
Z([3,'showContent'])
Z(z[9])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'type']],[1,3]])
Z([3,'title-mark-bg _span data-v-6fc26e9e'])
Z(z[11])
Z([3,'title-mark icon-ask _span data-v-6fc26e9e'])
Z([a,[[2,'+'],[[2,'+'],[1,''],[[6],[[7],[3,'item']],[3,'title']]],[1,'']]])
Z([[7],[3,'showMore']])
Z([3,'show-more _div data-v-6fc26e9e'])
Z([3,'_span data-v-6fc26e9e'])
Z([3,'...'])
Z(z[11])
Z([3,'sub-content ask-sub-content _div data-v-6fc26e9e'])
Z(z[12])
Z([3,'title-mark icon-answer _span data-v-6fc26e9e'])
Z([a,[[2,'+'],[[2,'+'],[1,''],[[6],[[7],[3,'item']],[3,'summary']]],[1,'']]])
Z([3,'bottom-bar _div data-v-6fc26e9e'])
Z([[4],[[5],[[5],[[5],[[5],[[5],[1,'_div']],[1,'data-v-6fc26e9e']],[1,'mul-tag']],[[2,'&&'],[[2,'==='],[[6],[[7],[3,'item']],[3,'close']],[1,true]],[1,'hideit']]],[[2,'&&'],[[2,'==='],[[6],[[7],[3,'item']],[3,'close']],[1,false]],[1,'showit']]]])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'articletype']],[1,14]])
Z([3,'video-outer _span data-v-6fc26e9e'])
Z([3,'video-icon _img data-v-6fc26e9e'])
Z([3,'https://st.gtimg.com/design/7c04c0a66bbeff07554bee61f63822d1.png'])
Z([3,'直播'])
Z([[2,'||'],[[2,'=='],[[6],[[7],[3,'item']],[3,'articletype']],[1,7]],[[2,'=='],[[6],[[7],[3,'item']],[3,'articletype']],[1,8]]])
Z(z[28])
Z(z[29])
Z([3,'https://st.gtimg.com/design/03723629f3a3847036885d8137d41432.png'])
Z([3,'视频'])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'llm_tag']],[1,1]])
Z([3,'ai-icon _img data-v-6fc26e9e'])
Z([3,'https://st.gtimg.com/design/08fe528f633e549b43cdb6a22fdc55b5.png'])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'importance']],[1,1]])
Z([3,'importance _span data-v-6fc26e9e'])
Z([a,[[2,'?:'],[[6],[[7],[3,'item']],[3,'top_stock']],[1,'置顶'],[1,'重要']]])
Z([[6],[[7],[3,'item']],[3,'typeStr']])
Z([3,'normal _span data-v-6fc26e9e'])
Z([a,[[6],[[7],[3,'item']],[3,'typeStr']]])
Z([[6],[[7],[3,'item']],[3,'src']])
Z(z[44])
Z([a,[[6],[[7],[3,'item']],[3,'src']]])
Z([[6],[[7],[3,'item']],[3,'has_translation']])
Z(z[44])
Z([3,'译'])
Z([3,'left-bottom-content _div data-v-6fc26e9e'])
Z(z[11])
Z(z[2])
Z([3,'iask-content _div data-v-6fc26e9e'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e1']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([a,[[2,'+'],[[2,'+'],[1,''],[[2,'?:'],[[6],[[7],[3,'item']],[3,'close']],[1,'问董秘专区'],[1,'问董秘']]],[1,'']]])
Z([[6],[[7],[3,'item']],[3,'close']])
Z([3,'ask-icon-arrow _i data-v-6fc26e9e'])
Z([[6],[[7],[3,'item']],[3,'nextFlodedNum']])
Z(z[2])
Z([[4],[[5],[[5],[[5],[[5],[[5],[1,'_div']],[1,'data-v-6fc26e9e']],[1,'fold-text']],[[2,'&&'],[[2,'==='],[[6],[[7],[3,'item']],[3,'close']],[1,true]],[1,'showit']]],[[2,'&&'],[[2,'==='],[[6],[[7],[3,'item']],[3,'close']],[1,false]],[1,'hideit']]]])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e2']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([a,[[2,'+'],[[2,'+'],[1,''],[[2,'?:'],[[6],[[7],[3,'item']],[3,'flodedTip']],[[2,'+'],[1,'还有'],[[6],[[7],[3,'item']],[3,'flodedTip']]],[[2,'+'],[[2,'+'],[1,'还有'],[[6],[[7],[3,'item']],[3,'nextFlodedNum']]],[1,'条公告']]]],[1,'']]])
Z([3,'fold-icon _img data-v-6fc26e9e'])
Z([3,'https://st.gtimg.com/design/5f36886ed40dc46d2b20e4adff120ff8.png'])
Z([3,'time _div data-v-6fc26e9e'])
Z([a,[[2,'+'],[[2,'+'],[1,''],[[6],[[7],[3,'item']],[3,'formatTime']]],[1,'']]])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'foldData']],[[2,'>'],[[6],[[6],[[7],[3,'item']],[3,'foldData']],[3,'length']],[1,0]]])
Z([[4],[[5],[[5],[[5],[[5],[1,'_div']],[1,'data-v-6fc26e9e']],[1,'item-group']],[[2,'?:'],[[6],[[7],[3,'item']],[3,'close']],[1,'close'],[1,'open']]]])
Z([[2,'+'],[[2,'+'],[1,'max-height:'],[[2,'?:'],[[6],[[7],[3,'item']],[3,'close']],[1,0],[[2,'+'],[[2,'*'],[[6],[[7],[3,'item']],[3,'nextFlodedNum']],[1,180]],[1,'px']]]],[1,';']])
Z([[4],[[5],[[5],[[5],[[5],[1,'_ul']],[1,'data-v-6fc26e9e']],[1,'item-container']],[[2,'?:'],[[6],[[7],[3,'item']],[3,'close']],[1,'up'],[1,'down']]]])
Z([3,'itIndex'])
Z([3,'it'])
Z([[6],[[7],[3,'item']],[3,'foldData']])
Z([3,'id'])
Z(z[2])
Z([3,'news-item _li data-v-6fc26e9e'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e3']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([[8],'it',[[7],[3,'it']]])
Z([[4],[[5],[[5],[[5],[[5],[1,'_div']],[1,'data-v-6fc26e9e']],[1,'content']],[[2,'?:'],[[6],[[7],[3,'item']],[3,'isChinese']],[1,'chinese'],[1,'english']]]])
Z(z[11])
Z(z[12])
Z(z[11])
Z(z[14])
Z([a,[[2,'+'],[[2,'+'],[1,''],[[6],[[7],[3,'it']],[3,'title']]],[1,'']]])
Z(z[11])
Z(z[21])
Z(z[12])
Z(z[23])
Z([a,[[2,'+'],[[2,'+'],[1,''],[[6],[[7],[3,'it']],[3,'summary']]],[1,'']]])
Z(z[25])
Z([[4],[[5],[[5],[[5],[[5],[[5],[1,'mul-tag']],[1,'_div']],[1,'data-v-6fc26e9e']],[1,'mul-tag']],[[2,'?:'],[[2,'==='],[[7],[3,'itIndex']],[[2,'-'],[[6],[[7],[3,'item']],[3,'nextFlodedNum']],[1,1]]],[1,'hideit'],[1,'showit']]]])
Z(z[27])
Z(z[28])
Z(z[29])
Z(z[30])
Z(z[31])
Z(z[32])
Z(z[28])
Z(z[29])
Z(z[35])
Z(z[36])
Z([[2,'=='],[[6],[[7],[3,'it']],[3,'importance']],[1,1]])
Z(z[41])
Z([3,'重要'])
Z([[6],[[7],[3,'it']],[3,'typeStr']])
Z(z[44])
Z([a,[[6],[[7],[3,'it']],[3,'typeStr']]])
Z([[6],[[7],[3,'it']],[3,'src']])
Z(z[44])
Z([a,[[6],[[7],[3,'it']],[3,'src']]])
Z([[6],[[7],[3,'it']],[3,'has_translation']])
Z(z[44])
Z(z[51])
Z(z[52])
Z(z[11])
Z(z[2])
Z(z[55])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e4']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([a,[[2,'+'],[[2,'+'],[1,''],[[2,'?:'],[[2,'==='],[[7],[3,'itIndex']],[[2,'-'],[[6],[[7],[3,'item']],[3,'nextFlodedNum']],[1,1]]],[1,'问董秘专区'],[1,'问董秘']]],[1,'']]])
Z([[2,'==='],[[7],[3,'itIndex']],[[2,'-'],[[6],[[7],[3,'item']],[3,'nextFlodedNum']],[1,1]]])
Z(z[59])
Z(z[122])
Z(z[2])
Z([[4],[[5],[[5],[[5],[[5],[[5],[1,'_div']],[1,'data-v-6fc26e9e']],[1,'fold-text']],[[2,'&&'],[[2,'==='],[[6],[[7],[3,'item']],[3,'close']],[1,false]],[1,'showit']]],[[2,'&&'],[[2,'==='],[[6],[[7],[3,'item']],[3,'close']],[1,true]],[1,'hideit']]]])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e5']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([a,[[2,'+'],[[2,'+'],[1,''],[[2,'?:'],[[6],[[7],[3,'item']],[3,'flodedTip']],[[2,'+'],[1,'收起'],[[6],[[7],[3,'item']],[3,'flodedTip']]],[[2,'+'],[[2,'+'],[1,'收起'],[[6],[[7],[3,'item']],[3,'nextFlodedNum']]],[1,'条公告']]]],[1,'']]])
Z(z[65])
Z([3,'https://st.gtimg.com/design/e4c040caf4dd1a1e6609d833e1867a1a.png'])
Z(z[67])
Z([a,[[2,'+'],[[2,'+'],[1,''],[[6],[[7],[3,'it']],[3,'formatTime']]],[1,'']]])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_63_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_63_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_63=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_63=true;
var x=['./pages/quote/wzq-lite-mergenews/components/NewsItem.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_63_1()
var o6SB=_mz(z,'view',['class',0,'data-ref',1],[],e,s,gg)
var o8SB=_mz(z,'view',['catchtap',2,'class',1,'data-event-opts',2],[],e,s,gg)
var c0SB=_mz(z,'view',['class',5,'data-ref',1,'id',2],[],e,s,gg)
var oBTB=_mz(z,'view',['class',8,'data-ref',1,'id',2],[],e,s,gg)
var cCTB=_v()
_(oBTB,cCTB)
if(_oz(z,11,e,s,gg)){cCTB.wxVkey=1
var lETB=_n('label')
_rz(z,lETB,'class',12,e,s,gg)
_(cCTB,lETB)
}
var oDTB=_v()
_(oBTB,oDTB)
if(_oz(z,13,e,s,gg)){oDTB.wxVkey=1
var aFTB=_n('label')
_rz(z,aFTB,'class',14,e,s,gg)
_(oDTB,aFTB)
}
var tGTB=_oz(z,15,e,s,gg)
_(oBTB,tGTB)
cCTB.wxXCkey=1
oDTB.wxXCkey=1
_(c0SB,oBTB)
var hATB=_v()
_(c0SB,hATB)
if(_oz(z,16,e,s,gg)){hATB.wxVkey=1
var eHTB=_n('view')
_rz(z,eHTB,'class',17,e,s,gg)
var bITB=_n('label')
_rz(z,bITB,'class',18,e,s,gg)
var oJTB=_oz(z,19,e,s,gg)
_(bITB,oJTB)
_(eHTB,bITB)
_(hATB,eHTB)
}
hATB.wxXCkey=1
_(o8SB,c0SB)
var f9SB=_v()
_(o8SB,f9SB)
if(_oz(z,20,e,s,gg)){f9SB.wxVkey=1
var xKTB=_n('view')
_rz(z,xKTB,'class',21,e,s,gg)
var oLTB=_n('label')
_rz(z,oLTB,'class',22,e,s,gg)
_(xKTB,oLTB)
var fMTB=_n('label')
_rz(z,fMTB,'class',23,e,s,gg)
_(xKTB,fMTB)
var cNTB=_oz(z,24,e,s,gg)
_(xKTB,cNTB)
_(f9SB,xKTB)
}
var hOTB=_n('view')
_rz(z,hOTB,'class',25,e,s,gg)
var oPTB=_n('view')
_rz(z,oPTB,'class',26,e,s,gg)
var cQTB=_v()
_(oPTB,cQTB)
if(_oz(z,27,e,s,gg)){cQTB.wxVkey=1
var bWTB=_n('label')
_rz(z,bWTB,'class',28,e,s,gg)
var oXTB=_mz(z,'image',['class',29,'src',1],[],e,s,gg)
_(bWTB,oXTB)
var xYTB=_oz(z,31,e,s,gg)
_(bWTB,xYTB)
_(cQTB,bWTB)
}
var oRTB=_v()
_(oPTB,oRTB)
if(_oz(z,32,e,s,gg)){oRTB.wxVkey=1
var oZTB=_n('label')
_rz(z,oZTB,'class',33,e,s,gg)
var f1TB=_mz(z,'image',['class',34,'src',1],[],e,s,gg)
_(oZTB,f1TB)
var c2TB=_oz(z,36,e,s,gg)
_(oZTB,c2TB)
_(oRTB,oZTB)
}
var lSTB=_v()
_(oPTB,lSTB)
if(_oz(z,37,e,s,gg)){lSTB.wxVkey=1
var h3TB=_mz(z,'image',['class',38,'src',1],[],e,s,gg)
_(lSTB,h3TB)
}
else{lSTB.wxVkey=2
var o4TB=_v()
_(lSTB,o4TB)
if(_oz(z,40,e,s,gg)){o4TB.wxVkey=1
var c5TB=_n('label')
_rz(z,c5TB,'class',41,e,s,gg)
var o6TB=_oz(z,42,e,s,gg)
_(c5TB,o6TB)
_(o4TB,c5TB)
}
o4TB.wxXCkey=1
}
var aTTB=_v()
_(oPTB,aTTB)
if(_oz(z,43,e,s,gg)){aTTB.wxVkey=1
var l7TB=_n('label')
_rz(z,l7TB,'class',44,e,s,gg)
var a8TB=_oz(z,45,e,s,gg)
_(l7TB,a8TB)
_(aTTB,l7TB)
}
var tUTB=_v()
_(oPTB,tUTB)
if(_oz(z,46,e,s,gg)){tUTB.wxVkey=1
var t9TB=_n('label')
_rz(z,t9TB,'class',47,e,s,gg)
var e0TB=_oz(z,48,e,s,gg)
_(t9TB,e0TB)
_(tUTB,t9TB)
}
var eVTB=_v()
_(oPTB,eVTB)
if(_oz(z,49,e,s,gg)){eVTB.wxVkey=1
var bAUB=_n('label')
_rz(z,bAUB,'class',50,e,s,gg)
var oBUB=_oz(z,51,e,s,gg)
_(bAUB,oBUB)
_(eVTB,bAUB)
}
cQTB.wxXCkey=1
oRTB.wxXCkey=1
lSTB.wxXCkey=1
aTTB.wxXCkey=1
tUTB.wxXCkey=1
eVTB.wxXCkey=1
_(hOTB,oPTB)
var xCUB=_n('view')
_rz(z,xCUB,'class',52,e,s,gg)
var oDUB=_v()
_(xCUB,oDUB)
if(_oz(z,53,e,s,gg)){oDUB.wxVkey=1
var cFUB=_mz(z,'view',['catchtap',54,'class',1,'data-event-opts',2],[],e,s,gg)
var oHUB=_oz(z,57,e,s,gg)
_(cFUB,oHUB)
var hGUB=_v()
_(cFUB,hGUB)
if(_oz(z,58,e,s,gg)){hGUB.wxVkey=1
var cIUB=_n('view')
_rz(z,cIUB,'class',59,e,s,gg)
_(hGUB,cIUB)
}
hGUB.wxXCkey=1
_(oDUB,cFUB)
}
var fEUB=_v()
_(xCUB,fEUB)
if(_oz(z,60,e,s,gg)){fEUB.wxVkey=1
var oJUB=_mz(z,'view',['catchtap',61,'class',1,'data-event-opts',2],[],e,s,gg)
var lKUB=_oz(z,64,e,s,gg)
_(oJUB,lKUB)
var aLUB=_mz(z,'image',['class',65,'src',1],[],e,s,gg)
_(oJUB,aLUB)
_(fEUB,oJUB)
}
oDUB.wxXCkey=1
fEUB.wxXCkey=1
_(hOTB,xCUB)
var tMUB=_n('view')
_rz(z,tMUB,'class',67,e,s,gg)
var eNUB=_oz(z,68,e,s,gg)
_(tMUB,eNUB)
_(hOTB,tMUB)
_(o8SB,hOTB)
f9SB.wxXCkey=1
_(o6SB,o8SB)
var x7SB=_v()
_(o6SB,x7SB)
if(_oz(z,69,e,s,gg)){x7SB.wxVkey=1
var bOUB=_mz(z,'view',['class',70,'style',1],[],e,s,gg)
var oPUB=_n('view')
_rz(z,oPUB,'class',72,e,s,gg)
var xQUB=_v()
_(oPUB,xQUB)
var oRUB=function(cTUB,fSUB,hUUB,gg){
var cWUB=_mz(z,'view',['catchtap',77,'class',1,'data-event-opts',2,'data-event-params',3],[],cTUB,fSUB,gg)
var lYUB=_n('view')
_rz(z,lYUB,'class',81,cTUB,fSUB,gg)
var aZUB=_v()
_(lYUB,aZUB)
if(_oz(z,82,cTUB,fSUB,gg)){aZUB.wxVkey=1
var e2UB=_n('label')
_rz(z,e2UB,'class',83,cTUB,fSUB,gg)
_(aZUB,e2UB)
}
var t1UB=_v()
_(lYUB,t1UB)
if(_oz(z,84,cTUB,fSUB,gg)){t1UB.wxVkey=1
var b3UB=_n('label')
_rz(z,b3UB,'class',85,cTUB,fSUB,gg)
_(t1UB,b3UB)
}
var o4UB=_oz(z,86,cTUB,fSUB,gg)
_(lYUB,o4UB)
aZUB.wxXCkey=1
t1UB.wxXCkey=1
_(cWUB,lYUB)
var oXUB=_v()
_(cWUB,oXUB)
if(_oz(z,87,cTUB,fSUB,gg)){oXUB.wxVkey=1
var x5UB=_n('view')
_rz(z,x5UB,'class',88,cTUB,fSUB,gg)
var o6UB=_n('label')
_rz(z,o6UB,'class',89,cTUB,fSUB,gg)
_(x5UB,o6UB)
var f7UB=_n('label')
_rz(z,f7UB,'class',90,cTUB,fSUB,gg)
_(x5UB,f7UB)
var c8UB=_oz(z,91,cTUB,fSUB,gg)
_(x5UB,c8UB)
_(oXUB,x5UB)
}
var h9UB=_n('view')
_rz(z,h9UB,'class',92,cTUB,fSUB,gg)
var o0UB=_n('view')
_rz(z,o0UB,'class',93,cTUB,fSUB,gg)
var cAVB=_v()
_(o0UB,cAVB)
if(_oz(z,94,cTUB,fSUB,gg)){cAVB.wxVkey=1
var bGVB=_n('label')
_rz(z,bGVB,'class',95,cTUB,fSUB,gg)
var oHVB=_mz(z,'image',['class',96,'src',1],[],cTUB,fSUB,gg)
_(bGVB,oHVB)
var xIVB=_oz(z,98,cTUB,fSUB,gg)
_(bGVB,xIVB)
_(cAVB,bGVB)
}
var oBVB=_v()
_(o0UB,oBVB)
if(_oz(z,99,cTUB,fSUB,gg)){oBVB.wxVkey=1
var oJVB=_n('label')
_rz(z,oJVB,'class',100,cTUB,fSUB,gg)
var fKVB=_mz(z,'image',['class',101,'src',1],[],cTUB,fSUB,gg)
_(oJVB,fKVB)
var cLVB=_oz(z,103,cTUB,fSUB,gg)
_(oJVB,cLVB)
_(oBVB,oJVB)
}
var lCVB=_v()
_(o0UB,lCVB)
if(_oz(z,104,cTUB,fSUB,gg)){lCVB.wxVkey=1
var hMVB=_n('label')
_rz(z,hMVB,'class',105,cTUB,fSUB,gg)
var oNVB=_oz(z,106,cTUB,fSUB,gg)
_(hMVB,oNVB)
_(lCVB,hMVB)
}
var aDVB=_v()
_(o0UB,aDVB)
if(_oz(z,107,cTUB,fSUB,gg)){aDVB.wxVkey=1
var cOVB=_n('label')
_rz(z,cOVB,'class',108,cTUB,fSUB,gg)
var oPVB=_oz(z,109,cTUB,fSUB,gg)
_(cOVB,oPVB)
_(aDVB,cOVB)
}
var tEVB=_v()
_(o0UB,tEVB)
if(_oz(z,110,cTUB,fSUB,gg)){tEVB.wxVkey=1
var lQVB=_n('label')
_rz(z,lQVB,'class',111,cTUB,fSUB,gg)
var aRVB=_oz(z,112,cTUB,fSUB,gg)
_(lQVB,aRVB)
_(tEVB,lQVB)
}
var eFVB=_v()
_(o0UB,eFVB)
if(_oz(z,113,cTUB,fSUB,gg)){eFVB.wxVkey=1
var tSVB=_n('label')
_rz(z,tSVB,'class',114,cTUB,fSUB,gg)
var eTVB=_oz(z,115,cTUB,fSUB,gg)
_(tSVB,eTVB)
_(eFVB,tSVB)
}
cAVB.wxXCkey=1
oBVB.wxXCkey=1
lCVB.wxXCkey=1
aDVB.wxXCkey=1
tEVB.wxXCkey=1
eFVB.wxXCkey=1
_(h9UB,o0UB)
var bUVB=_n('view')
_rz(z,bUVB,'class',116,cTUB,fSUB,gg)
var oVVB=_v()
_(bUVB,oVVB)
if(_oz(z,117,cTUB,fSUB,gg)){oVVB.wxVkey=1
var oXVB=_mz(z,'view',['catchtap',118,'class',1,'data-event-opts',2],[],cTUB,fSUB,gg)
var cZVB=_oz(z,121,cTUB,fSUB,gg)
_(oXVB,cZVB)
var fYVB=_v()
_(oXVB,fYVB)
if(_oz(z,122,cTUB,fSUB,gg)){fYVB.wxVkey=1
var h1VB=_n('view')
_rz(z,h1VB,'class',123,cTUB,fSUB,gg)
_(fYVB,h1VB)
}
fYVB.wxXCkey=1
_(oVVB,oXVB)
}
var xWVB=_v()
_(bUVB,xWVB)
if(_oz(z,124,cTUB,fSUB,gg)){xWVB.wxVkey=1
var o2VB=_mz(z,'view',['catchtap',125,'class',1,'data-event-opts',2],[],cTUB,fSUB,gg)
var c3VB=_oz(z,128,cTUB,fSUB,gg)
_(o2VB,c3VB)
var o4VB=_mz(z,'image',['class',129,'src',1],[],cTUB,fSUB,gg)
_(o2VB,o4VB)
_(xWVB,o2VB)
}
oVVB.wxXCkey=1
xWVB.wxXCkey=1
_(h9UB,bUVB)
var l5VB=_n('view')
_rz(z,l5VB,'class',131,cTUB,fSUB,gg)
var a6VB=_oz(z,132,cTUB,fSUB,gg)
_(l5VB,a6VB)
_(h9UB,l5VB)
_(cWUB,h9UB)
oXUB.wxXCkey=1
_(hUUB,cWUB)
return hUUB
}
xQUB.wxXCkey=2
_2z(z,75,oRUB,e,s,gg,xQUB,'it','itIndex','id')
_(bOUB,oPUB)
_(x7SB,bOUB)
}
x7SB.wxXCkey=1
_(r,o6SB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_63";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_63();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/quote/wzq-lite-mergenews/components/NewsItem.wxml'] = [$gwx6_XC_63, './pages/quote/wzq-lite-mergenews/components/NewsItem.wxml'];else __wxAppCode__['pages/quote/wzq-lite-mergenews/components/NewsItem.wxml'] = $gwx6_XC_63( './pages/quote/wzq-lite-mergenews/components/NewsItem.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/quote/wzq-lite-mergenews/components/NewsItem.wxss'] = setCssToHead([".",[1],"news-item-container.",[1],"first-item .",[1],"news-item.",[1],"data-v-6fc26e9e{padding-top:1.333vmin}\n.",[1],"news-item-container .",[1],"news-item.",[1],"data-v-6fc26e9e{border-bottom:.133vmin solid var(--border-light);padding-top:3.2vmin;width:100%}\n.",[1],"news-item-container .",[1],"news-item .",[1],"content.",[1],"data-v-6fc26e9e{color:var(--color-heavygray);font-size:4.267vmin;line-height:6.4vmin;max-height:12.8vmin;overflow:hidden;position:relative;width:100%}\n.",[1],"news-item-container .",[1],"news-item .",[1],"content.",[1],"chinese.",[1],"data-v-6fc26e9e{text-align:justify}\n.",[1],"news-item-container .",[1],"news-item .",[1],"content.",[1],"english.",[1],"data-v-6fc26e9e{text-align:left}\n.",[1],"news-item-container .",[1],"news-item .",[1],"content .",[1],"show-more.",[1],"data-v-6fc26e9e{align-items:flex-end;display:flex;flex-direction:column;height:12.8vmin;justify-content:flex-end;position:absolute;right:0;top:0;width:5.333vmin}\n.",[1],"news-item-container .",[1],"news-item .",[1],"content .",[1],"show-more .",[1],"_span.",[1],"data-v-6fc26e9e,.",[1],"news-item-container .",[1],"news-item .",[1],"content .",[1],"show-more wx-span.",[1],"data-v-6fc26e9e{background-color:#fff;padding-left:.533vmin}\n.",[1],"news-item-container .",[1],"news-item .",[1],"title-mark-bg.",[1],"data-v-6fc26e9e,.",[1],"news-item-container .",[1],"news-item .",[1],"title-mark.",[1],"data-v-6fc26e9e{border-radius:.533vmin;display:inline-block;font-size:3.2vmin;height:4.533vmin;line-height:4.533vmin;margin-right:.533vmin;width:4.533vmin}\n.",[1],"news-item-container .",[1],"news-item .",[1],"title-mark.",[1],"data-v-6fc26e9e{background-position:50%;background-repeat:no-repeat;background-size:100%;left:0;position:absolute;top:.667vmin}\n.",[1],"news-item-container .",[1],"news-item .",[1],"title-mark.",[1],"icon-ask.",[1],"data-v-6fc26e9e{background-image:url(https://st.gtimg.com/design/4e36d06b5bdf49f6bb24bf4b8ac01648.png)}\n.",[1],"news-item-container .",[1],"news-item .",[1],"title-mark.",[1],"icon-answer.",[1],"data-v-6fc26e9e{background-image:url(https://st.gtimg.com/design/57e560e86ddf14143063df330893e009.png)}\n.",[1],"news-item-container .",[1],"news-item .",[1],"ask-sub-content.",[1],"data-v-6fc26e9e{-webkit-line-clamp:2;-webkit-box-orient:vertical;color:var(--color-lightgray-1);display:-webkit-box;font-size:4.267vmin;line-height:6.4vmin;margin-top:1.333vmin;overflow:hidden;position:relative;text-overflow:ellipsis}\n.",[1],"news-item-container .",[1],"news-item .",[1],"bottom-bar.",[1],"data-v-6fc26e9e{align-items:center;box-sizing:border-box;display:flex;font-size:3.2vmin;height:9.333vmin;justify-content:space-between;position:relative}\n.",[1],"news-item-container .",[1],"news-item .",[1],"bottom-bar .",[1],"left-bottom-content.",[1],"data-v-6fc26e9e{align-items:center;display:flex;justify-content:flex-start;left:0;position:absolute}\n.",[1],"news-item-container .",[1],"news-item .",[1],"bottom-bar .",[1],"left-bottom-content .",[1],"iask-content.",[1],"data-v-6fc26e9e{align-content:center;align-items:center;color:var(--color-red);display:flex;height:4.533vmin;justify-content:flex-start;line-height:4.533vmin;margin-right:1.6vmin}\n.",[1],"news-item-container .",[1],"news-item .",[1],"bottom-bar .",[1],"left-bottom-content .",[1],"iask-content .",[1],"ask-icon-arrow.",[1],"data-v-6fc26e9e{background-image:url(https://st.gtimg.com/design/91234a9a83427ad137720e5ed9704362.png);background-position:50%;background-repeat:no-repeat;background-size:100%;border-radius:.533vmin;display:block;height:2.933vmin;margin-left:1.067vmin;width:2.933vmin}\n.",[1],"news-item-container .",[1],"news-item .",[1],"bottom-bar .",[1],"fold-text.",[1],"data-v-6fc26e9e{align-items:center;background:#f5f6fa;border-radius:.533vmin;box-sizing:border-box;color:var(--color-lightgray-1);display:flex;font-size:3.2vmin;height:6.4vmin;justify-content:center;padding:.933vmin 2.133vmin}\n.",[1],"news-item-container .",[1],"news-item .",[1],"bottom-bar .",[1],"fold-text .",[1],"fold-icon.",[1],"data-v-6fc26e9e{height:3.2vmin;margin-left:1.067vmin;width:3.2vmin}\n.",[1],"news-item-container .",[1],"news-item .",[1],"bottom-bar .",[1],"mul-tag.",[1],"data-v-6fc26e9e{align-items:center;display:flex;height:4.8vmin;justify-content:flex-start}\n.",[1],"news-item-container .",[1],"news-item .",[1],"bottom-bar .",[1],"mul-tag .",[1],"importance.",[1],"data-v-6fc26e9e{color:var(--color-red);margin-right:1.6vmin}\n.",[1],"news-item-container .",[1],"news-item .",[1],"bottom-bar .",[1],"mul-tag .",[1],"normal.",[1],"data-v-6fc26e9e{color:var(--color-lightgray-2);margin-right:1.6vmin}\n.",[1],"news-item-container .",[1],"news-item .",[1],"bottom-bar .",[1],"mul-tag .",[1],"video-outer.",[1],"data-v-6fc26e9e{align-items:center;color:var(--color-blue);display:flex;margin-right:1.6vmin}\n.",[1],"news-item-container .",[1],"news-item .",[1],"bottom-bar .",[1],"mul-tag .",[1],"video-outer .",[1],"video-icon.",[1],"data-v-6fc26e9e{height:3.2vmin;margin-right:1.067vmin;margin-top:-.067vmin;width:3.2vmin}\n.",[1],"news-item-container .",[1],"news-item .",[1],"bottom-bar .",[1],"mul-tag .",[1],"ai-icon.",[1],"data-v-6fc26e9e{height:3.733vmin;margin-right:1.067vmin;width:7.867vmin}\n.",[1],"news-item-container .",[1],"news-item .",[1],"bottom-bar .",[1],"showit.",[1],"data-v-6fc26e9e{animation:showa-data-v-6fc26e9e .45s ease-in;opacity:1}\n@keyframes showa-data-v-6fc26e9e{0%{opacity:0}\n100%{opacity:1}\n}.",[1],"news-item-container .",[1],"news-item .",[1],"bottom-bar .",[1],"hideit.",[1],"data-v-6fc26e9e{animation:hidea-data-v-6fc26e9e .45s ease-in;opacity:0}\n@keyframes hidea-data-v-6fc26e9e{0%{opacity:1}\n100%{opacity:0}\n}.",[1],"news-item-container .",[1],"news-item .",[1],"bottom-bar .",[1],"time.",[1],"data-v-6fc26e9e{color:var(--color-lightgray-2)}\n.",[1],"news-item-container .",[1],"item-group.",[1],"data-v-6fc26e9e{box-sizing:border-box;max-height:0;opacity:0;overflow:hidden;transition:all .45s linear}\n.",[1],"news-item-container .",[1],"item-group.",[1],"close.",[1],"data-v-6fc26e9e{opacity:0;transition-timing-function:ease-out}\n.",[1],"news-item-container .",[1],"item-group.",[1],"open.",[1],"data-v-6fc26e9e{opacity:1;transition-timing-function:ease-in}\n.",[1],"news-item-container .",[1],"item-group .",[1],"item-container.",[1],"data-v-6fc26e9e{transition:transform .45s linear}\n.",[1],"news-item-container .",[1],"item-group .",[1],"item-container.",[1],"up.",[1],"data-v-6fc26e9e{transform:translateY(-100%);transition-timing-function:ease-out}\n.",[1],"news-item-container .",[1],"item-group .",[1],"item-container.",[1],"down.",[1],"data-v-6fc26e9e{transform:translateY(0);transition-timing-function:ease-in}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/quote/wzq-lite-mergenews/components/NewsItem.wxss:1:906)",{path:"./pages/quote/wzq-lite-mergenews/components/NewsItem.wxss"});
}$gwx6_XC_64=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_64 || [];
function gz$gwx6_XC_64_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_64_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_64_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_64_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'hasData']])
Z([3,'__e'])
Z([[4],[[5],[[5],[[5],[[5],[1,'fundContainer']],[1,'_div']],[1,'data-v-3b709d34']],[[2,'?:'],[[7],[3,'dataStatus']],[1,'no-padding'],[1,'']]]])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e0']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([[2,'!'],[[7],[3,'dataStatus']]])
Z([3,'fund-title _div data-v-3b709d34'])
Z([3,'value _div data-v-3b709d34'])
Z([[2,'+'],[[2,'+'],[1,'color:'],[[7],[3,'fundColor']]],[1,';']])
Z([a,[[2,'+'],[[2,'+'],[1,''],[[7],[3,'inflowText']]],[1,'']]])
Z([3,'text _div data-v-3b709d34'])
Z([3,'主力资金净流入'])
Z([3,'funds-pie-chart-new _div data-v-3b709d34'])
Z([[7],[3,'circleStyle']])
Z([3,'fund-side-list _ul data-v-3b709d34'])
Z([3,'list-item _li data-v-3b709d34'])
Z([3,'color-tag _div data-v-3b709d34'])
Z([3,'tag-item _span data-v-3b709d34'])
Z([3,'background:#E63535;'])
Z(z[16])
Z([3,'background:#1CAA3C;'])
Z([3,'fund-text _span data-v-3b709d34'])
Z([3,'主力占比'])
Z([3,'fund-rate _span data-v-3b709d34'])
Z([a,[[2,'?:'],[[6],[[7],[3,'persentVal']],[3,'main']],[[2,'+'],[[6],[[7],[3,'persentVal']],[3,'main']],[1,'%']],[1,'-']]])
Z(z[14])
Z(z[15])
Z(z[16])
Z([3,'background:#EF8080;'])
Z(z[16])
Z([3,'background:#79CD8C;'])
Z(z[20])
Z([3,'散户占比'])
Z(z[22])
Z([a,[[2,'?:'],[[6],[[7],[3,'persentVal']],[3,'retail']],[[2,'+'],[[6],[[7],[3,'persentVal']],[3,'retail']],[1,'%']],[1,'-']]])
Z([3,'status-wrapper _div data-v-3b709d34'])
Z([3,'__l'])
Z(z[1])
Z([3,'st-status data-v-3b709d34'])
Z([[4],[[5],[[4],[[5],[[5],[1,'^handleError']],[[4],[[5],[[4],[[5],[1,'retryData']]]]]]]]])
Z([1,false])
Z([[7],[3,'dataStatus']])
Z([3,'2d7d509c-1'])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_64_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_64_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_64=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_64=true;
var x=['./pages/quote/wzq-lite-smallfund/Index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_64_1()
var e8VB=_v()
_(r,e8VB)
if(_oz(z,0,e,s,gg)){e8VB.wxVkey=1
var b9VB=_mz(z,'view',['catchtap',1,'class',1,'data-event-opts',2],[],e,s,gg)
var o0VB=_v()
_(b9VB,o0VB)
if(_oz(z,4,e,s,gg)){o0VB.wxVkey=1
var xAWB=_n('view')
_rz(z,xAWB,'class',5,e,s,gg)
var oBWB=_mz(z,'view',['class',6,'style',1],[],e,s,gg)
var fCWB=_oz(z,8,e,s,gg)
_(oBWB,fCWB)
_(xAWB,oBWB)
var cDWB=_n('view')
_rz(z,cDWB,'class',9,e,s,gg)
var hEWB=_oz(z,10,e,s,gg)
_(cDWB,hEWB)
_(xAWB,cDWB)
_(o0VB,xAWB)
var oFWB=_mz(z,'view',['class',11,'style',1],[],e,s,gg)
_(o0VB,oFWB)
var cGWB=_n('view')
_rz(z,cGWB,'class',13,e,s,gg)
var oHWB=_n('view')
_rz(z,oHWB,'class',14,e,s,gg)
var lIWB=_n('view')
_rz(z,lIWB,'class',15,e,s,gg)
var aJWB=_mz(z,'label',['class',16,'style',1],[],e,s,gg)
_(lIWB,aJWB)
var tKWB=_mz(z,'label',['class',18,'style',1],[],e,s,gg)
_(lIWB,tKWB)
_(oHWB,lIWB)
var eLWB=_n('label')
_rz(z,eLWB,'class',20,e,s,gg)
var bMWB=_oz(z,21,e,s,gg)
_(eLWB,bMWB)
_(oHWB,eLWB)
var oNWB=_n('label')
_rz(z,oNWB,'class',22,e,s,gg)
var xOWB=_oz(z,23,e,s,gg)
_(oNWB,xOWB)
_(oHWB,oNWB)
_(cGWB,oHWB)
var oPWB=_n('view')
_rz(z,oPWB,'class',24,e,s,gg)
var fQWB=_n('view')
_rz(z,fQWB,'class',25,e,s,gg)
var cRWB=_mz(z,'label',['class',26,'style',1],[],e,s,gg)
_(fQWB,cRWB)
var hSWB=_mz(z,'label',['class',28,'style',1],[],e,s,gg)
_(fQWB,hSWB)
_(oPWB,fQWB)
var oTWB=_n('label')
_rz(z,oTWB,'class',30,e,s,gg)
var cUWB=_oz(z,31,e,s,gg)
_(oTWB,cUWB)
_(oPWB,oTWB)
var oVWB=_n('label')
_rz(z,oVWB,'class',32,e,s,gg)
var lWWB=_oz(z,33,e,s,gg)
_(oVWB,lWWB)
_(oPWB,oVWB)
_(cGWB,oPWB)
_(o0VB,cGWB)
}
else{o0VB.wxVkey=2
var aXWB=_n('view')
_rz(z,aXWB,'class',34,e,s,gg)
var tYWB=_mz(z,'error-status',['bind:__l',35,'bind:handleError',1,'class',2,'data-event-opts',3,'showErrorImg',4,'type',5,'vueId',6],[],e,s,gg)
_(aXWB,tYWB)
_(o0VB,aXWB)
}
o0VB.wxXCkey=1
o0VB.wxXCkey=3
_(e8VB,b9VB)
}
e8VB.wxXCkey=1
e8VB.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_64";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_64();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/quote/wzq-lite-smallfund/Index.wxml'] = [$gwx6_XC_64, './pages/quote/wzq-lite-smallfund/Index.wxml'];else __wxAppCode__['pages/quote/wzq-lite-smallfund/Index.wxml'] = $gwx6_XC_64( './pages/quote/wzq-lite-smallfund/Index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/quote/wzq-lite-smallfund/Index.wxss'] = setCssToHead([".",[1],"fundContainer.",[1],"data-v-3b709d34{align-items:center;background:var(--fill-2);border-radius:2.133vmin;box-sizing:border-box;display:flex;height:18.133vmin;justify-content:space-between;margin:3.2vmin 3.2vmin 0;padding:0 3.2vmin}\n.",[1],"fundContainer.",[1],"no-padding.",[1],"data-v-3b709d34{padding:0}\n.",[1],"fundContainer .",[1],"fund-title.",[1],"data-v-3b709d34{box-sizing:border-box;height:18.133vmin;padding-bottom:3.2vmin;padding-top:3.2vmin;width:27.467vmin}\n.",[1],"fundContainer .",[1],"fund-title .",[1],"value.",[1],"data-v-3b709d34{font-size:4.8vmin;font-weight:500;height:6.667vmin;line-height:6.667vmin}\n.",[1],"fundContainer .",[1],"fund-title .",[1],"text.",[1],"data-v-3b709d34{align-items:center;color:var(--color-lightgray-1);display:flex;font-size:3.2vmin;height:4.533vmin;justify-content:flex-start;line-height:4.533vmin;margin-top:.533vmin}\n.",[1],"fundContainer .",[1],"fund-title .",[1],"text .",[1],"icon-i.",[1],"data-v-3b709d34{height:3.467vmin;margin-left:.8vmin;width:3.467vmin}\n.",[1],"fundContainer .",[1],"funds-pie-chart.",[1],"data-v-3b709d34{align-items:center;box-sizing:border-box;display:flex;height:18.133vmin;justify-content:center;width:30.667vmin}\n.",[1],"fundContainer .",[1],"funds-pie-chart-new.",[1],"data-v-3b709d34{backface-visibility:hidden;border-radius:50%;height:13.067vmin;-webkit-mask:radial-gradient(transparent,transparent 4.267vmin,#000 0,#000 8.533vmin,#000 100%);mask:radial-gradient(transparent,transparent 4.267vmin,#000 0,#000 8.533vmin,#000 100%);width:13.067vmin}\n.",[1],"fundContainer .",[1],"fund-side-list.",[1],"data-v-3b709d34{align-items:center;box-sizing:border-box;display:flex;flex-direction:column;flex-wrap:wrap;height:18.133vmin;justify-content:center;width:27.867vmin}\n.",[1],"fundContainer .",[1],"fund-side-list .",[1],"list-item.",[1],"data-v-3b709d34{align-items:center;color:var(--color-lightgray-1);display:flex;font-size:3.2vmin;height:4.533vmin;justify-content:space-between;margin-bottom:1.6vmin;width:100%}\n.",[1],"fundContainer .",[1],"fund-side-list .",[1],"list-item .",[1],"color-tag.",[1],"data-v-3b709d34{align-items:center;display:flex;justify-content:center}\n.",[1],"fundContainer .",[1],"fund-side-list .",[1],"list-item .",[1],"color-tag .",[1],"tag-item.",[1],"data-v-3b709d34{display:inline-block;height:.8vmin;margin-right:.267vmin;width:1.067vmin}\n.",[1],"fundContainer .",[1],"fund-side-list .",[1],"list-item .",[1],"color-tag .",[1],"tag-item.",[1],"data-v-3b709d34:last-child{margin-right:0}\n.",[1],"fundContainer .",[1],"fund-side-list .",[1],"list-item .",[1],"fund-text.",[1],"data-v-3b709d34{flex:1;font-size:3.2vmin;margin-left:1.6vmin;text-align:left}\n.",[1],"fundContainer .",[1],"fund-side-list .",[1],"list-item .",[1],"fund-rate.",[1],"data-v-3b709d34{color:var(--color-midgray-1);font-size:3.2vmin;font-weight:500}\n.",[1],"fundContainer .",[1],"fund-side-list .",[1],"list-item.",[1],"data-v-3b709d34:last-child{margin-bottom:0}\n.",[1],"fundContainer .",[1],"status-wrapper.",[1],"data-v-3b709d34{height:100%;width:100%}\n",],undefined,{path:"./pages/quote/wzq-lite-smallfund/Index.wxss"});
}$gwx6_XC_65=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_65 || [];
function gz$gwx6_XC_65_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_65_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_65_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_65_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'type']])
Z([[4],[[5],[[5],[[5],[[5],[[5],[[5],[1,'st-status']],[1,'^st-status']],[1,'flex-center']],[1,'_div']],[1,'data-v-7d9979f0']],[[2,'?:'],[[7],[3,'isSimpleMode']],[1,'simple'],[1,'']]]])
Z([[2,'==='],[[7],[3,'type']],[[6],[[7],[3,'COMMON_PAGE_STATUS']],[3,'LOADING']]])
Z([3,'st-status__loading ^st-status__loading flex-center _div data-v-7d9979f0'])
Z([3,'st-status__dot st-status__dot-1 ^st-status__dot ^st-status__dot-1 _div data-v-7d9979f0'])
Z([3,'st-status__dot st-status__dot-2 ^st-status__dot ^st-status__dot-2 _div data-v-7d9979f0'])
Z([3,'st-status__dot st-status__dot-3 ^st-status__dot ^st-status__dot-3 _div data-v-7d9979f0'])
Z([[2,'==='],[[7],[3,'type']],[[6],[[7],[3,'COMMON_PAGE_STATUS']],[3,'ERROR']]])
Z([3,'st-status__error ^st-status__error flex-center _div data-v-7d9979f0'])
Z([[7],[3,'showErrorImg']])
Z([3,'st-status__error-img ^st-status__error-img _img data-v-7d9979f0'])
Z([[7],[3,'imgSrc']])
Z([[7],[3,'showErrorTips']])
Z([3,'st-status__error-tips ^st-status__error-tips _div data-v-7d9979f0'])
Z([a,[[2,'+'],[[2,'+'],[1,''],[[2,'||'],[[7],[3,'errorTips']],[[7],[3,'defaultErrorTips']]]],[1,'']]])
Z([[7],[3,'showBtn']])
Z([3,'__e'])
Z([[4],[[5],[[5],[[5],[[5],[[5],[[5],[1,'st-status__error-action-btn']],[1,'^st-status__error-action-btn']],[1,'flex-center']],[1,'_div']],[1,'data-v-7d9979f0']],[[2,'?:'],[[7],[3,'isSimpleMode']],[1,'simple'],[1,'']]]])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e0']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([a,[[2,'+'],[[2,'+'],[1,''],[[7],[3,'fBtnText']]],[1,'']]])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_65_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_65_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_65=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_65=true;
var x=['./pages/quote/wzq-lite-smallfund/error-status/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_65_1()
var b1WB=_v()
_(r,b1WB)
if(_oz(z,0,e,s,gg)){b1WB.wxVkey=1
var o2WB=_n('view')
_rz(z,o2WB,'class',1,e,s,gg)
var x3WB=_v()
_(o2WB,x3WB)
if(_oz(z,2,e,s,gg)){x3WB.wxVkey=1
var f5WB=_n('view')
_rz(z,f5WB,'class',3,e,s,gg)
var c6WB=_n('view')
_rz(z,c6WB,'class',4,e,s,gg)
_(f5WB,c6WB)
var h7WB=_n('view')
_rz(z,h7WB,'class',5,e,s,gg)
_(f5WB,h7WB)
var o8WB=_n('view')
_rz(z,o8WB,'class',6,e,s,gg)
_(f5WB,o8WB)
_(x3WB,f5WB)
}
var o4WB=_v()
_(o2WB,o4WB)
if(_oz(z,7,e,s,gg)){o4WB.wxVkey=1
var c9WB=_n('view')
_rz(z,c9WB,'class',8,e,s,gg)
var o0WB=_v()
_(c9WB,o0WB)
if(_oz(z,9,e,s,gg)){o0WB.wxVkey=1
var tCXB=_mz(z,'image',['class',10,'src',1],[],e,s,gg)
_(o0WB,tCXB)
}
var lAXB=_v()
_(c9WB,lAXB)
if(_oz(z,12,e,s,gg)){lAXB.wxVkey=1
var eDXB=_n('view')
_rz(z,eDXB,'class',13,e,s,gg)
var bEXB=_oz(z,14,e,s,gg)
_(eDXB,bEXB)
_(lAXB,eDXB)
}
var aBXB=_v()
_(c9WB,aBXB)
if(_oz(z,15,e,s,gg)){aBXB.wxVkey=1
var oFXB=_mz(z,'view',['catchtap',16,'class',1,'data-event-opts',2],[],e,s,gg)
var xGXB=_oz(z,19,e,s,gg)
_(oFXB,xGXB)
_(aBXB,oFXB)
}
o0WB.wxXCkey=1
lAXB.wxXCkey=1
aBXB.wxXCkey=1
_(o4WB,c9WB)
}
x3WB.wxXCkey=1
o4WB.wxXCkey=1
_(b1WB,o2WB)
}
b1WB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_65";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_65();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/quote/wzq-lite-smallfund/error-status/index.wxml'] = [$gwx6_XC_65, './pages/quote/wzq-lite-smallfund/error-status/index.wxml'];else __wxAppCode__['pages/quote/wzq-lite-smallfund/error-status/index.wxml'] = $gwx6_XC_65( './pages/quote/wzq-lite-smallfund/error-status/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/quote/wzq-lite-smallfund/error-status/index.wxss'] = setCssToHead([".",[1],"st-status.",[1],"data-v-7d9979f0{height:100%;width:100%}\n.",[1],"st-status .",[1],"flex-center.",[1],"data-v-7d9979f0{align-items:center;display:flex;justify-content:center}\n.",[1],"st-status .",[1],"st-status__error.",[1],"data-v-7d9979f0{align-items:center;background:#fff;box-sizing:border-box;display:flex;flex-direction:column;height:100%;justify-content:space-between;padding:2.533vmin 0;width:100%}\n.",[1],"st-status .",[1],"st-status__error-img.",[1],"data-v-7d9979f0{height:16vmin;margin-bottom:3.2vmin;width:13.333vmin}\n.",[1],"st-status .",[1],"st-status__error-tips.",[1],"data-v-7d9979f0{color:var(--color-lightgray-2);font-size:3.2vmin;line-height:4.533vmin;max-width:80%;text-align:center;word-break:break-all}\n.",[1],"st-status .",[1],"st-status__error-action-btn.",[1],"data-v-7d9979f0{align-items:center;border:.267vmin solid var(--color-primary);border-radius:1.067vmin;box-sizing:border-box;color:var(--color-primary);display:flex;font-size:3.2vmin;font-weight:600;height:6.4vmin;justify-content:center;margin:0 auto;max-width:50%;padding:0 2.133vmin;text-align:center}\n.",[1],"st-status .",[1],"st-status__error-action-btn.",[1],"simple.",[1],"data-v-7d9979f0{border:.267vmin solid var(--color-red);color:var(--color-red)}\n.",[1],"st-status .",[1],"st-status__loading.",[1],"data-v-7d9979f0{height:100%;width:100%}\n.",[1],"st-status .",[1],"st-status__loading .",[1],"st-status__dot.",[1],"data-v-7d9979f0{background:rgba(84,86,89,.5);border-radius:50%;height:1.867vmin;margin-right:1.6vmin;width:1.867vmin}\n.",[1],"st-status .",[1],"st-status__loading .",[1],"st-status__dot-1.",[1],"data-v-7d9979f0{animation:dot1-bg-transition-data-v-7d9979f0 1s linear 1s infinite}\n.",[1],"st-status .",[1],"st-status__loading .",[1],"st-status__dot-2.",[1],"data-v-7d9979f0{animation:dot2-bg-transition-data-v-7d9979f0 1s linear 1s infinite}\n.",[1],"st-status .",[1],"st-status__loading .",[1],"st-status__dot-3.",[1],"data-v-7d9979f0{animation:dot3-bg-transition-data-v-7d9979f0 1s linear 1s infinite;margin-right:0}\n@keyframes dot1-bg-transition-data-v-7d9979f0{0%{background:rgba(84,86,89,.5)}\n25%{background:#545659}\n50%{background:rgba(84,86,89,.5)}\n75%{background:rgba(84,86,89,.5)}\n100%{background:rgba(84,86,89,.5)}\n}@keyframes dot2-bg-transition-data-v-7d9979f0{0%{background:rgba(84,86,89,.5)}\n25%{background:rgba(84,86,89,.5)}\n50%{background:#545659}\n75%{background:rgba(84,86,89,.5)}\n100%{background:rgba(84,86,89,.5)}\n}@keyframes dot3-bg-transition-data-v-7d9979f0{0%{background:rgba(84,86,89,.5)}\n25%{background:rgba(84,86,89,.5)}\n50%{background:rgba(84,86,89,.5)}\n75%{background:#545659}\n100%{background:rgba(84,86,89,.5)}\n}",],undefined,{path:"./pages/quote/wzq-lite-smallfund/error-status/index.wxss"});
}