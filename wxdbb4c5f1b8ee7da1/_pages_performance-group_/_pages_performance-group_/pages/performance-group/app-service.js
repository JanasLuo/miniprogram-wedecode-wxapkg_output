var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";	__wxAppCode__['pages/performance-group/list/index.json'] = {"navigationBarTitleText":"拼团活动","navigationBarTextStyle":"white","navigationStyle":"custom","enablePullDownRefresh":false,"usingComponents":{"loading":"../../../components/loading/index","exception":"../../../components/exception/index","customnavigation":"../../../components/navigation/index"}};
		__wxAppCode__['pages/performance-group/mine/index.json'] = {"navigationBarTitleText":"我的拼团列表","enablePullDownRefresh":true,"usingComponents":{}};
	;var __WXML_DEP__=__WXML_DEP__||{};__WXML_DEP__["./pages/performance-group/list/index.wxml"]=["./footer.wxml","./pages/performance-group/template/_movie-card.wxml",];__WXML_DEP__["./pages/performance-group/mine/index.wxml"]=["./footer.wxml",];/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx56=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx56 || [];
function gz$gwx56_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx56_1)return __WXML_GLOBAL__.ops_cached.$gwx56_1
__WXML_GLOBAL__.ops_cached.$gwx56_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'buttonDialog'])
})(__WXML_GLOBAL__.ops_cached.$gwx56_1);return __WXML_GLOBAL__.ops_cached.$gwx56_1
}
function gz$gwx56_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx56_2)return __WXML_GLOBAL__.ops_cached.$gwx56_2
__WXML_GLOBAL__.ops_cached.$gwx56_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'groupSubscribe'])
})(__WXML_GLOBAL__.ops_cached.$gwx56_2);return __WXML_GLOBAL__.ops_cached.$gwx56_2
}
function gz$gwx56_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx56_3)return __WXML_GLOBAL__.ops_cached.$gwx56_3
__WXML_GLOBAL__.ops_cached.$gwx56_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'movieBaseCard'])
Z([[6],[[7],[3,'movie']],[3,'img']])
Z([3,'onTapNavi'])
Z([3,'movie-info-container scroll-view-stats'])
Z([a,[3,'/pages/movie/movie?movieId\x3d'],[[6],[[7],[3,'movie']],[3,'id']]])
Z([3,'b_movie_k7pm2xby_mc'])
Z([[8],'movie_id',[[6],[[7],[3,'movie']],[3,'id']]])
Z([3,'b_movie_k7pm2xby_mv'])
Z([a,[3,'{ movie_id: '],z[4][2],[3,' }']])
Z([3,'movie-content'])
Z([[2,'&&'],[[7],[3,'movie']],[[6],[[7],[3,'movie']],[3,'img']]])
Z([[2,'||'],[[2,'||'],[[6],[[7],[3,'movie']],[3,'nm']],[[6],[[7],[3,'movie']],[3,'enm']]],[[6],[[7],[3,'movie']],[3,'img']]])
Z([3,'movieCard'])
Z([[9],[[9],[[8],'movie',[[7],[3,'movie']]],[[8],'isUnWish',[[7],[3,'isUnWish']]]],[[8],'btn_status',[[7],[3,'btn_status']]]])
Z(z[0])
Z([3,'movieTipsCard'])
Z([[2,'&&'],[[7],[3,'movie']],[[2,'>'],[[6],[[7],[3,'movie']],[3,'id']],[1,0]]])
Z([[9],[[9],[[9],[[8],'movie',[[7],[3,'movie']]],[[8],'isUnWish',[[7],[3,'isUnWish']]]],[[8],'isTips',[1,true]]],[[8],'btn_status',[[7],[3,'btn_status']]]])
Z(z[0])
})(__WXML_GLOBAL__.ops_cached.$gwx56_3);return __WXML_GLOBAL__.ops_cached.$gwx56_3
}
__WXML_GLOBAL__.ops_set.$gwx56=z;
__WXML_GLOBAL__.ops_init.$gwx56=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=['./pages/performance-group/template/_button-dialog.wxml','./pages/performance-group/template/_group-subscribe.wxml','./pages/performance-group/template/_movie-card.wxml'];d_[x[0]]={}
d_[x[0]]["buttonDialog"]=function(e,s,r,gg){
var z=gz$gwx56_1()
var b=x[0]+':buttonDialog'
r.wxVkey=b
gg.f=$gdc(f_["./pages/performance-group/template/_button-dialog.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx56_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
d_[x[1]]["groupSubscribe"]=function(e,s,r,gg){
var z=gz$gwx56_2()
var b=x[1]+':groupSubscribe'
r.wxVkey=b
gg.f=$gdc(f_["./pages/performance-group/template/_group-subscribe.wxml"],"",1)
if(p_[b]){_wl(b,x[1]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m1=function(e,s,r,gg){
var z=gz$gwx56_2()
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
d_[x[2]]["movieBaseCard"]=function(e,s,r,gg){
var z=gz$gwx56_3()
var b=x[2]+':movieBaseCard'
r.wxVkey=b
gg.f=$gdc(f_["./pages/performance-group/template/_movie-card.wxml"],"",1)
if(p_[b]){_wl(b,x[2]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
var xC=_mz(z,'view',['catchtap',2,'class',1,'data-url',2,'data-val_bid',3,'data-val_lab',4,'data-view_bid',5,'data-view_lab',6],[],e,s,gg)
var oD=_n('view')
_rz(z,oD,'class',9,e,s,gg)
var fE=_v()
_(oD,fE)
if(_oz(z,10,e,s,gg)){fE.wxVkey=1
}
var cF=_v()
_(oD,cF)
if(_oz(z,11,e,s,gg)){cF.wxVkey=1
}
fE.wxXCkey=1
cF.wxXCkey=1
_(xC,oD)
_(oB,xC)
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[2]]["movieCard"]=function(e,s,r,gg){
var z=gz$gwx56_3()
var b=x[2]+':movieCard'
r.wxVkey=b
gg.f=$gdc(f_["./pages/performance-group/template/_movie-card.wxml"],"",1)
if(p_[b]){_wl(b,x[2]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=_oz(z,14,e,s,gg)
var oD=_gd(x[2],xC,e_,d_)
if(oD){
var fE=_1z(z,13,e,s,gg) || {}
var cur_globalf=gg.f
oB.wxXCkey=3
oD(fE,fE,oB,gg)
gg.f=cur_globalf
}
else _w(xC,x[2],1,2445)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[2]]["movieTipsCard"]=function(e,s,r,gg){
var z=gz$gwx56_3()
var b=x[2]+':movieTipsCard'
r.wxVkey=b
gg.f=$gdc(f_["./pages/performance-group/template/_movie-card.wxml"],"",1)
if(p_[b]){_wl(b,x[2]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,16,e,s,gg)){oB.wxVkey=1
var xC=_v()
_(oB,xC)
var oD=_oz(z,18,e,s,gg)
var fE=_gd(x[2],oD,e_,d_)
if(fE){
var cF=_1z(z,17,e,s,gg) || {}
var cur_globalf=gg.f
xC.wxXCkey=3
fE(cF,cF,xC,gg)
gg.f=cur_globalf
}
else _w(oD,x[2],1,2973)
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m2=function(e,s,r,gg){
var z=gz$gwx56_3()
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx56";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx56();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/performance-group/template/_button-dialog.wxml'] = [$gwx56, './pages/performance-group/template/_button-dialog.wxml'];else __wxAppCode__['pages/performance-group/template/_button-dialog.wxml'] = $gwx56( './pages/performance-group/template/_button-dialog.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/performance-group/template/_group-subscribe.wxml'] = [$gwx56, './pages/performance-group/template/_group-subscribe.wxml'];else __wxAppCode__['pages/performance-group/template/_group-subscribe.wxml'] = $gwx56( './pages/performance-group/template/_group-subscribe.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/performance-group/template/_movie-card.wxml'] = [$gwx56, './pages/performance-group/template/_movie-card.wxml'];else __wxAppCode__['pages/performance-group/template/_movie-card.wxml'] = $gwx56( './pages/performance-group/template/_movie-card.wxml' );
	;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/performance-group/_constant.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";module.exports={TPLS:["yjHCfwmqC-RFHylS8yoLVk--mrKmA-ze02bHQOQD1F8","8B33u4mj899u7Sqwnc5ovuRybsqwU7J7dI69OjpOr5g","BxAXSu1hjap7-UzixE_bo3V-lah0Wz6ATTGAmXg4Ph8"],GA_BTN:["邀请好友","查看奖励","已结束"],SUB_ICON:[{icon:"//obj.pipi.cn/festatic/common/image/f3c5b54ad4ad1435184aebd1481399f0.png",txt:"活动进度通知"},{icon:"//obj.pipi.cn/festatic/common/image/debab809c036ad46dcc626b8fef30055.png",txt:"优惠券到账提醒"},{icon:"//obj.pipi.cn/festatic/common/image/9f12f4a8b1b6062c31ca9bfc6e315b67.png",txt:"优惠券过期提醒"}],MODAL_TIPS:[{icon:"//obj.pipi.cn/festatic/common/image/335311c2f739b63296907b4d0fd7bec4.png",txt:"电影开售第一时间通知你哦 ~ "},{icon:"//obj.pipi.cn/festatic/common/image/b2cc0c85e43041d0caa074096daff33d.png",txt:"还有优惠券到期提醒呢 ~"}],GA_ROLE:{1:"团长",2:"团员"},GA_PRIZE_STATUS:[{word:"进行中",class:"red"},{word:"已成功",class:"gold"},{word:"已结束",class:"grey"}],BARGAIN_COOKIE:{RISK:"bargain_risk",NAME:"CSRF_AD"},START_GOODS_ERR:{51102:6,51103:6,51104:6,51203:5}}}();
},{isPage:false,isComponent:false,currentFile:'pages/performance-group/_constant.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/performance-group/_utils.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var r=Object.assign||function(r){for(var t=1;t<arguments.length;t++){var e=arguments[t];for(var n in e)Object.prototype.hasOwnProperty.call(e,n)&&(r[n]=e[n])}return r},t=require("../../scripts/utils");module.exports=r({},t,{ellipsisName:function(r){return r.length>8&&(r=r.slice(0,8)+"..."),r},convert:function(r){return(r=(1*(r||0)/100).toFixed(2))==Math.floor(r)?Math.floor(r):r},splitThemeTxt:function(r,t){r&&r[t]&&(r[t+"_arr"]=r[t].split("%s"))},isExpired:function(r){return+Date.now()-1e3*r>0},getRandomItem:function(r){return Array.isArray(r)?r[Math.floor(Math.random()*r.length)]:r},getPageParams:function(){return getCurrentPages().slice(-1)[0].options},isSameObject:function(r,t){return!(!r||!t||r.length!==t.length)&&Object.keys(r).every((function(e){return r[e]===t[e]}))},isSameObjectArray:function(r,t){if(!Array.isArray(r)||!Array.isArray(t))return!1;var e=r.length;if(e!=t.length)return!1;for(;e--;)if(!this.isSameObject(r[e],t[e]))return!1;return!0},toFixed:function(r,t){var e=(Math.round(r*Math.pow(10,t))/Math.pow(10,t)).toString();e.indexOf(".")<0&&(e+=".");for(var n=e.length-e.indexOf(".");n<=t;n++)e+="0";return e}})}();
},{isPage:false,isComponent:false,currentFile:'pages/performance-group/_utils.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/performance-group/scripts/group-request.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var r=arguments[t];for(var n in r)Object.prototype.hasOwnProperty.call(r,n)&&(e[n]=r[n])}return e},t=getApp(),r={getHeader:function(){return{"X-Channel-ID":t.channelId,token:t.$user&&t.$user.token}},requestSuccess:function(e){return e&&e.body&&0===e.body.sub},getActivityList:function(e){var r=this;return t.request().config("loading",!1).get("/group/activity/info").host("bargain").header(this.getHeader()).query({group_activity_id:e}).end().then((function(e){return r.requestSuccess(e)?e.body.data:e.body})).catch((function(e){t.reportError(e)}))},startGroup:function(r,n){var i=this,u=n.deviceInfoByQQ,o=n.sign,a=n.time_stamp,c=n.clientType,s=n.cityId,d=n.wechatFingerprint,h=n.version,y=n.utmMedium,g=n.uuid,f=n.openId;return t.request().post("/activity/launch").host("bargain").header(e({},this.getHeader(),{openId:f,uuid:g})).query(e({},r,{deviceInfoByQQ:u,sign:o,time_stamp:a,clientType:c,cityId:s,wechatFingerprint:d,version:h,utmMedium:y})).end().then((function(e){return i.requestSuccess(e)?e.body.data:e.body})).catch((function(e){t.reportError(e)}))},getGroupPart:function(e){var r=this;return t.request().get("/activity/ispartook").host("bargain").header(this.getHeader()).query(e).end().then((function(e){return r.requestSuccess(e)?e.body.data:e.body})).catch((function(e){t.reportError(e)}))},joinGroup:function(r,n){var i=this,u=n.deviceInfoByQQ,o=n.sign,a=n.time_stamp,c=n.clientType,s=n.cityId,d=n.wechatFingerprint,h=n.version,y=n.utmMedium,g=n.openId,f=n.uuid;return t.request().post("/activity/bargain").host("bargain").header(e({},this.getHeader(),{openId:g,uuid:f})).query(e({},r,{deviceInfoByQQ:u,sign:o,time_stamp:a,clientType:c,cityId:s,wechatFingerprint:d,version:h,utmMedium:y})).end().then((function(e){return i.requestSuccess(e)?e.body.data:e.body})).catch((function(e){t.reportError(e)}))},getDetail:function(e){var r=this;return t.request().get("/activity/info").host("bargain").header(this.getHeader()).query(e).end().then((function(e){return r.requestSuccess(e)?e.body.data:e.body})).catch((function(e){t.reportError(e)}))},getPersonInfo:function(e){var r=this;return t.request().get("/activity/actors").host("bargain").header(this.getHeader()).query(e).end().then((function(e){return r.requestSuccess(e)?e.body.data:e.body})).catch((function(e){return e}))},getMineActivity:function(e){var r=this;return t.request().get("/group/activity/my/list").host("bargain").header(this.getHeader()).query(e).end().then((function(e){return r.requestSuccess(e)?e.body.data:e.body})).catch((function(e){t.reportError(e)}))},getPrizeInfo:function(e){var r=this;return t.request().get("/group/activity/my/award").host("bargain").header(this.getHeader()).query(e).end().then((function(e){return r.requestSuccess(e)?e.body.data:e.body})).catch((function(e){t.reportError(e)}))},getShareRules:function(r){return t.request().get("/api/getsharerule.json").host("ecologypublic").query(e({},r,{platformId:14,overallType:1,channelId:70001})).header({"content-type":"application/json;charset=utf-8"}).end().then((function(e){if(e&&e.body&&e.body.success)return e.body.data})).catch((function(e){t.reportError(e)}))},subscribeStatusGet:function(r){return t.request().get("/user/live/subscribe/status/get.json").host("bargain").query(e({},r,{channelId:70001})).header(this.getHeader()).end().then((function(e){return e.body})).catch((function(e){t.reportError(e)}))},saveSubscribeStatus:function(r){var n=this;return t.request().post("/user/live/subscribe/status/save.json").host("bargain").header(e({},this.getHeader())).query(e({},r,{channelId:70001})).end().then((function(e){return n.requestSuccess(e)?e.body.data:e.body})).catch((function(e){t.reportError(e)}))},getActivityMyLaunch:function(r){return t.request().get("/group/activity/my/launch.json").host("bargain").query(e({},r,{channelId:70001})).header(this.getHeader()).end().then((function(e){return e.body})).catch((function(e){t.reportError(e)}))},getIsNewMode:function(e){return t.request().get("/myshow/ajax/mode/project/"+e).host("showApi").query({channelId:70001}).header(this.getHeader()).end().then((function(e){return e.body})).catch((function(e){t.reportError(e)}))}};module.exports=r}();
},{isPage:false,isComponent:false,currentFile:'pages/performance-group/scripts/group-request.js'});$gwx56_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx56_XC_0 || [];
function gz$gwx56_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx56_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx56_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx56_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'?:'],[[2,'=='],[[7],[3,'nullDate']],[1,'Y']],[1,'border-left: solid 4rpx #333 !important; border-bottom: solid 4rpx #333 !important;'],[[7],[3,'customBackImageStyle']]])
Z([[2,'?:'],[[2,'=='],[[7],[3,'nullDate']],[1,'Y']],[1,'background-color: #fff '],[[2,'?:'],[[7],[3,'isShowUnderPoster']],[[2,'+'],[[2,'+'],[1,'background: url('],[[6],[[7],[3,'activityList']],[3,'home_page_image']]],[1,') no-repeat top; background-size: cover;']],[[2,'+'],[1,'background-color: '],[[6],[[7],[3,'activityList']],[3,'color']]]]])
Z([[2,'?:'],[[2,'=='],[[7],[3,'nullDate']],[1,'Y']],[1,'预约赢好礼'],[[2,'||'],[[6],[[7],[3,'activityList']],[3,'navigation_title']],[1,'预约赢好礼']]])
Z([[2,'?:'],[[2,'=='],[[7],[3,'nullDate']],[1,'Y']],[1,'color: #000'],[[2,'?:'],[[7],[3,'isIphone']],[1,'color: #fff'],[[2,'?:'],[[7],[3,'isMoreCurrentPages']],[1,'color: #fff'],[1,'margin-left: 58rpx; color: #fff;']]]])
Z([3,'true'])
Z([[2,'=='],[[7],[3,'nullDate']],[1,'N']])
Z([3,'onPullDownRefresh'])
Z([3,'onScrollView'])
Z([1,false])
Z([3,'activity'])
Z([3,'false'])
Z([3,'scroll-view-container'])
Z([3,'white'])
Z(z[4])
Z([[7],[3,'refresherTriggered']])
Z(z[4])
Z([a,[3,'background-color: '],[[6],[[7],[3,'activityList']],[3,'color']],[3,'; height: '],[[2,'+'],[[2,'+'],[1,'calc(100% - '],[[2,'+'],[[7],[3,'statusBarHeight']],[[7],[3,'customNavigationHeight']]]],[1,'px)']]])
Z([3,'scroll-box-content'])
Z([a,[3,'top: '],[[2,'-'],[1,520],[[7],[3,'switchBarFixedTop']]],[3,'rpx']])
Z([[7],[3,'showNoticeImg']])
Z([[7],[3,'activityList']])
Z([3,'groups-container'])
Z([[7],[3,'peoples']])
Z([3,'index'])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'is_initiator']],[1,1]])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'activity']],[3,'bg_status']],[1,0]],[[2,'==='],[[7],[3,'is_partook']],[1,1]]])
Z([3,'statsInfo'])
Z([3,'btn-log scroll-view-stats'])
Z([3,'b_movie_0rzpf9ef_mc'])
Z([[9],[[8],'u_profile',[[7],[3,'headman']]],[[8],'custom',[[9],[[8],'group_activity_id',[[6],[[7],[3,'activity']],[3,'group_activity_id']]],[[8],'click_type',[1,2]]]]])
Z([3,'b_movie_0rzpf9ef_mv'])
Z([[9],[[8],'u_profile',[[7],[3,'headman']]],[[8],'custom',[[9],[[8],'group_activity_id',[[6],[[7],[3,'activity']],[3,'group_activity_id']]],[[8],'page_type',[1,2]]]]])
Z([3,'share'])
Z([[7],[3,'timeWord']])
Z(z[33])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'activity']],[3,'bg_status']],[1,0]],[[2,'==='],[[7],[3,'is_partook']],[1,0]]])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'activity']],[3,'bg_status']],[1,1]],[[2,'==='],[[7],[3,'is_partook']],[1,1]]])
Z([[2,'&&'],[[2,'!=='],[[6],[[7],[3,'activity']],[3,'bg_status']],[1,0]],[[2,'==='],[[7],[3,'is_partook']],[1,0]]])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'optionActivityId']]],[[2,'==='],[[6],[[7],[3,'activity']],[3,'bg_status']],[1,2]]],[[2,'==='],[[7],[3,'is_partook']],[1,1]]],[[7],[3,'headman']]],[[2,'||'],[[2,'==='],[[6],[[6],[[6],[[7],[3,'activityList']],[3,'goods']],[[7],[3,'current']]],[3,'button_status']],[1,2]],[[2,'==='],[[6],[[6],[[6],[[7],[3,'activityList']],[3,'goods']],[[7],[3,'current']]],[3,'button_status']],[1,4]]]])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[7],[3,'optionActivityId']],[[7],[3,'headman']]],[[2,'==='],[[6],[[7],[3,'activity']],[3,'bg_status']],[1,2]]],[[2,'||'],[[2,'==='],[[6],[[6],[[6],[[7],[3,'activityList']],[3,'goods']],[[7],[3,'current']]],[3,'button_status']],[1,2]],[[2,'==='],[[6],[[6],[[6],[[7],[3,'activityList']],[3,'goods']],[[7],[3,'current']]],[3,'button_status']],[1,4]]]])
Z([[2,'&&'],[[2,'&&'],[[2,'==='],[[6],[[7],[3,'activity']],[3,'bg_status']],[1,2]],[[2,'==='],[[7],[3,'is_partook']],[1,1]]],[[2,'!'],[[7],[3,'headman']]]])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'activity']],[3,'bg_status']],[1,2]],[[2,'==='],[[7],[3,'is_partook']],[1,0]]])
Z([[2,'==='],[[6],[[6],[[6],[[7],[3,'activityList']],[3,'goods']],[[7],[3,'current']]],[3,'button_status']],[1,1]])
Z([[2,'==='],[[6],[[6],[[6],[[7],[3,'activityList']],[3,'goods']],[[7],[3,'current']]],[3,'button_status']],[1,2]])
Z([[2,'&&'],[[2,'==='],[[6],[[6],[[6],[[7],[3,'activityList']],[3,'goods']],[[7],[3,'current']]],[3,'button_status']],[1,3]],[[2,'?:'],[[7],[3,'optionActivityId']],[[2,'!'],[[6],[[7],[3,'activity']],[3,'bg_status']]],[[2,'!'],[[6],[[6],[[6],[[7],[3,'activityList']],[3,'goods']],[[7],[3,'current']]],[3,'activity_id']]]]])
Z([[2,'&&'],[[2,'==='],[[6],[[6],[[6],[[7],[3,'activityList']],[3,'goods']],[[7],[3,'current']]],[3,'button_status']],[1,5]],[[7],[3,'noticeStatus']]])
Z([[2,'&&'],[[2,'==='],[[6],[[6],[[6],[[7],[3,'activityList']],[3,'goods']],[[7],[3,'current']]],[3,'button_status']],[1,5]],[[2,'!'],[[7],[3,'noticeStatus']]]])
Z([[2,'&&'],[[2,'==='],[[6],[[6],[[6],[[7],[3,'activityList']],[3,'goods']],[[7],[3,'current']]],[3,'button_status']],[1,6]],[[7],[3,'noticeStatus']]])
Z([[2,'==='],[[6],[[6],[[6],[[7],[3,'activityList']],[3,'goods']],[[7],[3,'current']]],[3,'button_status']],[1,6]])
Z([[2,'&&'],[[7],[3,'optionActivityId']],[[2,'!'],[[7],[3,'headman']]]])
Z([[6],[[7],[3,'activityList']],[3,'libertinism_title']])
Z([[6],[[7],[3,'activityList']],[3,'other_image_material']])
Z([[6],[[7],[3,'activityList']],[3,'libertinism_image_material']])
Z([[6],[[7],[3,'activityList']],[3,'three_image_material']])
Z([[6],[[7],[3,'movieResList']],[3,'length']])
Z(z[54])
Z([[7],[3,'movieResList']])
Z(z[23])
Z([[9],[[9],[[9],[[8],'movie',[[6],[[7],[3,'item']],[3,'movie']]],[[8],'isUnWish',[[6],[[7],[3,'item']],[3,'isUnWish']]]],[[8],'btn_status',[[6],[[7],[3,'item']],[3,'btn_status']]]],[[8],'scoreMark',[[6],[[7],[3,'item']],[3,'scoreMark']]]])
Z([3,'movieCard'])
Z([[2,'=='],[[7],[3,'nullDate']],[1,'Y']])
})(__WXML_GLOBAL__.ops_cached.$gwx56_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx56_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx56_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx56_XC_0=true;
var x=['./pages/performance-group/list/index.wxml','../template/_movie-card.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx56_XC_0_1()
var fE=e_[x[0]].i
var cF=e_[x[0]].j
_ai(fE,x[1],e_,x[0],1,1)
var cI=_mz(z,'customnavigation',['backImageStyle',0,'customStyle',1,'navigationText',1,'navigationTextStyle',2,'showBackImage',3],[],e,s,gg)
_(r,cI)
var hG=_v()
_(r,hG)
if(_oz(z,5,e,s,gg)){hG.wxVkey=1
var oJ=_mz(z,'scroll-view',['bindrefresherrefresh',6,'bindscroll',1,'bounces',2,'class',3,'enhanced',4,'id',5,'refresherDefaultStyle',6,'refresherEnabled',7,'refresherTriggered',8,'scrollY',9,'style',10],[],e,s,gg)
var lK=_mz(z,'view',['class',17,'style',1],[],e,s,gg)
var aL=_v()
_(lK,aL)
if(_oz(z,19,e,s,gg)){aL.wxVkey=1
}
var tM=_v()
_(lK,tM)
if(_oz(z,20,e,s,gg)){tM.wxVkey=1
var cT=_n('view')
_rz(z,cT,'class',21,e,s,gg)
var cW=_v()
_(cT,cW)
var oX=function(aZ,lY,t1,gg){
var b3=_v()
_(t1,b3)
if(_oz(z,24,aZ,lY,gg)){b3.wxVkey=1
}
b3.wxXCkey=1
return t1
}
cW.wxXCkey=2
_2z(z,22,oX,e,s,gg,cW,'item','index','index')
var hU=_v()
_(cT,hU)
if(_oz(z,25,e,s,gg)){hU.wxVkey=1
var o4=_mz(z,'button',['bindtap',26,'class',1,'data-val_bid',2,'data-val_lab',3,'data-view_bid',4,'data-view_lab',5,'openType',6],[],e,s,gg)
var x5=_v()
_(o4,x5)
if(_oz(z,33,e,s,gg)){x5.wxVkey=1
var o6=_v()
_(x5,o6)
if(_oz(z,34,e,s,gg)){o6.wxVkey=1
}
o6.wxXCkey=1
}
x5.wxXCkey=1
_(hU,o4)
}
else if(_oz(z,35,e,s,gg)){hU.wxVkey=2
}
else if(_oz(z,36,e,s,gg)){hU.wxVkey=3
}
else if(_oz(z,37,e,s,gg)){hU.wxVkey=4
}
else if(_oz(z,38,e,s,gg)){hU.wxVkey=5
}
else if(_oz(z,39,e,s,gg)){hU.wxVkey=6
}
else if(_oz(z,40,e,s,gg)){hU.wxVkey=7
}
else if(_oz(z,41,e,s,gg)){hU.wxVkey=8
}
else if(_oz(z,42,e,s,gg)){hU.wxVkey=9
}
else if(_oz(z,43,e,s,gg)){hU.wxVkey=10
}
else if(_oz(z,44,e,s,gg)){hU.wxVkey=11
}
else if(_oz(z,45,e,s,gg)){hU.wxVkey=12
}
else if(_oz(z,46,e,s,gg)){hU.wxVkey=13
}
else if(_oz(z,47,e,s,gg)){hU.wxVkey=14
}
else if(_oz(z,48,e,s,gg)){hU.wxVkey=15
}
else{hU.wxVkey=16
}
var oV=_v()
_(cT,oV)
if(_oz(z,49,e,s,gg)){oV.wxVkey=1
}
hU.wxXCkey=1
oV.wxXCkey=1
_(tM,cT)
}
var eN=_v()
_(lK,eN)
if(_oz(z,50,e,s,gg)){eN.wxVkey=1
}
var bO=_v()
_(lK,bO)
if(_oz(z,51,e,s,gg)){bO.wxVkey=1
}
var oP=_v()
_(lK,oP)
if(_oz(z,52,e,s,gg)){oP.wxVkey=1
}
var xQ=_v()
_(lK,xQ)
if(_oz(z,53,e,s,gg)){xQ.wxVkey=1
}
var oR=_v()
_(lK,oR)
if(_oz(z,54,e,s,gg)){oR.wxVkey=1
}
var fS=_v()
_(lK,fS)
if(_oz(z,55,e,s,gg)){fS.wxVkey=1
var f7=_v()
_(fS,f7)
var c8=function(o0,h9,cAB,gg){
var lCB=_v()
_(cAB,lCB)
var aDB=_oz(z,59,o0,h9,gg)
var tEB=_gd(x[0],aDB,e_,d_)
if(tEB){
var eFB=_1z(z,58,o0,h9,gg) || {}
var cur_globalf=gg.f
lCB.wxXCkey=3
tEB(eFB,eFB,lCB,gg)
gg.f=cur_globalf
}
else _w(aDB,x[0],1,15256)
return cAB
}
f7.wxXCkey=2
_2z(z,56,c8,e,s,gg,f7,'item','index','index')
}
aL.wxXCkey=1
tM.wxXCkey=1
eN.wxXCkey=1
bO.wxXCkey=1
oP.wxXCkey=1
xQ.wxXCkey=1
oR.wxXCkey=1
fS.wxXCkey=1
_(oJ,lK)
_(hG,oJ)
}
var oH=_v()
_(r,oH)
if(_oz(z,60,e,s,gg)){oH.wxVkey=1
}
_ic(x[2],e_,x[0],e,s,r,gg);
hG.wxXCkey=1
oH.wxXCkey=1
fE.pop()
cF.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[x[2]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx56_XC_0";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx56_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/performance-group/list/index.wxml'] = [$gwx56_XC_0, './pages/performance-group/list/index.wxml'];else __wxAppCode__['pages/performance-group/list/index.wxml'] = $gwx56_XC_0( './pages/performance-group/list/index.wxml' );
	;__wxRoute = "pages/performance-group/list/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/performance-group/list/index.js";define("pages/performance-group/list/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function t(t){return t&&t.__esModule?t:{default:t}}function e(t){return function(){var e=t.apply(this,arguments);return new Promise((function(t,i){return function a(r,o){try{var n=e[r](o),s=n.value}catch(t){return void i(t)}if(!n.done)return Promise.resolve(s).then((function(t){a("next",t)}),(function(t){a("throw",t)}));t(s)}("next")}))}}var i=function(t,e){if(Array.isArray(t))return t;if(Symbol.iterator in Object(t))return function(t,e){var i=[],a=!0,r=!1,o=void 0;try{for(var n,s=t[Symbol.iterator]();!(a=(n=s.next()).done)&&(i.push(n.value),!e||i.length!==e);a=!0);}catch(t){r=!0,o=t}finally{try{!a&&s.return&&s.return()}finally{if(r)throw o}}return i}(t,e);throw new TypeError("Invalid attempt to destructure non-iterable instance")},a=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var i=arguments[e];for(var a in i)Object.prototype.hasOwnProperty.call(i,a)&&(t[a]=i[a])}return t},r=(require("../../../scripts/movie"),require("../_constant")),o=t(require("../scripts/group-request")),n=t(require("../../../scripts/md5")),s=t(require("../_utils")),u=getApp();u.MoviePage({val_cid:"c_movie_571zva2f",data:{myCount:0,group_id:123,current:0,activityList:[],timer:[],countdown:[],SUB_ICON:r.SUB_ICON,userId:u.$user&&u.$user.userId,is_partook:1,isShowUnderPoster:!0,isStartLive:!1,noticeStatus:!0,isCreateGroup:!1,inOrderLive:!1,customNavigationHeight:.12*wx.getSystemInfoSync().windowWidth,customBackImageStyle:"",isMoreCurrentPages:!1,isIphone:u.isIphone,getNewMode:!1},onLoad:function(t){this.setData(a({},t,{accessfrom:this.options.accessfrom,optionActivityId:this.options.activity_id,sharePath:"/pages/performance-group/list/index?group_activity_id="+t.group_activity_id+"&pagesource=3",shareInfo:{description:["来拼团吧"]}})),t.group_activity_id?wx.showShareMenu({menus:["shareAppMessage"]}):this.setData({nullDate:"Y"})},onShow:function(){if(this.setData({customBackImageStyle:getCurrentPages().length>1?"":"background: url(https://obj.pipi.cn/festatic/common/image/a3d9e828a0c862925b9f390fb55ae5b6.png) no-repeat top;background-size: 100% 100%; width: 88rpx; height: 64rpx;border-left:none;border-bottom:none; transform: none;position: relative;top: -20rpx;left: -14rpx;",isMoreCurrentPages:getCurrentPages().length>1}),this.initData(),this.data.isShowUnderPoster){var t=u.systemInfoSync(),e=t.windowWidth/750;this.setData({statusBarHeight:t.statusBarHeight,switchBarFixedTop:t.statusBarHeight/e+90})}},onUnload:function(){this.timer&&clearInterval(this.timer)},onScrollView:function(t){var e=t.detail.scrollTop;if("scroll-view-container"===t.target.id){var i=this.data.isShowUnderPoster;i&&e>30&&this.setData({isShowUnderPoster:!1}),!i&&e<=30&&this.setData({isShowUnderPoster:!0})}},initData:function(){var t=this;this.setData({group_activity_id:this.options.group_activity_id},(function(){t.fetchList()}))},initLiveStatus:function(t){var e=this,i=this.data.group_activity_id,a=t.media_id;t.live_time,t.live_theme,a&&(o.default.getIsNewMode(a).then((function(t){e.setData({isNewMode:!!(t&&t.data&&t.data.isNewMode)})})),o.default.subscribeStatusGet({media_id:a,group_activity_id:i,businessType:2}).then((function(t){if(0==t.ret&&1==t.data)return e.setData({noticeStatus:!1}),void e.setData({showNoticeImg:!0})})))},fetchList:function(){var t=this,e=this.data.group_activity_id,i=this.data.current;o.default.getActivityList(e).then((function(a){if(2!==a.status&&a.goods){t.setData({nullDate:"N"});var r=a;t.getBtnStatus(r.goods),t.initLiveStatus(r),t.setData({activityList:r,movie_ids:r.movie_ids,media_id:r.media_id,current:i,shareInfo:{description:[r.share_title],pic:r.share_image}},(function(){if(t.setData({refresherTriggered:!1}),t.data.optionActivityId){var a=t.options,n=a.goods_id,s=a.activity_id,c=a.group_activity_id;t.setData({goods_id:n}),t.loadDetail({goods_id:n,activity_id:s,group_activity_id:c}),o.default.getActivityMyLaunch({goods_id:n,group_activity_id:c}).then((function(e){0==e.ret&&e.data>0&&t.setData({isCreateGroup:!0})}))}else{var d=r.goods[i],v=d.button_status,g=d.activity_id,p=void 0===g?"":g,_=d.goods_id,f=d.goods_join_start_num;t.setData({goods_id:_}),t.dealWithPeoples([],f),2==v&&o.default.getActivityMyLaunch({goods_id:_,group_activity_id:e}).then((function(i){if(0==i.ret&&i.data>0){var a=i.data;o.default.getDetail({goods_id:_,activity_id:a}).then((function(i){var r=i||{},o=r.activity,n=void 0===o?{}:o,s=r.initiator;n&&1==n.bg_status&&s.user_id==(u.$user&&u.$user.userId)&&t.loadDetail({goods_id:_,activity_id:a,group_activity_id:e})}))}})),3==v&&p&&t.loadDetail({goods_id:_,activity_id:p,group_activity_id:e}),4==v&&o.default.getActivityMyLaunch({goods_id:_,group_activity_id:e}).then((function(i){0==i.ret&&i.data>0&&t.loadDetail({goods_id:_,activity_id:i.data,group_activity_id:e})})),5===v&&(o.default.getActivityMyLaunch({goods_id:_,group_activity_id:e}).then((function(i){0==i.ret&&i.data>0&&t.loadDetail({goods_id:_,activity_id:i.data,group_activity_id:e})})),u.get("livestreaming-"+_+"-"+v)||(t.toast("来晚啦，奖励暂时被抢光了"),u.set("livestreaming-"+_+"-"+v,!0,{expires:604800}))),6===v&&(o.default.getActivityMyLaunch({goods_id:_,group_activity_id:e}).then((function(i){0==i.ret&&i.data>0&&t.loadDetail({goods_id:_,activity_id:i.data,group_activity_id:e})})),u.get("livestreaming-"+_+"-"+v)||(u.set("livestreaming-"+_+"-"+v,!0,{expires:604800}),t.toast("来晚啦，活动已结束")))}}))}else t.setData({nullDate:"Y"})})).catch((function(e){t.reportError(e),t.setData({nullDate:"Y"})}))},getBtnStatus:function(t){var e=this,i=this.data,a=i.countdown,r=i.timer;t.map((function(t,i){if(1===t.button_status){a[i]=!0;var o=t.goods_online_start_time-(new Date).getTime()/1e3;r[i]&&clearInterval(r[i]),r[i]=setInterval((function(){a[i]=e.calculTime(o),o-=1,e.setData({countdown:a},(function(){if(o<0){var t=e.data.activityList;t.goods[i].button_status=2,e.setData({activityList:t}),clearInterval(r[i])}}))}),1e3)}}))},calculTime:function(t){var e=Math.floor(t%60),i=Math.floor(t/60%60),a=Math.floor(t/60/60),r=Math.floor(a/24),o="活动开启";return r>=1?o=r+"天":(e<10&&(e="0"+e),i<10&&(i="0"+i),a<10&&(a="0"+a),o=a+":"+i+":"+e),o},startGroup:function(){var t=this;return e(regeneratorRuntime.mark((function e(){var a,c,d,v,g,p,_,f,l,h,m,y;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(t.subscribeMessage(),u.checkLogin({success:function(){t.fetchList()}}),a=t.data,c=a.current,d=a.group_activity_id,v=a.movieId,g=a.isStart,p=void 0!==g&&g,_=t.data.activityList,f=_.goods[c],l=f.button_status,h=f.activity_id,m=void 0===h?"":h,y=f.goods_id,!p){e.next=7;break}return e.abrupt("return");case 7:t.setData({isStart:!0}),3===l?(t.loadDetail({goods_id:y,activity_id:m,movieId:v,group_activity_id:d}),t.setData({isStart:!1})):u.riskWrapper((function(e){var a=i(e,3),g=a[0],p=a[1],f=a[2];p.uuid=u.$uuidV2;var l=u.$user.token,h=u.$user.openId,m=u.$uuidV2,D=u.clientType||"",b=u.getPropSafely("$location.city.id",u,0),w=u.version,I=u.isIphone?"iphone":"android",S=Date.parse(new Date)/1e3,L=s.default.stringConcat(JSON.stringify(p),h,l,S,y);L=(0,n.default)(L);var x={token:l,openId:h,code:g.code,uuid:m,deviceInfoByQQ:p,sign:L,time_stamp:S,clientType:D,cityId:b,wechatFingerprint:f,version:w,utmMedium:I};o.default.startGroup({goods_id:y,group_activity_id:d},x).then((function(e){e.sub?51102===e.sub||51103===e.sub||51104===e.sub||51203===e.sub?(t.toast(e.msg),_.goods[c].button_status=r.START_GOODS_ERR[e.sub],t.setData({activityList:_,current:c})):40004===e.sub?t.toast("操作频繁，请稍后再试"):(t.toast(e.msg),t.setData({noDescribe:!0})):(t.setData({activity_id:e.activity_id}),t.loadDetail({goods_id:y,activity_id:e.activity_id,movieId:v,group_activity_id:d}),t.fetchList()),t.setData({isStart:!1})})).catch((function(e){t.toast(e.msg),t.reportError(e),t.fetchList()}))}));case 9:case"end":return e.stop()}}),e,t)})))()},loadDetail:function(t){var e=this;this.time_stamp=Date.parse(new Date)/1e3,u.checkLogin({success:function(){e.setData(a({},t,{userId:u.$user.userId,otherId:t.otherId||u.$user.userId,nowIsSub:u.get("livestreaming-"+t.goods_id),subSuccess:u.get("livestreaming-"+t.goods_id),sharePath:"/pages/performance-group/list/index?goods_id="+t.goods_id+"&activity_id="+t.activity_id+"&group_activity_id="+t.group_activity_id+"&pagesource=3"})),e.initDataDetail()}})},onShareAppMessage:function(t){"menu"==t.from&&this.stats("b_movie_n0zibtn4_mc",{group_activity_id:r});var e=this.data,i=e.shareInfo,a=e.sharePath,r=e.group_activity_id,o=i.description,n=i.pic;return{title:o[0],path:a,imageUrl:n}},subscribeMessage:function(){var t=this;return e(regeneratorRuntime.mark((function e(){var i,a;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return i=t.data.goods_id,e.next=3,t.requestSubscribeMessage({tplKey:"purchase_detail_guest",biz:t.SM_BIZ_ENUM.BARGAIN,scene:[i,"",""]}).catch((function(e){t.reportError(e)}));case 3:(a=e.sent)&&a.success&&a.allAccept&&u.set("livestreaming-"+i,!0,{expires:604800});case 5:case"end":return e.stop()}}),e,t)})))()},joinGroup:function(){var t=this;return e(regeneratorRuntime.mark((function e(){var a,r,c,d,v;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(a=Date.parse(new Date)/1e3,r=t.data,c=r.activity_id,r.group_activity_id,d=r.isJoin,v=void 0!==d&&d,r.goods_id,!v){e.next=4;break}return e.abrupt("return");case 4:t.setData({isJoin:!0}),t.subscribeMessage(),u.riskWrapper((function(e){var r=i(e,3),d=r[0],v=r[1],g=r[2];v.uuid=u.$uuidV2;var p=u.$user.token,_=u.$user.openId,f=u.$uuidV2,l=u.clientType||"",h=u.getPropSafely("$location.city.id",u,0),m=u.version,y=u.isIphone?"iphone":"android",D=s.default.stringConcat(JSON.stringify(v),_,p,a,c);D=(0,n.default)(D);var b={token:p,openId:_,code:d.code,uuid:f,deviceInfoByQQ:v,sign:D,time_stamp:a,clientType:l,cityId:h,wechatFingerprint:g,version:m,utmMedium:y};o.default.joinGroup({activity_id:c},b).then((function(e){e.sub?101===e.sub?(t.toast(e.msg),t.setData({noDescribe:!0})):40004===e.sub?(t.toast("操作频繁，请稍后再试"),t.setData({noDescribe:!0})):t.toast(e.msg):t.setData({is_partook:1}),t.setData({isJoin:!1}),t.initData(!0)})).catch((function(e){t.setData({isJoin:!1}),t.reportError(e)}))}));case 7:case"end":return e.stop()}}),e,t)})))()},initDataDetail:function(){this.data.activity_id>=0&&this.getDetailInfo()},getDetailInfo:function(){var t=this,e=arguments.length>0&&void 0!==arguments[0]&&arguments[0],a=this.data,r=a.activity_id,n=a.goods_id;a.is_partook,Promise.all([o.default.getDetail({goods_id:n,activity_id:r}),o.default.getGroupPart({activity_id:r})]).then((function(a){var s=i(a,2),c=s[0],d=s[1];t.setData({is_partook:d.is_partook});var v=c.goods,g=c.activity,p=c.group_activity,_=c.initiator;t.setData({headman:_.user_id==(u.$user&&u.$user.userId)});var f=[],l=g.bg_status;1===l&&d.is_partook&&!u.get("livestreaming-"+n+"-"+l)&&(u.set("livestreaming-"+n+"-"+l,!0,{expires:604800}),t.toast("恭喜获得红包，奖励已发放至猫眼账户")),o.default.getPersonInfo({activity_id:r}).then((function(i){f=f.concat(i),t.setData({initiator:f,goods:v,activity:g,group_activity:p},(function(){t.dealWithPeoples(f,g.total_knives),t.dealTime(g,e)}))})).catch((function(e){t.reportError(e)})),t.setData({nullDate:"N"})})).catch((function(e){t.reportError(e),t.setData({nullDate:"Y"})}))},dealTime:function(t,e){var i=this,a=t.end_time;if(0!==t.bg_status)return this.timer&&clearInterval(this.timer),void this.setData({timeWord:!1});var r=a-(new Date).getTime()/1e3;this.timer&&clearInterval(this.timer),r>0&&(this.timer=setInterval((function(){i.setData({timeWord:i.calculTimeDetail(r)},(function(){(r-=1)<0&&(clearInterval(i.timer),setTimeout((function(){i.initData()}),1e3))}))}),1e3))},calculTimeDetail:function(t){var e=(this.data.activity,Math.floor(t%60)),i=Math.floor(t/60%60),a=Math.floor(t/60/60);return e<10&&(e="0"+e),i<10&&(i="0"+i),a<10&&(a="0"+a),a+":"+i+":"+e+" 后失效"},dealWithPeoples:function(){for(var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],e=arguments[1],i=e-t.length;t.length<e;)t.push({user_pic:"https://obj.pipi.cn/festatic/common/image/97c3c473d6541eb1aea6dded26fc1e5a.png",emptyUser:!0});this.setData({peoples:t,remainPeople:i,maxPeople:e})},statsInfo:function(){},onPullDownRefresh:function(){this.setData({refresherTriggered:!0}),this.initData()},gotopage:function(){var t=this.data,e=t.media_id,i=t.isNewMode;u.goto("/pages/showsubs/pre-ticket"+(i?"/v2":"")+"/index?id="+e+"&modelStyle=0")},orderLiveNotice:function(){var t=this,e=this.data.inOrderLive;void 0!==e&&e||(this.setData({inOrderLive:!0}),setTimeout((function(){t.setData({inOrderLive:!1})}),1e3),this.gotopage())},orderLiveNoticeAndStartGroup:function(){var t=this;return e(regeneratorRuntime.mark((function e(){var i;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(i=t.data.inOrderLive,!(void 0!==i&&i)){e.next=3;break}return e.abrupt("return");case 3:return t.setData({inOrderLive:!0}),setTimeout((function(){t.setData({inOrderLive:!1})}),1e3),e.next=7,t.subscribeMessage();case 7:t.gotopage();case 8:case"end":return e.stop()}}),e,t)})))()},orderLiveNoticeAndJoinGroup:function(){var t=this;return e(regeneratorRuntime.mark((function e(){var i;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(i=t.data.inOrderLive,!(void 0!==i&&i)){e.next=3;break}return e.abrupt("return");case 3:return t.setData({inOrderLive:!0}),setTimeout((function(){t.setData({inOrderLive:!1})}),1e3),e.next=7,t.subscribeMessage();case 7:t.gotopage();case 8:case"end":return e.stop()}}),e,t)})))()},orderLiveNoticeAndIndex:function(){var t=this;return e(regeneratorRuntime.mark((function e(){var i;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(i=t.data.inOrderLive,!(void 0!==i&&i)){e.next=3;break}return e.abrupt("return");case 3:return t.setData({inOrderLive:!0}),setTimeout((function(){t.setData({inOrderLive:!1})}),1e3),e.next=7,t.subscribeMessage();case 7:t.gotopage();case 8:case"end":return e.stop()}}),e,t)})))()},goIndex:function(){var t=this.data.group_activity_id;u.goto("/pages/performance-group/list/index?group_activity_id="+t+"&pagesource=4")},gotoCardPage:function(t){var e=t.currentTarget.dataset.jumper_url;u.goto(e)},gotoRulePage:function(){var t=this.data,e=t.group_activity_id,i=t.activityList,a=((void 0===i?{}:i)||{}).activity_rule_tang,r=void 0===a?"":a;this.stats("b_movie_k9wqho6l_mc",{group_activity_id:e});var o="/pages/webview/webview?url="+encodeURIComponent(r||"https://www.maoyan.com/rules/privacy?id=privacy_1695614509268")+"&noShare=true";u.goto(o)}})}();
},{isPage:true,isComponent:true,currentFile:'pages/performance-group/list/index.js'});require("pages/performance-group/list/index.js");$gwx56_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx56_XC_1 || [];
function gz$gwx56_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx56_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx56_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx56_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'ga-mine'])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'nullData']]],[[7],[3,'activityList']]],[[6],[[7],[3,'activityList']],[3,'length']]])
Z([3,'item'])
Z([[7],[3,'activityList']])
Z([3,'index'])
Z([3,'itemHanlder'])
Z([3,'ga-item scroll-view-stats'])
Z([[6],[[7],[3,'item']],[3,'activity_id']])
Z([[6],[[7],[3,'item']],[3,'status']])
Z([[6],[[7],[3,'item']],[3,'goods_id']])
Z([3,'b_movie_1fipinyb_mc'])
Z([[9],[[8],'group_activity_id',[[6],[[7],[3,'activity']],[3,'group_activity_id']]],[[8],'status',[[6],[[7],[3,'item']],[3,'status']]]])
Z([3,'b_movie_1fipinyb_mv'])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'status']],[1,0]])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'item']],[3,'status']],[1,0]],[[6],[[7],[3,'countdown']],[[7],[3,'index']]]])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'status']],[1,1]])
Z(z[13])
Z([[7],[3,'nullData']])
})(__WXML_GLOBAL__.ops_cached.$gwx56_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx56_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx56_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx56_XC_1=true;
var x=['./pages/performance-group/mine/index.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx56_XC_1_1()
var oHB=e_[x[0]].j
var xIB=_n('view')
_rz(z,xIB,'class',0,e,s,gg)
var oJB=_v()
_(xIB,oJB)
if(_oz(z,1,e,s,gg)){oJB.wxVkey=1
var fKB=_v()
_(oJB,fKB)
var cLB=function(oNB,hMB,cOB,gg){
var lQB=_mz(z,'view',['bindtap',5,'class',1,'data-activity_id',2,'data-activity_status',3,'data-goods_id',4,'data-val_bid',5,'data-val_lab',6,'data-view_bid',7],[],oNB,hMB,gg)
var aRB=_v()
_(lQB,aRB)
if(_oz(z,13,oNB,hMB,gg)){aRB.wxVkey=1
var bUB=_v()
_(aRB,bUB)
if(_oz(z,14,oNB,hMB,gg)){bUB.wxVkey=1
}
bUB.wxXCkey=1
}
else{aRB.wxVkey=2
}
var tSB=_v()
_(lQB,tSB)
if(_oz(z,15,oNB,hMB,gg)){tSB.wxVkey=1
}
var eTB=_v()
_(lQB,eTB)
if(_oz(z,16,oNB,hMB,gg)){eTB.wxVkey=1
}
aRB.wxXCkey=1
tSB.wxXCkey=1
eTB.wxXCkey=1
_(cOB,lQB)
return cOB
}
fKB.wxXCkey=2
_2z(z,3,cLB,e,s,gg,fKB,'item','index','index')
}
else if(_oz(z,17,e,s,gg)){oJB.wxVkey=2
}
oJB.wxXCkey=1
_(r,xIB)
_ic(x[1],e_,x[0],e,s,r,gg);
oHB.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx56_XC_1";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx56_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/performance-group/mine/index.wxml'] = [$gwx56_XC_1, './pages/performance-group/mine/index.wxml'];else __wxAppCode__['pages/performance-group/mine/index.wxml'] = $gwx56_XC_1( './pages/performance-group/mine/index.wxml' );
	;__wxRoute = "pages/performance-group/mine/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/performance-group/mine/index.js";define("pages/performance-group/mine/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function t(t){return t&&t.__esModule?t:{default:t}}var i=Object.assign||function(t){for(var i=1;i<arguments.length;i++){var e=arguments[i];for(var a in e)Object.prototype.hasOwnProperty.call(e,a)&&(t[a]=e[a])}return t},e=require("../_constant"),a=(t(require("../../../scripts/countdown")),t(require("../scripts/group-request"))),o=getApp();o.MoviePage({val_cid:"c_movie_s55junek",data:{activityList:[],hasMore:!0,myCount:0,timer:[],countdown:[],nullData:!1},onLoad:function(t){var e=this;o.checkLogin({success:function(){e.setData(i({},t,{userId:o.$user.userId,sharePath:"/pages/performance-group/list/index?group_activity_id="+t.group_activity_id,shareInfo:{description:["来拼团吧"]}}))}}),wx.hideShareMenu()},onShow:function(){var t=this;this.setData({hasMore:!0,activityList:[]},(function(){t.initData()}))},onUnload:function(){this.data.timer.map((function(t){clearInterval(t)}))},initData:function(){this.pageOpt={offset:0,limit:10,page:1},this.bottomRequest=!0,this.total=0,this.getMineList()},getMineList:function(){var t=this,e=this.data.group_activity_id,o=this.data.activityList,n=i({},this.pageOpt,{group_activity_id:e});a.default.getMineActivity(n).then((function(i){var e=i.total,a=i.list,n=i.share_image,s=i.share_title;t.total=e,o=o.concat(a),t.getTime(o),t.statusToWord(o),t.pageOpt.offset+=t.pageOpt.limit,t.setData({hasMore:e<o.length,shareInfo:{description:[s],pic:n}},(function(){t.bottomRequest=!0}))})).catch((function(i){t.reportError(i),t.setData({nullData:!0})}))},statusToWord:function(t){var i=this,a=t;(a=a.map((function(t,a){t.indentityWord=e.GA_ROLE[t.identity],t.statusInfo=e.GA_PRIZE_STATUS[t.status],t.btnWord=e.GA_BTN[t.status];var o=new Date(1e3*t.join_time),n=o.getFullYear(),s=i.addZero(o.getMonth()+1),r=i.addZero(o.getDate()),c=i.addZero(o.getHours()),d=i.addZero(o.getMinutes()),u=i.addZero(o.getSeconds());return t.join_time_word=n+"-"+s+"-"+r+" "+c+":"+d+":"+u+"参团",t}))).length||this.setData({nullData:!0}),this.setData({activityList:a})},getTime:function(t){var i=this,e=this.data,a=e.countdown,o=e.timer;t.map((function(e,n){if(0===e.status&&e.end_time-(new Date).getTime()/1e3>=0){i.loading(!0),a[n]=!0;var s=e.end_time-(new Date).getTime()/1e3;o[n]&&clearInterval(o[n]),o[n]=setInterval((function(){a[n]=i.calculTime(s),s-=1,i.setData({countdown:a},(function(){if(i.loading(!1),s<0){a[n]=!1;var e=t;e[n].status=2,i.setData({countdown:a,activityList:e}),clearInterval(o[n])}}))}),1e3)}}))},calculTime:function(t){return{seconds:this.addZero(Math.floor(t%60)),min:this.addZero(Math.floor(t/60%60)),hours:this.addZero(Math.floor(t/60/60))}},addZero:function(t){return t<10?"0"+t:t},myBtnHandler:function(t){var i=t.currentTarget.dataset,e=i.goods_id,a=i.activity_id,n=i.btn_status,s=this.data,r=s.movieId,c=s.group_activity_id;2!==n&&(0===n?o.goto("/pages/performance-group/list/index?goods_id="+e+"&activity_id="+a+"&movieId="+r+"&group_activity_id="+c):1===n&&(this.stats("b_movie_denm5aqp_mc",{custom:{click_type:1}}),o.goto("/pages/membercard/coupons")))},onReachBottom:function(t){if(this.bottomRequest){this.bottomRequest=!1;var i=this.data.activityList;this.total>i.length&&this.getMineList()}},itemHanlder:function(t){var i=t.currentTarget.dataset,e=i.goods_id,a=i.activity_id,n=this.data,s=n.movieId,r=n.group_activity_id;o.goto("/pages/performance-group/list/index?goods_id="+e+"&activity_id="+a+"&movieId="+s+"&group_activity_id="+r)},setRightActivityId:function(t){var i=t.currentTarget.dataset,e=i.goods_id,a=i.activity_id,o=this.data,n=o.movieId,s=o.group_activity_id;this.stats("b_movie_denm5aqp_mc",{custom:{click_type:0}}),this.setData({sharePath:"/pages/performance-group/list/index?goods_id="+e+"&activity_id="+a+"&movieId="+n+"&group_activity_id="+s})},onShareAppMessage:function(){var t=this.data,i=t.shareInfo,e=t.sharePath,a=i.description,o=i.pic;return{title:a[0],path:e,imageUrl:o}},onPullDownRefresh:function(){var t=this;this.setData({hasMore:!0,activityList:[]},(function(){t.initData()}))}})}();
},{isPage:true,isComponent:true,currentFile:'pages/performance-group/mine/index.js'});require("pages/performance-group/mine/index.js");