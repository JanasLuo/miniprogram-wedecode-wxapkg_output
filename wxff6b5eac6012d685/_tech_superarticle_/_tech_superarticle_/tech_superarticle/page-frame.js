var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";	__wxAppCode__['tech_superarticle/pages/comment/comment.json'] = {"backgroundColor":"#ffffff","usingComponents":{}};
		__wxAppCode__['tech_superarticle/pages/dashang/dashang.json'] = {"navigationBarBackgroundColor":"#E04847","usingComponents":{}};
		__wxAppCode__['tech_superarticle/pages/detail/detail.json'] = {"backgroundColor":"#f2f2f2","usingComponents":{}};
		__wxAppCode__['tech_superarticle/pages/list/list.json'] = {"navigationBarTitleText":"看一看","backgroundColor":"#f2f2f2","navigationBarTextStyle":"black","navigationBarBackgroundColor":"#FFFFFF","enablePullDownRefresh":true,"usingComponents":{}};
		__wxAppCode__['tech_superarticle/pages/tousu/tousu.json'] = {"navigationBarBackgroundColor":"#f2f2f2","navigationBarTextStyle":"black","navigationBarTitleText":"投诉","usingComponents":{}};
	;var __WXML_DEP__=__WXML_DEP__||{};__WXML_DEP__["./tech_superarticle/pages/detail/detail.wxml"]=["./tech_superarticle/pages/templates/view-cell.wxml","./utils/wxParse.wxml",];__WXML_DEP__["./tech_superarticle/pages/list/list.wxml"]=["./tech_superarticle/pages/templates/view-cell.wxml",];;var __LAZY_CODE_LOADING_CHUNK_MAP__=__LAZY_CODE_LOADING_CHUNK_MAP__||{};[['__COMMON__',['tech_superarticle/pages/templates/view-cell',]],['tech_superarticle/chunk_0',['tech_superarticle/pages/comment/comment',]],['tech_superarticle/chunk_1',['tech_superarticle/pages/dashang/dashang',]],['tech_superarticle/chunk_2',['tech_superarticle/pages/detail/detail',]],['tech_superarticle/chunk_3',['tech_superarticle/pages/list/list',]],['tech_superarticle/chunk_4',['tech_superarticle/pages/tousu/tousu',]],].forEach(function(a){(a[1]||[]).forEach(function(b){__LAZY_CODE_LOADING_CHUNK_MAP__[b]=__LAZY_CODE_LOADING_CHUNK_MAP__[b]||a[0]||''});});var __globalThis=(typeof __vd_version_info__!=='undefined'&&typeof __vd_version_info__.globalThis!=='undefined')?__vd_version_info__.globalThis:window;var __webviewId__=__webviewId__;var __wxAppCode__= __wxAppCode__||{};var __subPageFrameReady__=__globalThis.__subPageFrameReady__||function(){};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var __subPageFrameStartTime__=Date.now();;/*v0.5vv_20211229_syb_scopedata*/__globalThis.__wcc_version__='v0.5vv_20211229_syb_scopedata';__globalThis.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
var outerGlobal=typeof __globalThis==='undefined'?window:__globalThis;$gwx1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1 || [];
function gz$gwx1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_1)return __WXML_GLOBAL__.ops_cached.$gwx1_1
__WXML_GLOBAL__.ops_cached.$gwx1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'loadingCell'])
Z([3,'loadingTost'])
Z([3,'spinner'])
Z([3,'double-bounce1'])
Z([3,'double-bounce2'])
Z([3,'adcell'])
Z([[7],[3,'isAdExist']])
Z([3,'ad-area'])
Z([[2,'=='],[[7],[3,'adtype']],[1,1]])
Z([3,'changeAd'])
Z([3,'ad-close'])
Z([3,'aspectFit'])
Z([3,'../../resource/images/del.png'])
Z([[7],[3,'key']])
Z([3,'none'])
Z([3,'navigate'])
Z([[7],[3,'lj']])
Z([3,'miniProgram'])
Z([3,'develop'])
Z([3,'ad-img'])
Z([3,'widthFix'])
Z([[7],[3,'img']])
Z([[2,'=='],[[7],[3,'adtype']],[1,2]])
Z(z[9])
Z(z[10])
Z(z[11])
Z(z[12])
Z(z[14])
Z(z[15])
Z([a,[3,'../webview/webview?datasrc\x3d'],z[13]])
Z(z[19])
Z(z[20])
Z(z[21])
Z([[2,'=='],[[7],[3,'adtype']],[1,3]])
Z(z[9])
Z(z[10])
Z(z[11])
Z(z[12])
Z([3,'makePhoneCall'])
Z(z[19])
Z(z[13])
Z(z[20])
Z(z[21])
Z([[2,'=='],[[7],[3,'adtype']],[1,4]])
Z(z[14])
Z([3,'contact'])
Z(z[9])
Z([3,'ad-closeT'])
Z(z[11])
Z(z[12])
Z(z[19])
Z(z[20])
Z(z[21])
Z([3,'commentCell'])
Z(z[53])
Z([3,'weui-flex'])
Z([3,'userImg'])
Z([3,'avatar'])
Z([[7],[3,'heading']])
Z([3,'weui-flex__item'])
Z([3,'commentMsg'])
Z([3,'nickName'])
Z([a,[[7],[3,'nickname']]])
Z([3,'comText'])
Z([a,[[7],[3,'comment']]])
Z([3,'comZan'])
Z([3,'comZanBox'])
Z([[7],[3,'id']])
Z([[7],[3,'index']])
Z([[7],[3,'ping_status']])
Z([3,'icon_praise_gray'])
Z([[2,'?:'],[[2,'=='],[[7],[3,'ping_status']],[1,1]],[1,true],[1,false]])
Z([3,'../../resource/images/empty_heart.png'])
Z(z[70])
Z([[2,'?:'],[[2,'=='],[[7],[3,'ping_status']],[1,0]],[1,true],[1,false]])
Z([3,'../../resource/images/full_heart.png'])
Z([3,'comZanCount'])
Z([a,[[2,'?:'],[[2,'>'],[[7],[3,'pingzan_num']],[1,0]],[[7],[3,'pingzan_num']],[1,'']]])
Z([[2,'?:'],[[7],[3,'author_comment']],[1,true],[1,false]])
Z(z[55])
Z(z[56])
Z(z[57])
Z(z[59])
Z(z[60])
Z([3,'ver-scrol'])
Z([3,'author'])
Z([3,'作者'])
Z(z[63])
Z([a,[[6],[[7],[3,'author_comment']],[3,'comment']]])
Z([3,'toutiao'])
Z([3,'page__hd'])
Z([3,'page__title'])
Z([a,[[7],[3,'title']]])
Z([3,'weui-media-box weui-media-box_appmsg'])
Z([3,'weui-media-box__hd weui-media-box__hd_in-appmsg'])
Z([[2,'==='],[[7],[3,'appImg']],[1,'']])
Z([3,'weui-media-box__thumb fang'])
Z([3,'weui-media-box__thumb'])
Z([[7],[3,'appImg']])
Z([3,'weui-media-box__bd weui-media-box__bd_in-appmsg'])
Z([3,'weui-media-box__title'])
Z([a,[[7],[3,'appName']]])
Z([3,'weui-media-box__desc'])
Z([a,[[7],[3,'creatTime']]])
Z([3,'loadMore_line'])
Z([3,'weui-loadmore weui-loadmore_line weui-loadmore_dot'])
Z([3,'weui-loadmore__tips weui-loadmore__tips_in-line weui-loadmore__tips_in-dot'])
Z([3,'loadMore_loading'])
Z([3,'weui-loadmore'])
Z([3,'weui-loading'])
Z([3,'weui-loadmore__tips'])
Z([3,'正在加载'])
Z([3,'viewCell'])
Z([[2,'=='],[[7],[3,'ad']],[1,0]])
Z([[2,'?:'],[[2,'=='],[[7],[3,'type']],[1,1]],[1,true],[1,false]])
Z([3,'weui-panel__bd'])
Z([[2,'=='],[[7],[3,'webview']],[1,0]])
Z(z[93])
Z([3,'weui-cell_active'])
Z([3,'border-bottom:1px solid #eee;padding:20rpx 0;margin:0rpx 20rpx;'])
Z([a,[3,'../detail/detail?id\x3d'],z[67],[3,'\x26title\x3d'],[[7],[3,'title']]])
Z(z[94])
Z([3,'margin-left:0;'])
Z([[2,'==='],[[7],[3,'img']],[1,'']])
Z(z[96])
Z([3,'aspectFill'])
Z(z[97])
Z(z[125])
Z(z[21])
Z(z[99])
Z([3,'margin-top:-20rpx;margin-left:1rem;'])
Z([3,'weui-media-box__titleT'])
Z([a,z[92][1]])
Z([3,'time'])
Z([3,'display:flex;justify-content:space-between;'])
Z([3,'font-size:12px;color:#999;'])
Z([a,[[7],[3,'jiange']]])
Z([a,[[2,'?:'],[[2,'>='],[[7],[3,'v_num']],[1,100000]],[1,'100000+'],[[7],[3,'v_num']]],[3,'人阅读']])
Z(z[133])
Z([a,[[7],[3,'num']],[3,'人评论']])
Z([[2,'=='],[[7],[3,'webview']],[1,1]])
Z(z[93])
Z(z[118])
Z([a,z[29][1],[[7],[3,'url']],[3,'\x26id\x3d'],z[67]])
Z(z[99])
Z([3,'margin-top:-20rpx'])
Z(z[131])
Z([a,z[92][1]])
Z(z[85])
Z([a,[[7],[3,'author']]])
Z(z[133])
Z([a,z[137][1]])
Z(z[137][2])
Z(z[133])
Z([a,[[7],[3,'createtime']]])
Z(z[94])
Z(z[123])
Z(z[96])
Z(z[125])
Z(z[97])
Z(z[125])
Z(z[21])
Z([[2,'?:'],[[2,'=='],[[7],[3,'type']],[1,2]],[1,true],[1,false]])
Z(z[115])
Z(z[116])
Z(z[93])
Z(z[118])
Z([3,'display:block;padding-top:15rpx;'])
Z([a,z[120][1],z[67],z[120][3],z[120][4]])
Z(z[131])
Z([3,'margin-bottom:20rpx;'])
Z([a,z[92][1]])
Z(z[94])
Z([3,'margin:0 auto 20rpx;float:none;width:700rpx;height:350rpx'])
Z(z[123])
Z(z[96])
Z(z[125])
Z([3,'width:100%'])
Z(z[97])
Z(z[125])
Z(z[21])
Z(z[177])
Z(z[99])
Z([3,'overflow:auto;margin-top:1rem;border-bottom:1px solid #eee;padding-bottom:1rem;'])
Z([3,'font-size:12px;color:#999;float:left;'])
Z([a,z[136][1]])
Z(z[133])
Z([3,'float:right;'])
Z([a,z[137][1]])
Z(z[137][2])
Z(z[133])
Z(z[187])
Z([a,z[139][1],z[139][2]])
Z(z[140])
Z(z[93])
Z(z[118])
Z([a,z[29][1],z[143][2],z[143][3],z[67]])
Z(z[99])
Z(z[145])
Z(z[131])
Z([a,z[92][1]])
Z(z[85])
Z([a,z[149][1]])
Z(z[133])
Z([a,z[137][1]])
Z(z[137][2])
Z(z[133])
Z([a,z[154][1]])
Z(z[94])
Z(z[123])
Z(z[96])
Z(z[125])
Z(z[97])
Z(z[125])
Z(z[21])
Z([[2,'?:'],[[2,'=='],[[7],[3,'type']],[1,3]],[1,true],[1,false]])
Z(z[115])
Z(z[116])
Z([3,'media-box'])
Z([a,z[120][1],z[67],z[120][3],z[120][4]])
Z(z[99])
Z(z[131])
Z([a,z[92][1]])
Z([3,'midBox'])
Z([[7],[3,'imgs']])
Z(z[68])
Z([3,'midImgbox'])
Z([3,'midImg'])
Z(z[125])
Z([[7],[3,'item']])
Z(z[85])
Z([a,z[149][1]])
Z(z[133])
Z([a,z[137][1]])
Z(z[137][2])
Z(z[133])
Z([a,z[154][1]])
Z(z[140])
Z(z[218])
Z([a,z[29][1],z[143][2],z[143][3],z[67]])
Z(z[99])
Z(z[131])
Z([a,z[92][1]])
Z(z[223])
Z(z[224])
Z(z[68])
Z(z[226])
Z(z[227])
Z(z[125])
Z(z[229])
Z(z[85])
Z([a,z[149][1]])
Z(z[133])
Z([a,z[137][1]])
Z(z[137][2])
Z(z[133])
Z([a,z[154][1]])
Z([[2,'=='],[[7],[3,'ad']],[1,1]])
Z([3,'ad_list'])
Z([[7],[3,'ad_id']])
})(__WXML_GLOBAL__.ops_cached.$gwx1_1);return __WXML_GLOBAL__.ops_cached.$gwx1_1
}
__WXML_GLOBAL__.ops_set.$gwx1=z;
__WXML_GLOBAL__.ops_init.$gwx1=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=['./tech_superarticle/pages/templates/view-cell.wxml'];d_[x[0]]={}
d_[x[0]]["loadingCell"]=function(e,s,r,gg){
var z=gz$gwx1_1()
var b=x[0]+':loadingCell'
r.wxVkey=b
gg.f=$gdc(f_["./tech_superarticle/pages/templates/view-cell.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',1,e,s,gg)
var xC=_n('view')
_rz(z,xC,'class',2,e,s,gg)
var oD=_n('view')
_rz(z,oD,'class',3,e,s,gg)
_(xC,oD)
var fE=_n('view')
_rz(z,fE,'class',4,e,s,gg)
_(xC,fE)
_(oB,xC)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["adcell"]=function(e,s,r,gg){
var z=gz$gwx1_1()
var b=x[0]+':adcell'
r.wxVkey=b
gg.f=$gdc(f_["./tech_superarticle/pages/templates/view-cell.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,6,e,s,gg)){oB.wxVkey=1
var xC=_n('view')
_rz(z,xC,'class',7,e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,8,e,s,gg)){oD.wxVkey=1
var oH=_mz(z,'image',['bindtap',9,'class',1,'mode',2,'src',3],[],e,s,gg)
_(oD,oH)
var cI=_mz(z,'navigator',['appId',13,'hoverClass',1,'openType',2,'path',3,'target',4,'version',5],[],e,s,gg)
var oJ=_mz(z,'image',['class',19,'mode',1,'src',2],[],e,s,gg)
_(cI,oJ)
_(oD,cI)
}
var fE=_v()
_(xC,fE)
if(_oz(z,22,e,s,gg)){fE.wxVkey=1
var lK=_mz(z,'image',['bindtap',23,'class',1,'mode',2,'src',3],[],e,s,gg)
_(fE,lK)
var aL=_mz(z,'navigator',['hoverClass',27,'openType',1,'url',2],[],e,s,gg)
var tM=_mz(z,'image',['class',30,'mode',1,'src',2],[],e,s,gg)
_(aL,tM)
_(fE,aL)
}
var cF=_v()
_(xC,cF)
if(_oz(z,33,e,s,gg)){cF.wxVkey=1
var eN=_mz(z,'image',['bindtap',34,'class',1,'mode',2,'src',3],[],e,s,gg)
_(cF,eN)
var bO=_mz(z,'image',['bindtap',38,'class',1,'data-phonenum',2,'mode',3,'src',4],[],e,s,gg)
_(cF,bO)
}
var hG=_v()
_(xC,hG)
if(_oz(z,43,e,s,gg)){hG.wxVkey=1
var oP=_mz(z,'button',['hoverClass',44,'openType',1],[],e,s,gg)
var xQ=_mz(z,'image',['catchtap',46,'class',1,'mode',2,'src',3],[],e,s,gg)
_(oP,xQ)
var oR=_mz(z,'image',['class',50,'mode',1,'src',2],[],e,s,gg)
_(oP,oR)
_(hG,oP)
}
oD.wxXCkey=1
fE.wxXCkey=1
cF.wxXCkey=1
hG.wxXCkey=1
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
d_[x[0]]["commentCell"]=function(e,s,r,gg){
var z=gz$gwx1_1()
var b=x[0]+':commentCell'
r.wxVkey=b
gg.f=$gdc(f_["./tech_superarticle/pages/templates/view-cell.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',54,e,s,gg)
var oD=_n('view')
_rz(z,oD,'class',55,e,s,gg)
var fE=_n('view')
var cF=_n('view')
_rz(z,cF,'class',56,e,s,gg)
var hG=_mz(z,'image',['class',57,'src',1],[],e,s,gg)
_(cF,hG)
_(fE,cF)
_(oD,fE)
var oH=_n('view')
_rz(z,oH,'class',59,e,s,gg)
var cI=_n('view')
_rz(z,cI,'class',60,e,s,gg)
var oJ=_n('text')
_rz(z,oJ,'class',61,e,s,gg)
var lK=_oz(z,62,e,s,gg)
_(oJ,lK)
_(cI,oJ)
var aL=_n('text')
_rz(z,aL,'class',63,e,s,gg)
var tM=_oz(z,64,e,s,gg)
_(aL,tM)
_(cI,aL)
_(oH,cI)
_(oD,oH)
var eN=_n('view')
var bO=_mz(z,'view',['bindtap',65,'class',1,'data-id',2,'data-index',3,'data-status',4],[],e,s,gg)
var oP=_mz(z,'image',['class',70,'hidden',1,'src',2],[],e,s,gg)
_(bO,oP)
var xQ=_mz(z,'image',['class',73,'hidden',1,'src',2],[],e,s,gg)
_(bO,xQ)
var oR=_n('text')
_rz(z,oR,'class',76,e,s,gg)
var fS=_oz(z,77,e,s,gg)
_(oR,fS)
_(bO,oR)
_(eN,bO)
_(oD,eN)
_(oB,oD)
var xC=_v()
_(oB,xC)
if(_oz(z,78,e,s,gg)){xC.wxVkey=1
var cT=_n('view')
_rz(z,cT,'class',79,e,s,gg)
var hU=_n('view')
var oV=_n('view')
_rz(z,oV,'class',80,e,s,gg)
var cW=_n('view')
_rz(z,cW,'class',81,e,s,gg)
_(oV,cW)
_(hU,oV)
_(cT,hU)
var oX=_n('view')
_rz(z,oX,'class',82,e,s,gg)
var lY=_n('view')
_rz(z,lY,'class',83,e,s,gg)
var aZ=_n('view')
_rz(z,aZ,'class',84,e,s,gg)
_(lY,aZ)
var t1=_n('view')
_rz(z,t1,'class',85,e,s,gg)
var e2=_oz(z,86,e,s,gg)
_(t1,e2)
_(lY,t1)
var b3=_n('view')
_rz(z,b3,'class',87,e,s,gg)
var o4=_oz(z,88,e,s,gg)
_(b3,o4)
_(lY,b3)
_(oX,lY)
_(cT,oX)
var x5=_n('view')
_(cT,x5)
_(xC,cT)
}
xC.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["toutiao"]=function(e,s,r,gg){
var z=gz$gwx1_1()
var b=x[0]+':toutiao'
r.wxVkey=b
gg.f=$gdc(f_["./tech_superarticle/pages/templates/view-cell.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',90,e,s,gg)
var xC=_n('view')
_rz(z,xC,'class',91,e,s,gg)
var oD=_oz(z,92,e,s,gg)
_(xC,oD)
_(oB,xC)
var fE=_n('view')
_rz(z,fE,'class',93,e,s,gg)
var cF=_n('view')
_rz(z,cF,'class',94,e,s,gg)
var hG=_v()
_(cF,hG)
if(_oz(z,95,e,s,gg)){hG.wxVkey=1
var oH=_n('image')
_rz(z,oH,'class',96,e,s,gg)
_(hG,oH)
}
else{hG.wxVkey=2
var cI=_mz(z,'image',['class',97,'src',1],[],e,s,gg)
_(hG,cI)
}
hG.wxXCkey=1
_(fE,cF)
var oJ=_n('view')
_rz(z,oJ,'class',99,e,s,gg)
var lK=_n('view')
_rz(z,lK,'class',100,e,s,gg)
var aL=_oz(z,101,e,s,gg)
_(lK,aL)
_(oJ,lK)
var tM=_n('view')
_rz(z,tM,'class',102,e,s,gg)
var eN=_oz(z,103,e,s,gg)
_(tM,eN)
_(oJ,tM)
_(fE,oJ)
_(oB,fE)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["loadMore_line"]=function(e,s,r,gg){
var z=gz$gwx1_1()
var b=x[0]+':loadMore_line'
r.wxVkey=b
gg.f=$gdc(f_["./tech_superarticle/pages/templates/view-cell.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',105,e,s,gg)
var xC=_n('view')
_rz(z,xC,'class',106,e,s,gg)
_(oB,xC)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["loadMore_loading"]=function(e,s,r,gg){
var z=gz$gwx1_1()
var b=x[0]+':loadMore_loading'
r.wxVkey=b
gg.f=$gdc(f_["./tech_superarticle/pages/templates/view-cell.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',108,e,s,gg)
var xC=_n('view')
_rz(z,xC,'class',109,e,s,gg)
_(oB,xC)
var oD=_n('view')
_rz(z,oD,'class',110,e,s,gg)
var fE=_oz(z,111,e,s,gg)
_(oD,fE)
_(oB,oD)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["viewCell"]=function(e,s,r,gg){
var z=gz$gwx1_1()
var b=x[0]+':viewCell'
r.wxVkey=b
gg.f=$gdc(f_["./tech_superarticle/pages/templates/view-cell.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,113,e,s,gg)){oB.wxVkey=1
var xC=_v()
_(oB,xC)
if(_oz(z,114,e,s,gg)){xC.wxVkey=1
var cF=_n('view')
_rz(z,cF,'class',115,e,s,gg)
var hG=_v()
_(cF,hG)
if(_oz(z,116,e,s,gg)){hG.wxVkey=1
var cI=_mz(z,'navigator',['class',117,'hoverClass',1,'style',2,'url',3],[],e,s,gg)
var oJ=_mz(z,'view',['class',121,'style',1],[],e,s,gg)
var lK=_v()
_(oJ,lK)
if(_oz(z,123,e,s,gg)){lK.wxVkey=1
var aL=_mz(z,'image',['class',124,'mode',1],[],e,s,gg)
_(lK,aL)
}
else{lK.wxVkey=2
var tM=_mz(z,'image',['class',126,'mode',1,'src',2],[],e,s,gg)
_(lK,tM)
}
lK.wxXCkey=1
_(cI,oJ)
var eN=_mz(z,'view',['class',129,'style',1],[],e,s,gg)
var bO=_n('view')
_rz(z,bO,'class',131,e,s,gg)
var oP=_oz(z,132,e,s,gg)
_(bO,oP)
_(eN,bO)
var xQ=_mz(z,'view',['class',133,'style',1],[],e,s,gg)
var oR=_n('view')
_rz(z,oR,'style',135,e,s,gg)
var fS=_oz(z,136,e,s,gg)
_(oR,fS)
_(xQ,oR)
var cT=_n('text')
var hU=_oz(z,137,e,s,gg)
_(cT,hU)
_(xQ,cT)
var oV=_n('view')
_rz(z,oV,'class',138,e,s,gg)
var cW=_oz(z,139,e,s,gg)
_(oV,cW)
_(xQ,oV)
_(eN,xQ)
_(cI,eN)
_(hG,cI)
}
var oH=_v()
_(cF,oH)
if(_oz(z,140,e,s,gg)){oH.wxVkey=1
var oX=_mz(z,'navigator',['class',141,'hoverClass',1,'url',2],[],e,s,gg)
var lY=_mz(z,'view',['class',144,'style',1],[],e,s,gg)
var aZ=_n('view')
_rz(z,aZ,'class',146,e,s,gg)
var t1=_oz(z,147,e,s,gg)
_(aZ,t1)
_(lY,aZ)
var e2=_n('view')
_rz(z,e2,'class',148,e,s,gg)
var b3=_oz(z,149,e,s,gg)
_(e2,b3)
_(lY,e2)
var o4=_n('view')
_rz(z,o4,'class',150,e,s,gg)
var x5=_n('text')
var o6=_oz(z,151,e,s,gg)
_(x5,o6)
_(o4,x5)
var f7=_oz(z,152,e,s,gg)
_(o4,f7)
_(lY,o4)
var c8=_n('view')
_rz(z,c8,'class',153,e,s,gg)
var h9=_oz(z,154,e,s,gg)
_(c8,h9)
_(lY,c8)
_(oX,lY)
var o0=_n('view')
_rz(z,o0,'class',155,e,s,gg)
var cAB=_v()
_(o0,cAB)
if(_oz(z,156,e,s,gg)){cAB.wxVkey=1
var oBB=_mz(z,'image',['class',157,'mode',1],[],e,s,gg)
_(cAB,oBB)
}
else{cAB.wxVkey=2
var lCB=_mz(z,'image',['class',159,'mode',1,'src',2],[],e,s,gg)
_(cAB,lCB)
}
cAB.wxXCkey=1
_(oX,o0)
_(oH,oX)
}
hG.wxXCkey=1
oH.wxXCkey=1
_(xC,cF)
}
var oD=_v()
_(oB,oD)
if(_oz(z,162,e,s,gg)){oD.wxVkey=1
var aDB=_n('view')
_rz(z,aDB,'class',163,e,s,gg)
var tEB=_v()
_(aDB,tEB)
if(_oz(z,164,e,s,gg)){tEB.wxVkey=1
var bGB=_mz(z,'navigator',['class',165,'hoverClass',1,'style',2,'url',3],[],e,s,gg)
var oHB=_mz(z,'view',['class',169,'style',1],[],e,s,gg)
var xIB=_oz(z,171,e,s,gg)
_(oHB,xIB)
_(bGB,oHB)
var oJB=_mz(z,'view',['class',172,'style',1],[],e,s,gg)
var fKB=_v()
_(oJB,fKB)
if(_oz(z,174,e,s,gg)){fKB.wxVkey=1
var cLB=_mz(z,'image',['class',175,'mode',1,'style',2],[],e,s,gg)
_(fKB,cLB)
}
else{fKB.wxVkey=2
var hMB=_mz(z,'image',['class',178,'mode',1,'src',2,'style',3],[],e,s,gg)
_(fKB,hMB)
}
fKB.wxXCkey=1
_(bGB,oJB)
var oNB=_mz(z,'view',['class',182,'style',1],[],e,s,gg)
var cOB=_n('view')
_rz(z,cOB,'style',184,e,s,gg)
var oPB=_oz(z,185,e,s,gg)
_(cOB,oPB)
_(oNB,cOB)
var lQB=_mz(z,'view',['class',186,'style',1],[],e,s,gg)
var aRB=_n('text')
var tSB=_oz(z,188,e,s,gg)
_(aRB,tSB)
_(lQB,aRB)
var eTB=_oz(z,189,e,s,gg)
_(lQB,eTB)
_(oNB,lQB)
var bUB=_mz(z,'view',['class',190,'style',1],[],e,s,gg)
var oVB=_oz(z,192,e,s,gg)
_(bUB,oVB)
_(oNB,bUB)
_(bGB,oNB)
_(tEB,bGB)
}
var eFB=_v()
_(aDB,eFB)
if(_oz(z,193,e,s,gg)){eFB.wxVkey=1
var xWB=_mz(z,'navigator',['class',194,'hoverClass',1,'url',2],[],e,s,gg)
var oXB=_mz(z,'view',['class',197,'style',1],[],e,s,gg)
var fYB=_n('view')
_rz(z,fYB,'class',199,e,s,gg)
var cZB=_oz(z,200,e,s,gg)
_(fYB,cZB)
_(oXB,fYB)
var h1B=_n('view')
_rz(z,h1B,'class',201,e,s,gg)
var o2B=_oz(z,202,e,s,gg)
_(h1B,o2B)
_(oXB,h1B)
var c3B=_n('view')
_rz(z,c3B,'class',203,e,s,gg)
var o4B=_n('text')
var l5B=_oz(z,204,e,s,gg)
_(o4B,l5B)
_(c3B,o4B)
var a6B=_oz(z,205,e,s,gg)
_(c3B,a6B)
_(oXB,c3B)
var t7B=_n('view')
_rz(z,t7B,'class',206,e,s,gg)
var e8B=_oz(z,207,e,s,gg)
_(t7B,e8B)
_(oXB,t7B)
_(xWB,oXB)
var b9B=_n('view')
_rz(z,b9B,'class',208,e,s,gg)
var o0B=_v()
_(b9B,o0B)
if(_oz(z,209,e,s,gg)){o0B.wxVkey=1
var xAC=_mz(z,'image',['class',210,'mode',1],[],e,s,gg)
_(o0B,xAC)
}
else{o0B.wxVkey=2
var oBC=_mz(z,'image',['class',212,'mode',1,'src',2],[],e,s,gg)
_(o0B,oBC)
}
o0B.wxXCkey=1
_(xWB,b9B)
_(eFB,xWB)
}
tEB.wxXCkey=1
eFB.wxXCkey=1
_(oD,aDB)
}
var fE=_v()
_(oB,fE)
if(_oz(z,215,e,s,gg)){fE.wxVkey=1
var fCC=_n('view')
_rz(z,fCC,'class',216,e,s,gg)
var cDC=_v()
_(fCC,cDC)
if(_oz(z,217,e,s,gg)){cDC.wxVkey=1
var oFC=_mz(z,'navigator',['class',218,'url',1],[],e,s,gg)
var cGC=_n('view')
_rz(z,cGC,'class',220,e,s,gg)
var oHC=_n('view')
_rz(z,oHC,'class',221,e,s,gg)
var lIC=_oz(z,222,e,s,gg)
_(oHC,lIC)
_(cGC,oHC)
_(oFC,cGC)
var aJC=_n('view')
_rz(z,aJC,'class',223,e,s,gg)
var tKC=_v()
_(aJC,tKC)
var eLC=function(oNC,bMC,xOC,gg){
var fQC=_n('view')
_rz(z,fQC,'class',226,oNC,bMC,gg)
var cRC=_mz(z,'image',['class',227,'mode',1,'src',2],[],oNC,bMC,gg)
_(fQC,cRC)
_(xOC,fQC)
return xOC
}
tKC.wxXCkey=2
_2z(z,224,eLC,e,s,gg,tKC,'item','index','{{index}}')
_(oFC,aJC)
var hSC=_n('view')
var oTC=_n('view')
_rz(z,oTC,'class',230,e,s,gg)
var cUC=_oz(z,231,e,s,gg)
_(oTC,cUC)
_(hSC,oTC)
var oVC=_n('view')
_rz(z,oVC,'class',232,e,s,gg)
var lWC=_n('text')
var aXC=_oz(z,233,e,s,gg)
_(lWC,aXC)
_(oVC,lWC)
var tYC=_oz(z,234,e,s,gg)
_(oVC,tYC)
_(hSC,oVC)
var eZC=_n('view')
_rz(z,eZC,'class',235,e,s,gg)
var b1C=_oz(z,236,e,s,gg)
_(eZC,b1C)
_(hSC,eZC)
_(oFC,hSC)
_(cDC,oFC)
}
var hEC=_v()
_(fCC,hEC)
if(_oz(z,237,e,s,gg)){hEC.wxVkey=1
var o2C=_mz(z,'navigator',['class',238,'url',1],[],e,s,gg)
var x3C=_n('view')
_rz(z,x3C,'class',240,e,s,gg)
var o4C=_n('view')
_rz(z,o4C,'class',241,e,s,gg)
var f5C=_oz(z,242,e,s,gg)
_(o4C,f5C)
_(x3C,o4C)
_(o2C,x3C)
var c6C=_n('view')
_rz(z,c6C,'class',243,e,s,gg)
var h7C=_v()
_(c6C,h7C)
var o8C=function(o0C,c9C,lAD,gg){
var tCD=_n('view')
_rz(z,tCD,'class',246,o0C,c9C,gg)
var eDD=_mz(z,'image',['class',247,'mode',1,'src',2],[],o0C,c9C,gg)
_(tCD,eDD)
_(lAD,tCD)
return lAD
}
h7C.wxXCkey=2
_2z(z,244,o8C,e,s,gg,h7C,'item','index','{{index}}')
_(o2C,c6C)
var bED=_n('view')
var oFD=_n('view')
_rz(z,oFD,'class',250,e,s,gg)
var xGD=_oz(z,251,e,s,gg)
_(oFD,xGD)
_(bED,oFD)
var oHD=_n('view')
_rz(z,oHD,'class',252,e,s,gg)
var fID=_n('text')
var cJD=_oz(z,253,e,s,gg)
_(fID,cJD)
_(oHD,fID)
var hKD=_oz(z,254,e,s,gg)
_(oHD,hKD)
_(bED,oHD)
var oLD=_n('view')
_rz(z,oLD,'class',255,e,s,gg)
var cMD=_oz(z,256,e,s,gg)
_(oLD,cMD)
_(bED,oLD)
_(o2C,bED)
_(hEC,o2C)
}
cDC.wxXCkey=1
hEC.wxXCkey=1
_(fE,fCC)
}
xC.wxXCkey=1
oD.wxXCkey=1
fE.wxXCkey=1
}
else if(_oz(z,257,e,s,gg)){oB.wxVkey=2
var oND=_n('view')
_rz(z,oND,'class',258,e,s,gg)
var lOD=_n('ad')
_rz(z,lOD,'unitId',259,e,s,gg)
_(oND,lOD)
_(oB,oND)
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx1_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tech_superarticle/pages/templates/view-cell.wxml'] = [$gwx1, './tech_superarticle/pages/templates/view-cell.wxml'];else __wxAppCode__['tech_superarticle/pages/templates/view-cell.wxml'] = $gwx1( './tech_superarticle/pages/templates/view-cell.wxml' );
	;var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){var BASE_DEVICE_WIDTH = 750;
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
setCssToHead([])();setCssToHead([],undefined,{path:"./tech_superarticle/app.wxss"})();;__wxAppCode__['tech_superarticle/pages/templates/view-cell.wxss'] = setCssToHead([],undefined,{path:"./tech_superarticle/pages/templates/view-cell.wxss"});;}var __subPageFrameEndTime__=Date.now();__subPageFrameReady__('/tech_superarticle/');$gwx1_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_0 || [];
function gz$gwx1_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'articleInfo'])
Z([3,'art_title'])
Z([a,[[7],[3,'title']]])
Z([3,'getValue'])
Z([3,'comContent'])
Z([3,'-1'])
Z([3,'留言将由管理员筛选后显示，对所有人可见'])
Z([3,'sum'])
Z([3,'sumnBtn'])
Z([3,'primary'])
Z([3,'留言'])
Z([3,'weui-footer weui-footer_fixed-bottom'])
Z([3,'weui-footer__text'])
Z([a,[3,'Copyright ©'],[[7],[3,'appname']]])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_0=true;
var x=['./tech_superarticle/pages/comment/comment.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_0_1()
var xC=_n('view')
_rz(z,xC,'class',0,e,s,gg)
var oD=_n('text')
_rz(z,oD,'class',1,e,s,gg)
var fE=_oz(z,2,e,s,gg)
_(oD,fE)
_(xC,oD)
_(r,xC)
var cF=_mz(z,'textarea',['bindinput',3,'class',1,'maxlength',2,'placeholder',3],[],e,s,gg)
_(r,cF)
var hG=_mz(z,'button',['bindtap',7,'class',1,'type',2],[],e,s,gg)
var oH=_oz(z,10,e,s,gg)
_(hG,oH)
_(r,hG)
var cI=_n('view')
_rz(z,cI,'class',11,e,s,gg)
var oJ=_n('view')
_rz(z,oJ,'class',12,e,s,gg)
var lK=_oz(z,13,e,s,gg)
_(oJ,lK)
_(cI,oJ)
_(r,cI)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tech_superarticle/pages/comment/comment.wxml'] = [$gwx1_XC_0, './tech_superarticle/pages/comment/comment.wxml'];else __wxAppCode__['tech_superarticle/pages/comment/comment.wxml'] = $gwx1_XC_0( './tech_superarticle/pages/comment/comment.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['tech_superarticle/pages/comment/comment.wxss'] = setCssToHead([".",[1],"articleInfo{font-size:",[0,30],";font-weight:400;padding:",[0,40]," ",[0,20]," ",[0,20]," ",[0,10],"}\n.",[1],"art_title{padding:0 ",[0,0],"}\n.",[1],"comContent{background:#f2f2f2;font-size:",[0,30],";height:",[0,200],";padding:",[0,10],";width:100%}\n.",[1],"sumnBtn{font-size:",[0,30],";height:",[0,70],";line-height:",[0,70],";margin-left:5%;margin-top:",[0,20],";width:90%}\n",],undefined,{path:"./tech_superarticle/pages/comment/comment.wxss"});
}$gwx1_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_1 || [];
function gz$gwx1_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'userbg'])
Z([3,'user-contont'])
Z([3,'user-name'])
Z([[2,'!=='],[[7],[3,'imageSrc']],[1,'']])
Z([[7],[3,'imageSrc']])
Z([3,'../../../image/sign/tennis1.png'])
Z([a,[[7],[3,'imageName']]])
Z([3,'moeny'])
Z([[7],[3,'Marr']])
Z([[7],[3,'index']])
Z([[2,'=='],[[7],[3,'getinfo']],[1,1]])
Z([3,'updateUserInfo'])
Z([3,'action'])
Z(z[9])
Z([1,false])
Z([3,'getUserInfo'])
Z([3,'mini'])
Z([3,'warn'])
Z([a,[[7],[3,'item']],[3,'元']])
Z([3,'otherFn'])
Z([3,'other'])
Z([3,'打赏金额'])
Z([[7],[3,'close']])
Z([3,'mask'])
Z([3,'mask-back'])
Z([3,'mask-text'])
Z([3,'title'])
Z([3,'closeFn'])
Z([3,'../../resource/images/close.png'])
Z(z[21])
Z([3,'txmoeny'])
Z([3,'inputFn'])
Z([3,'请输入打赏金额'])
Z([3,'digit'])
Z(z[10])
Z(z[11])
Z([3,'sumBtn'])
Z([1,true])
Z(z[15])
Z(z[16])
Z([3,'primary'])
Z([3,'赞赏'])
Z([[2,'=='],[[7],[3,'getinfo']],[1,0]])
Z([3,'smReward'])
Z(z[36])
Z(z[16])
Z(z[40])
Z(z[41])
Z([3,'weui-footer weui-footer_fixed-bottom'])
Z([3,'weui-footer__text'])
Z([a,[3,'Copyright ©'],[[7],[3,'copyright']]])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_1=true;
var x=['./tech_superarticle/pages/dashang/dashang.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_1_1()
var eN=_n('view')
_rz(z,eN,'class',0,e,s,gg)
_(r,eN)
var bO=_n('view')
_rz(z,bO,'class',1,e,s,gg)
var oP=_n('view')
_rz(z,oP,'class',2,e,s,gg)
var xQ=_v()
_(oP,xQ)
if(_oz(z,3,e,s,gg)){xQ.wxVkey=1
var oR=_n('image')
_rz(z,oR,'src',4,e,s,gg)
_(xQ,oR)
}
else{xQ.wxVkey=2
var fS=_n('image')
_rz(z,fS,'src',5,e,s,gg)
_(xQ,fS)
}
var cT=_n('text')
var hU=_oz(z,6,e,s,gg)
_(cT,hU)
_(oP,cT)
xQ.wxXCkey=1
_(bO,oP)
_(r,bO)
var oV=_n('view')
_rz(z,oV,'class',7,e,s,gg)
var cW=_v()
_(oV,cW)
var oX=function(aZ,lY,t1,gg){
var b3=_v()
_(t1,b3)
if(_oz(z,10,aZ,lY,gg)){b3.wxVkey=1
var o4=_mz(z,'button',['bindgetuserinfo',11,'class',1,'data-id',2,'data-other',3,'openType',4,'size',5,'type',6],[],aZ,lY,gg)
var x5=_oz(z,18,aZ,lY,gg)
_(o4,x5)
_(b3,o4)
}
b3.wxXCkey=1
return t1
}
cW.wxXCkey=2
_2z(z,8,oX,e,s,gg,cW,'item','index','{{index}}')
_(r,oV)
var o6=_mz(z,'view',['bindtap',19,'class',1],[],e,s,gg)
var f7=_oz(z,21,e,s,gg)
_(o6,f7)
_(r,o6)
var tM=_v()
_(r,tM)
if(_oz(z,22,e,s,gg)){tM.wxVkey=1
var c8=_n('view')
_rz(z,c8,'class',23,e,s,gg)
var h9=_n('view')
_rz(z,h9,'class',24,e,s,gg)
_(c8,h9)
var o0=_n('view')
_rz(z,o0,'class',25,e,s,gg)
var lCB=_n('view')
_rz(z,lCB,'class',26,e,s,gg)
var aDB=_mz(z,'image',['bindtap',27,'src',1],[],e,s,gg)
_(lCB,aDB)
var tEB=_n('text')
var eFB=_oz(z,29,e,s,gg)
_(tEB,eFB)
_(lCB,tEB)
_(o0,lCB)
var bGB=_n('view')
_rz(z,bGB,'class',30,e,s,gg)
var oHB=_mz(z,'input',['bindinput',31,'placeholder',1,'type',2],[],e,s,gg)
_(bGB,oHB)
_(o0,bGB)
var cAB=_v()
_(o0,cAB)
if(_oz(z,34,e,s,gg)){cAB.wxVkey=1
var xIB=_mz(z,'button',['bindgetuserinfo',35,'class',1,'data-other',2,'openType',3,'size',4,'type',5],[],e,s,gg)
var oJB=_oz(z,41,e,s,gg)
_(xIB,oJB)
_(cAB,xIB)
}
var oBB=_v()
_(o0,oBB)
if(_oz(z,42,e,s,gg)){oBB.wxVkey=1
var fKB=_mz(z,'button',['bindtap',43,'class',1,'size',2,'type',3],[],e,s,gg)
var cLB=_oz(z,47,e,s,gg)
_(fKB,cLB)
_(oBB,fKB)
}
cAB.wxXCkey=1
oBB.wxXCkey=1
_(c8,o0)
_(tM,c8)
}
var hMB=_n('view')
_rz(z,hMB,'class',48,e,s,gg)
var oNB=_n('view')
_rz(z,oNB,'class',49,e,s,gg)
var cOB=_oz(z,50,e,s,gg)
_(oNB,cOB)
_(hMB,oNB)
_(r,hMB)
tM.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tech_superarticle/pages/dashang/dashang.wxml'] = [$gwx1_XC_1, './tech_superarticle/pages/dashang/dashang.wxml'];else __wxAppCode__['tech_superarticle/pages/dashang/dashang.wxml'] = $gwx1_XC_1( './tech_superarticle/pages/dashang/dashang.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['tech_superarticle/pages/dashang/dashang.wxss'] = setCssToHead([".",[1],"user-contont{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;height:40%;-webkit-justify-content:center;justify-content:center}\n.",[1],"userbg{background-image:url(\x22data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAABDgAAADqCAYAAABHqfW4AAAAGXRFWHRTb2Z0d2FyZQBBZG9iZSBJbWFnZVJlYWR5ccllPAAAAyJpVFh0WE1MOmNvbS5hZG9iZS54bXAAAAAAADw/eHBhY2tldCBiZWdpbj0i77u/IiBpZD0iVzVNME1wQ2VoaUh6cmVTek5UY3prYzlkIj8+IDx4OnhtcG1ldGEgeG1sbnM6eD0iYWRvYmU6bnM6bWV0YS8iIHg6eG1wdGs9IkFkb2JlIFhNUCBDb3JlIDUuMy1jMDExIDY2LjE0NTY2MSwgMjAxMi8wMi8wNi0xNDo1NjoyNyAgICAgICAgIj4gPHJkZjpSREYgeG1sbnM6cmRmPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5LzAyLzIyLXJkZi1zeW50YXgtbnMjIj4gPHJkZjpEZXNjcmlwdGlvbiByZGY6YWJvdXQ9IiIgeG1sbnM6eG1wPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvIiB4bWxuczp4bXBNTT0iaHR0cDovL25zLmFkb2JlLmNvbS94YXAvMS4wL21tLyIgeG1sbnM6c3RSZWY9Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC9zVHlwZS9SZXNvdXJjZVJlZiMiIHhtcDpDcmVhdG9yVG9vbD0iQWRvYmUgUGhvdG9zaG9wIENTNiAoV2luZG93cykiIHhtcE1NOkluc3RhbmNlSUQ9InhtcC5paWQ6RkJDNzJENUM4OEI0MTFFOEFCRUFBQzEyRkJEMjkyODkiIHhtcE1NOkRvY3VtZW50SUQ9InhtcC5kaWQ6RkJDNzJENUQ4OEI0MTFFOEFCRUFBQzEyRkJEMjkyODkiPiA8eG1wTU06RGVyaXZlZEZyb20gc3RSZWY6aW5zdGFuY2VJRD0ieG1wLmlpZDpGQkM3MkQ1QTg4QjQxMUU4QUJFQUFDMTJGQkQyOTI4OSIgc3RSZWY6ZG9jdW1lbnRJRD0ieG1wLmRpZDpGQkM3MkQ1Qjg4QjQxMUU4QUJFQUFDMTJGQkQyOTI4OSIvPiA8L3JkZjpEZXNjcmlwdGlvbj4gPC9yZGY6UkRGPiA8L3g6eG1wbWV0YT4gPD94cGFja2V0IGVuZD0iciI/Pg1rPKQAAC+YSURBVHja7N0JlGVJWeDxiLjb23LPrMysrH3fV6qqq6BBQEAdF8SRGRdw9Bxc8OgRxCMe5agzeo46yDiOItojjqCMAgIKyAC9NzTQTQPddHd1N7V115JVlfv68r13b8REvHzVXU1XddeSy7sv/z8Ms/JlduZ7cW/eG9/3Ir6Qp77vDUYAAAAAAACkmKILAAAAAABA2pHgAAAAAAAAqUeCAwAAAAAApB4JDgAAAAAAkHokOAAAAAAAQOqR4AAAAAAAAKlHggMAAAAAAKQeCQ4AAAAAAJB6JDgAAAAAAEDqkeAAAAAAAACpR4IDAAAAAACkHgkOAAAAAACQeiQ4AAAAAABA6pHgAAAAAAAAqUeCAwAAAAAApB4JDgAAAAAAkHokOAAAAAAAQOqR4AAAAAAAAKlHggMAAAAAAKQeCQ4AAAAAAJB6JDgAAAAAAEDqkeAAAAAAAACpR4IDAAAAAACkHgkOAAAAAACQeiQ4AAAAAABA6pHgAAAAAAAAqUeCAwAAAAAApB4JDgAAAAAAkHokOAAAAAAAQOqR4AAAAAAAAKlHggMAAAAAAKQeCQ4AAAAAAJB6JDgAAAAAAEDqkeAAAAAAAACpR4IDAAAAAACkHgkOAAAAAACQeiQ4AAAAAABA6pHgAAAAAAAAqUeCAwAAAAAApB4JDgAAAAAAkHokOAAAAAAAQOqR4AAAAAAAAKlHggMAAAAAAKQeCQ4AAAAAAJB6JDgAAAAAAEDqkeAAAAAAAACpR4IDAAAAAACkHgkOAAAAAACQeiQ4AAAAAABA6pHgAAAAAAAAqUeCAwAAAAAApB4JDgAAAAAAkHokOAAAAAAAQOqR4AAAAAAAAKlHggMAAAAAAKQeCQ4AAAAAAJB6JDgAAAAAAEDqkeAAAAAAAACpR4IDAAAAAACkHgkOAAAAAACQeiQ4AAAAAABA6pHgAAAAAAAAqUeCAwAAAAAApB4JDgAAAAAAkHokOAAAAAAAQOqR4AAAAAAAAKlHggMAAAAAAKQeCQ4AAAAAAJB6JDgAAAAAAEDqkeAAAAAAAACpR4IDAAAAAACkHgkOAAAAAACQeiQ4AAAAAABA6pHgAAAAAAAAqUeCAwAAAAAApB4JDgAAAAAAkHokOAAAAAAAQOqR4AAAAAAAAKlHggMAAAAAAKQeCQ4AAAAAAJB6JDgAAAAAAEDqkeAAAAAAAACpR4IDAAAAAACkHgkOAAAAAACQeiQ4AAAAAABA6pHgAAAAAAAAqUeCAwAAAAAApB4JDgAAAAAAkHokOAAAAAAAQOqR4AAAAAAAAKlHggMAAAAAAKQeCQ4AAAAAAJB6JDgAAAAAAEDqkeAAAAAAAACpR4IDAAAAAACkHgkOAAAAAACQeiQ4AAAAAABA6pHgAAAAAAAAqUeCAwAAAAAApB4JDgAAAAAAkHokOAAAAAAAQOqR4AAAAAAAAKlHggMAAAAAAKQeCQ4AAAAAAJB6JDgAAAAAAEDqkeAAAAAAAACpppqaSHAAAAAAAIB08zs7E+V1dNATAAAAAAAgtVRLy6jyOjrLdAUAAAAAAEgrmck+qVQhP0RXAAAAAACAtJK+91mlosxRugIAAAAAAKSR9H0hpfyAEp7393QHAAAAAABII3/FisR+GHa7qHxINTfTIwAAAAAAIHW8jo6LyfS0UMnggAiWLy/RJQAAAAAAIG1UlLnLNqFUU5Ow7SxdAgAAAAAAUkUpITz1h7YJJaNI2PZZegUAAAAAAKRJ0Nen7YfH3b+VlNJVG/09mcnQMwAAAAAAIDX8rq5BMzUlXFO1x4bD1WvKdA0AAAAAAEgLmcneY5v7KJQul4VrqrXlKF0DAAAAAADSQAaBEJ73btvcR6HcA7X2Aft1TRcBAAAAAIB6F6xZU7EfTlz6XF32tQ94HR0kOAAAAAAAQN3z2tsfN+WSuNR8PTn17BeDlauGkqGhbroJAAAAAADUMS2D8H2XP6BUPicua58ULFMBAAAAAAB1LOhbkdgPH7r8MSWVEpe1X1dNTfQUAAAAAACoW/7y3pOmNCMub+q7vmc6XLdumK4CAAAAAAB1Ssso899tE5c3ZYwRlzfV1PSPgmUqAAAAAACgDgXLl7vlKf/7ux9XUkrxXe1dXkcHPQYAAAAAAOqOv2LFk5fvnnKpqSt8bxyuXXuKLgMAAAAAAHVFKS2j6B22ie9u6orfn82+W0jJMhUAAAAAAFA3wg0bZ+yH26/0NXWV/+Zj4fr1JboOAAAAAADUC7+z4x6RJOJKTRn7/67U/GXLPm3/W0P3AQAAAACAxaaamrRQ6mdsE1dqSnqeuEp7q9fRQYIDAAAAAAAsunDTprP2w8DVvq5e5L8thes3PEYXAgAAAACARaWU9nK5X77CTrDPNuWmaFytySj8CZXLUWwUAAAAAAAsmmjT5qL98OkX+x71Ej/jsWjr1jN0JQAAAAAAWCTa62j/sNFavFhT4sWmcNgms7mflWHILA4AAAAAALDggpUrY/vhl17q+9Q1/Kw7o23bB+hSAAAAAACw0IKVqz77UpMzXLuWBIdQhcJPyihiFgcAAAAAAFgw/vLlifTUm20TL9XUNf7MO6Pt28/StQAAAAAAYKGEq9fcYT/E1/K9SkgprqWpfOHHVD7PLA4AAAAAADDv/GXLEul7P3rN338dP/vBaMeObxcffHCX0FrS1QAALAHGCOF5brmq8JpbjMrnYhVFRRmG48L3LwilTtp2Wkp5QQj5tDHmGRmFRT02NlJ64olz9mPZ/RjV0hJEmzf3qtbWVlMuB3YgsVIYscH++F77S7rt2KLX6KTHxHGHKJfzuljM6JERPxkfF6ZS4TgAALAEhes33G4/TF/r9/uyWo3j2tjBzK3+su6B+Hx/RFcDANBAtBbS94XX0SW8ZV1Flc+dt58/IaPMv+uJsX+pnDnbL5LkZn6Dy1I8U2vOQy/5lCoVEa5enQ/XrH21LhbfZJL4oJ4prUxGRgrxhQvKTE89N9sUAAA0lGDFilj63g9ez3/jX+fvmAg3rP9ofPHCT9mBkKLLAQBIITcrwyU08nkRLF9uvM7O06qQ/5iemPybZGDwqZtMZMy1Kds+U2uzT79cFuHqVS3+ihX/0RSL/0VPTOyp9PcXksHB6usSiiEKAACpppQOVq/+oLjG2huX+Nf9i4x5a7Rl6xtLjz/WRK8DAJASSSJkLufeDTFeR+dplc9/qHL27PtNcbo/pa9ozLa/dc3Y12ZfTxCuXv2DslB4RzI4eCju7w+T4WESHgAApFC0ZYt7g+MXrve/8831Tuv0POF1df6YHST9u5me9ul6AADqkJulYZvX2ir8lSsrfmfnx02p9Ad6avJxoZNGfMVuCcwnXTNaC5XL5cI1a98is9nfLJ86tTbpPzdby8OOYwAAQP2SURR7nV2/6MYx5jr/2xt7S8OYL2Z27/mWmzZC9wMAUEfcbIZMRkRbt+r8a17z4WDFirU2sA/tV37StseXUE+4gmR/bftjnZvdkdn/sp/KvuIVTwXdPULa/1VndgAAgPqilMjs3v2MMOYjN/Kf+9KYG/q90vduCdetGy8fO5bjKAAAsIhcPQ1PCb9nufDXrPmKEOY3zczMfQTxz3Lrdz8iKpWP+Mt7W8OtW95VOX/+18onTuTN9HS1uCoAAFh8XldXSYbhIWFubAxzM4tSk6BvxVtlLhdzGAAAWHgmtrfgIBDh5s3l3Ctf9ad+b2+nqVSO2C/dR+9c1ajR+ne8XK6Q27//h3OHDz/mtbUJt6xF3OCbPgAAYA54no42bbrN/mvwRn/EzVXdMuZfMnv23s9SFQAAFo5LbMgoEtl9+87Z9vMqn28SWr/LfmmI3rkunxaVyo5g5cp1uVtf+bFgxUohJctXAABYcG5pyq5dg8KYX7mpH3Pzoyzzqmjr1kmOCAAA88sVyawlNp7O7Nv30zKXW2mDcfdOR5neuSknRaXyZr+3pzd35MjfBatWCUGiAwCABeN1dpZUU9Ph6s5nN9GUm4x5w81oV4tDeO3t+73u7hKHBQCAuVdNbASBe2fjYmbvvl9WufwmkST/aL9EBD63zpu48nN+b++q7C23/LPX0zOb5CDRAQDA/PF9HW3Z8l77rxM3+6PmamP4Y9Hmzb/jtnPh6AAAMEeS2e1cw40b48yuXX+iCoXN9rH3C2ZszLfTolL5z0Ff39bsoUN3qtbW2Xon1OgAAGBuKSWy+/Z/x95jf2dOftycPTFj3pvZ/zLqcQAAcPP31OqsDdXeLrIHDnwu6O3dYgPs37RfGaVzFvAwaP2EzGZfm92168czu3adEGFYPS4AAGBuhBs3Tqko3C7tv90Orzfb1Jw+O2Neldm9p7+6/gUAAFz/rdQVEHXLUXbsOJXZufM/qVzuB0ySHKdnFvGYJMnHvULhUHbHjr+q1udwM2tYtgIAwE3xOjtjf1n399h/JnP1M1U1UzJHTbl6HIX8pnDDhkmSHAAAXE8UPTtrw+voEJm9e//J3vRfbuL4o3RMnRwerQdlGL092rT51mjHzodlJsNsDgAAbpDMZuNo+/b32H9+fS5/7nxkIab93t7dfl9fkcMGAMA1BM9uRoDviXDz5tOZ7dvforK5nxRan6Nn6vBYaf0lVch/f7R58//1ly0jyQEAwPXyPJ3dv/+zwpg/musfPT/TLIw5Ea5b90PesmXsrAIAwNVIKUy5LFShIDI7d99lA+Y3mDj+BzG7WRnqlNG6X+ZzPxNt2/72cP36i5ItZQEAuDZK6ezLDjwijHnjvPz4+bv7mzuiLVvfqlpbqfQOAMCVbpWlkvC7u0W0ZcsHVCH/ZpHoo/RKalRMHP+Vv6z7tdHOnffJbLaarHJJKwAAcAVKuWW4zwhj9s7br5jfkZv5aGbX7l9XTU3M3wQA4BL3bn+SiGDVqrFo69bfUPn8O+1jg3RMGo9l8qg9fj8Rbdr8SVc/xczMkOQAAOC7ueTGrl39wpi18/pr5v2FGPMXmb17361aWmKOKgBgqavW2/A8Ea7f8J1ow4a3yEz0XqE1davSTOuzKp9/W7R161/4PT3VmTkAAKDGJTd27rzgNTUt9/J5oaJQSPtYdWvXOV6VuzBbnRjzvszuPe8iyQEAWMpcQUqVzYho67avep1dP26S+NP0SoMcW62HVC7/G9GWLe8MVq0aZStZAADEbHJj9+7zXnNz74L8uoW785v/mdm951e99naWqwAAll4A7JIbhYKINm6+22tr+zkbAD9MrzQYrWdkJvM/wnXrf8FfueqUoPgoAGApc8mN/ftPCGNccmNBCqirBX2BxvxVZufON1W3kFWKAw4AaHyX7ZQSbd78Ra+t9edNklBMtFG56baZ6KPh2jXvDFasOE6SAwCwJAWBzh069CV7X1y/kL924bMMxnwm3LBhb7h27QRJDgBAQ3PJjVJJqOZmt1PK/1MtLb9kkuQ7dEyD01qoKPpkuGbNu4KVK49XxzskOQAAS4Rqaopzt9zyfhv737rgv3tRXrExT/q9vX3R9u0XSXIAABrS5cmNzZs/o1pa3m6D3ON0zBKhtZBR+Klg9ep3BCtWPiVJcgAAGp291/nLlxcze/f9hI35f2VRnsIivvwJ+6K7swcPfl34Pnd8AEBDeXZZyrp1X1BNTe8USXKSXllitBEyij4drFz5Hq+7+5QxprqEBQCAhqOUCDdtGg3Xb9xt73UfX7SnsfgjQHMgd/jI/2KHFQBAo6gWFM3lRLh27b2qufkdQmuWpSxVbiZHNvtvwdp1f+53dY26cwMAgIbi+zp74MAjQVdXmx0FLeqYpz7Whxjza9k9e94YrFs3xZIVAECqJYlQYSj8FSse9Lq63iEymcdFELib/2yzX5Nu//fmgnt3v/ouPxqc1jMql/u7cMPG27zOTuOWLlWLjwIAkHL2vlbJHT7yXhvT766H5+PXTc8Y89mwr6/Z7+x8pPjww1tFqUSmAwCQtkC2Grh6vb1PBsuX/64Mw2+YJKFf4M6NUZXP/2m4cWN3OUnemgwPC5nJsGQFAJBOSolo2/Yhr631FfZe9kTdPK16u/3bztmRO3TL73k9PTPM5gAApImJY/dOxmiwevVfq0zmLkNRSTxvlKMvqFzuPcH6df+m2toEMzkAAGmkWlvj3OEjn7Kxe6f99Im6em71OUI0/y3auGldZv/+E8L3eWsDAFDfajumeO3tIly//uM2iP2w0XqGjsELhjhaP2PPj3cHy/vultmsoCYHACA13KyNnTsHMzt2HrQx+4/W5VOs4+7rF1qvzx058u5g9ZoiszkAAHXp0nawra2uqOinVTb7B/b+NUjHNDhthD3WQjW3CJnNVYvKzo5VZLWZWpv9/LlzRQWh/d7CUb+r671+Z+dT1RkcLFMBANQze3/zursrNja/zY5xuuwj36zbp1r3nWnMn4SrVuayBw5+XRYKzPUFANTXbSqOq8VC/e7u+2zA+1v2vvU0vYIXNbuzyr3B6jX/7LW1lU2ZpSoAgPokczm3Q8rj0abNK+z96+fr/fmmZ1qEMQeye/Yezuzbd1aEIW91AADqQ5IIr7X1vN/T8yFZaHpSeL69Z4lqk+5/Ul21zd6G7feEUbWpgttZxRWeJJ/f8LSeULn8beG6dZ/z2tqpxwEAqC+eJ6I9ewZy+/d/r43Ft9tHLqbhaadt3ccDdkCwInfw4E+H27aNsGwFALBoLqu7Eaxff5cNVj9r71ExHYNrZvRplcn+trds2b3KbRkcc/oAABY7Q6BEsGHjVO7w4d+y45pl9pG7UvX0U9rtH7Gd3Z47fOT3wm3bxkl0AAAWPDYtl6szLoK+vn9X2exv2/tSP73S8EddSN8TXnOzUPm8eLbExo02JYXM5475PT0fky0tQ4YEBwBg0TIDSgTr1s3kDh9+vx3TFOwjf5TKl5Hyw/D7tvNbckde/ouZ/fvPyUKBpSsAgAWIc2dvN6q5+ahqb/9zGYYnbzrYlc8F0ML3XY0GIYOAApSNTuuSyuU+Ea5bd6ebDUQ9DgDAwmYElAhWr3GJjb+x96SsfeSXU/1yGuSw/LU9GH3ZfftWZo8c+WK4cWPJrRkCAGDOuaUp5bLw2tpEsHbtQzY4/ZYrGgncMK3PqUzmPV5X153K1WBhJgcAYN4zAUqEm7dM5w4f+YtaYuMXGuJlNdhhOmvb6+0ByuRvueUN2UOHvhmsWROzhAUAMFequ6Zks8JftuwLNih1Mwkv0CuNfMBNdUaNam52leTn53dI6c6p0353z+dlU9OkiSvM4gAAzI8oEtHu3YO5I0d+1Y5h8vaRX2mkl+c38KH7QrVpLfKHj3y/1sl7kqGhveWTJzOiUuHEBgDcUCDq3l1X7e2D3rJln5JR9My8zd4wbrnK7G1aNTUJo6QwlaRatwENyJhplc38U7Bq9RFTKf+IHhuvbj/MEiUAwE1TyhVF1+GGDY9LP3h7MjZ6X6O+VH+JHNLPVZsdhOYOHlxpR6i/r2dmvr9y9kxXcvGix9RiAMBLqu2aotraRLhmzX0qm/2MvX+U6ZgGZMcFqqVFqMuTC/OdaHA/3/OeUU2Fv1S5/EY9PrGtOj5hJgcA4EYFgQjXr5/yOzv/WUr5Nl0qNXzg6y/Bw3zatp+7NIDJHTr0JiPkr+rxsQPlU6dyZmqKPwQAwBWDXhdsevn8t1S+8D6hvNMLliDX9k6VzQuZk8IUi4LEfOOeYyqbfTRYs+ZRMzOzLRkeFjKTYRYHAODaKSX8vr446FvxTeWp36gMDNyzlF6+zxkgPlFtLtmxZ0/WDiF/3cTxjycTExviM6dzemKCgQUALHW12Rtulwt/1eonbdB5jCQD5oUx/TIM/6tqbe21Y5BbRZIIaokBAF6UW4LS3Z0Eq1YdV5733vLTT9+2VLuCBMfzFW37g2qzA9fszp3CSPk2kyRv1VPTu+KzZ5qTkRHeOQOApcYGmTboFDbovNt+/H0bhJ6nUxqQvb/LpkJ1xoxxiYVFIjOZC/7y5U/qsfFbk6EB+3mWN1sAAM/ntndduSr2u5cdk0q9r3Ty5G10CgmOa3FbrdWWtBx8o5He28z01IF4ZKQ97u/3RJkl2ADQsC5tC9vVJYK+vqMqm7m4aIluG+PKKJx9Tm6pCkFvYzJmUIXhn3htbavN5MTrDLM4AAD2PuDqQwUrVkyopqavSiF/t3L69FfomOcjwXH9PlVrswmPffvahOe/3Q4+fkRPT2+OL15oSi5elMzyAIAG4XZNyWTc8pQvyDB8nw0+h+iUBssn2Hu2V8jPztB0SaR6KOwZRcN+b8/xZHTkdXpgoLo1MQktAFhCLk9oFArfkp5/mzT6w/HoKH3zIkhw3LwR2/6w1maTHgcO7hS+90umUnlNMjm5Mj53LqfHx1naAgBp42ZKVCpuaYrwu7uflGE4XBfXchvouqSLG/zoyUkC30ZkzJAMgj/zWlo22jHEa6nFAQANrJbM8JctK6tC0wV7j39AGP0PM48++ik65/qQ4Jgf37bt7c9+Zgcl2QMHXi794C0mrtyqp6ZWxwMD+WRggKQHANQze/2uzt5obf2CDTb/3Aadw3RKgx3f1tbZ7WAXsebGFdnnJKNwxO/pPZuMjopkaJBaHACQVkEgvI4O4RUKFZXLFWUUjQqlzkjff0JIdZ+ulO8sHz36DB1180hwLJwv19qzg6rsgQPr7ID5Z02cvN7MFDfokZGWMjU9AKA+1GpvqK4uYYPMZ2RoByP1lpRO3LaiOSFcc+/uE/w2FiMuysD/Y1UorEnGxl55aatiAEAdcbMvmpuF19KqVT5XkpnsuAz9C1J5J4TyviGkuNOOJ+4vnzjBTXoBkOBYXCdse0+tVSu25/bubRZB8NNGmx8xpZntemqqKx4YCDW7twDAwnLX3CAQKp+/S/r+++wjg3RKo+UPase5XhND7rmF4Yjf13febVufDA+7HVZIZAHAAnLXXa+t3aimQkVls1MyioaF8k5LTz0upPqSLpVuLz9xdICeqg8kOOrPuG3vr7VZcSwy+/ZvU5nop0ySvMaUSuv1+Hhb5fx530xPk/gAgDkfzUhhr7XV6aQ2uLwowmDUxJX6fs46EbKQt2MtJczMDMfwatzSD98XsrklHc9XqX4ZhH8pw2iT/WwPyQ0AmNNrrPDa2twMjFhlc2WZzYzKMOyXUh4XnveQKVdun3no69+go9KDBEd6PG7bbz/vEbfM5eCh10rPf7OJy4f1zMwqPT6Rj13iozhNjwHATQTBjg0sH7HtA/Y62y9kSpLJUgnDMoaGOhdVJjrlr+g7qYvTe1zRchlFzOIAgJe8H8rqDlRee7tRhUJZZTJTMowGhKdOSaUeE0rdp4vFOyrHjk3QWY2DBEf63VFrs+JY5HbtFCYIXye0fpPR+qAuzazWExMtycCA76a4MuMDAF58QORmb7jik8GKFcftgOg4wWQD5Al0IryWltnEgGupyQHZ5+p5F1U+f68Kw1drrVs5mgDgIlnfJS+Eamp2S0dmXOFOGYZnpZJP2evmA3py8s7So48epaOW2GlBFzSsL9bac+JYZPfuPSizuTeZJL61utRlerotGRgIE2p8AMBz7PVQBcGQzOduF566MFvcMTVPXtiBnhC2VZerkJxJP2NmZBB8UnV0vlpOTv6w27pYeh79AqBx2fuXzOddAiNR+XxFRdGEDMMB6fsnhJTfsje4e01x+r7yiROsycTzkOBYeh6otee4Gh979q62F48fczU+RKW8Rc/MdOvx8Wx88aJnikV6DcDSiSXtNVHmcsIGk1+2QeVnbXDJ1laNkSSoHtvUJvOVmvY62ofddrHJxYvVdy6ZWQQgtcJQBO3tQjY1VWQ267ZNHZa+f0ZK9ZjwvK/pyYk7Sk88wbapuG4kOHDJ07a9r9ZmucTHzh1CRtnvEdr8oNHxEVMurdVTxTYzMhxVhoaq3wMADcPVrqhUhGprEy6YtJ9PmxRv3e3CX6+zU7h3/M0SnKXnXrPK50SQzTz3YFpnPig1IIPg/TYA2G7PywMkNwDU8fVKeM3NbqlnovKFkozCcRmEF6XnHRdKPiiVukdPTX218vTTmopRmGskOHAt7q615waNLvmxe0+bymXfaAdZr7eD5+2mVOoz09NN8dBQkIyOVougAkC6ImIzW5TM9x+sBpNBMNAIy/fcriHudekyk1HSfG6qKLrg9/aetYHBAT05Kez5Sb8AWOAbiqxum+q3tbnCnRWZy03JIBwSvndGKv/bQsl79eTE3ZWnnmJrdSwKEhy4GSO2/V2tPTcGqyY/dnfbi95/sIHBa025ssuUS8tJfgCo+xjSzd5obhYuiHTBJO+Sp/6Izi5JaZR7jlJjKp8/Zs9NocfGqlO8OUcBzCnPE35Li5t9EctcriSjzKgMgn7pqeNCygfsdeh2Mzn5SOXMGfoKdYkEB+bLBds+WGvPDTVd8mPXrmWqqcklP77XlCs7TaW8XE9PN5mRkTAeHp5dIw0AC80tT7GBsAsebRB5wj4y3lDL8NzrqwbDTAhOsTGp1AdlFO23QcirZ4vfcjwBXPt9QOVywmttM7KpUFbZ7KQMgkHhB6ekko/Yr9+rx8fvqJw8SQE+pBYJDiyGi+IqMz+iHTuyqqn5++wg/A0miXebSmWVLk636vGJKBkc8sxMkXerAMwPFyx6nrDB4z02iPxb+8gonZLO46gKBSFbZ3dT1TMNVmDf9ye93t7RZGJC2EDEna/cFwFUydq2qbK5Oa5tmzoig+CMvac9JZR60MyUbp/51reepKfQyEhwoN64jPEna+05lVhktm1176oeNMb8gEmSQ6ZS2WhK5S4zOZnTw0N+bAd6bHUL4MZGhVK4YqJueYoNHoeN70+YUqnxXqdL4Njgv1p9tAFjYrclrgoC4TXyrAalxkUmc1yFob3lcc8DlgxXuDOfF6qjI5G5XEVlMhMyCC4Kzz8uPfWw/Y679djYffHp0xU6C0sZCQ6kzQu3uRW1pS87d/bY4OQNdoR7q4mTHaZSWalniq1maipKBgY8PT3Nu1wArs6982+DRjtoPKZ8f9wNJhuZ9FwSgGtiCo0Jqf6P8INbhJSv4L4GNMg12d5/vPZ2U519kckWZRgMyyB4Rnr+UaHEV5Phkbsqx449TU8BL44EBxrJedv+vtaexxUOzB44sEVG0fcJbV5uP99sKuUeMzPTpMfHo3hoSJpGm8YM4NrVdk+xQeOXbPD499UgEuk7jJVY6Oli48/m87xJv7t7WE+OCz01zW4qQL1zsy+amlwCI5G5fElmwgnpB+ft3+4xe8/5ur373KXHRh+onD1LxhK4SSQ4sJQ8UWt/9vwBcUVktmxRqrn5kDHmdSbR+0Vc2WAfX2aKxSY9MRGSAAEaPTC+tHtKz5ANHid0cQn8vZfKdrDdIapLcVK8y4hxM29mA4fnZul5jT37xgZL0zKXHZZRRojxCXZTARZZddtUV/uiqakss9kpGQRDyvefsfeTR4VUX0qGBu+tnDp1gZ4C5h8JDmCWe7vvK7X2gsAns2WLC372G2NeL7Q+YCrxRl2bAWImJoJ4aEhVEyAMMIEUjkxnd09xxRrtwHRA+t60UEtnZwrp52ZnPKTx+mWfs5vWLT03g2EJXX+VGpCV+NNSqlvtZ+v5Iwbm8xrpC29221RX+6Iow2jMPnbetqfsveJr9m5xRzI29mjc388eVUAdIMEBXLuHau3542uXANm82SVAdrkZIEKbW0xc2WjieDYBMj0dJUNDXjI5SRFUoK5HsfIJFQSfUGE4uCT/Vt2sB5K06WCqQdc3ZEvz43J8bH11Bk6D14wB5um6P7ttalubVoVCRc5umzogfP9pqZTbNvWuZHj4y/Hp0+N0FpAOJDiAufNIrb1wLFqpiGjL1j6vs+M1QptXmCTeZuJ4pSmV2s30dFaPj/vxyIgQFQpfAwvOBocqk3Hv0H3HBo1HCfLTE5iIOBZmclIYuQTfN1Uq9ltaytreO2wAxnaxwJUuE25XpdZWoVpa4ursC7dtquefk756Uijvq3pq6vOlhx8+SU8BjYMEB7Bwztr24Vp7nmoCZNMmz2tre5X99HVGm9124L5KV8rLqrNAisVADw8zCwSYhyDZ7cKk2tpcgqOsS6WKKBaXbl+Uy7OJg3pmj1fQ21utu1Hd+SZfWJrHS6kpbeQZKRX3BSzVv4HZbVPb2rXM58sqE41Xt031/VPS874p3NKRwcH74/5+3j0ClhASHED9cFX+7qy1F6gmQTZv7vE6u14pjD4ikmSHDcxW2cc7zMxMTk9OhsnIiGI7XOA62eBQer6Q2dxxlctPLulgMZsXXluH0DNFIWIbE/j1NUyoFhRtbnK1Umavc94SXpah1IgIvH8TSr7GfraTP2Q0FPv3XZ1Z5wp3zi4dmZZRNCx9/7T0vKNCyK/GF87fGZ8+/QydBeByJDiAdHFb4X601l44HiiXRGbvvjWqkH+NSJJDRpvNtaUwLgmSdQVRk5FhqdkRBrj8L8eOlc03hOf9q/C9MaEpE6cKher1RFRiTo86DgBtsHdCtbScUmNjOw11OJAmnic8e52Z3TY1V5JRNC7D8IJU3jF7Hj8kpLg9GRz4ejIwaLgiA7geJDiAxnPKtg/W2vPHw3FFhOvXC6+jfYcdG79aaHPQJPFGOzDuNaVSm6sHYiYm/GRkRGi3daRkWIEGV62/kRWqpfWsDRbPCSY/1S93OTJ6tubG1BT94SiVePl8nOTzwtXioA4H6ubUdLMvOjqMLLhtUzPTMgyGpOc/ba+z37bX2S/HF87fG589e5GeAjDXSHAAS9OjtfYCbilMsGGDtAOTg3YQ8j12sLzPJPF6E8fdplRqMcVi1gYYfjI6KpgJgnQHzJfV37BBopmaTMwEhfKfuxjYQDmMbDctfqLTuMyT/T9ln497TrgURaoZrdSIVNThwAJysy9aWtzOI4nMusKd4bgMwn7peU8KTz4gjbgjHhx8NBkaYttUAAuOBAeAK8cTQnyt1l74xUpFhGvXCq+zc7P9xlfbgfUBo80GGyz2mUq5TZRKeT05GSSjo0q7d1oZeKNeuXPTDtZFPj/kKuxzrl7pD36R+8QlWlwAHwYci++m1JioVB4QUv6Q/ayLDsFNc9um5l0tnjbjFQpl4bZN9f1B6XmnRBA8bP8e7477+++PL1wYo7MA1CMSHABuxpO19oErxiUuEbJuXY/f23uLHTQdMXG8Q7iaIHHcZcrlJjM9HenxcS8ZG6t+L7AI0bObodAv/eB+GYSjJDiuwCWAWPVQr8r2/L3bBqCP2BP5tSxPwUuZ3Ta1umtULKqFO8NRe/3rl0o9IZS6Xwpxezw0eMItVQWANCLBAWC+ucKon6q1F4aXbknMmjWe391zyA69XiVMssvEeoNJ4m5TLreaYjFjpiaDZHiYJTGYWy6Z4QeubsE37eD+XvsIFTXridsOtrtbqOYWkQwM0h9XC1g9b0a1tU/J0dHq9VS6hBSW6Mkgq4U7VVtbYj9WRDY7IX3/ovC8E/bjN4U2d8Tnz38tGRws0VkAGhUJDgD1wG2Re3+tvUAtCSL8rq61tSUx+4w2m0SSrDCVcqcul/OiWIz05OTsbBCXCKFAKl5Ctf5GLucK4ZWNTmIzzozrq1JKBKtXCz0xIUS5PP/Hxm3dawM1926zScg7vXhfCS3DIHFb51avfW5rX2ZyNOCBNkK6wp2tbcZrbo5FLluUYTgkff+MVOqo/XifHh29Y+bo0X720gGwlJHgAJAmJ2vtg1cc/7lEyKpVMuju2WmU9wqh470m0RttgLTcBmXtplTOm5liUF0WMz7OspilzCXAXBAdRW6rzYr9d0xQ+BLcjjP5vDAu6eD6br5+j/3ZKptjR5BrpVTJHo1pCo2mnCvc2dQ0W7gzlyurKDMmgvC88NQJ6XsP2b+/z8cXLjzE0hEAeHEkOAA0GhcRPVJrV/4GlwhZudL3e5cfEMo7YgeOu4xO3LKYHlMut9mWE8Wi2ynGS9w71klCrzbkmXKpeGU4ZoPpEsHhtXGJB1MqCWP/LuY8yaGNcDMRFMmNa6dUUVb8E1Ipl7GlEms9XmfcYXKzxdrb3cykisxkJmUUDkoveEYG/mP2b+m++PSZe5KhwQE6DABuDgkOAEuVm/f+lVq78rh0dkZIk9/Xd1BKecQGwNuN1murW+aWyy2mVM6I4nSQjE/MJkJiZoSkLliXakz5wWMyCCdJcFxHvwWhMOWSEG4WlJqjCfE2EFSZSMgwnA0KWWZ2bZSakEp9zfbYcdtvW+iQxRhN+8Jrbq5tm5qdkVFmTAb+Wel53xHKe1Aa84X4wvnH3cxBzmoAmOdLMl0AAC9qwrY7au3KcZlLhKzoC/y+vt1S+YeFrs4IWS8S3Wu/1mZbwcwUIzM17Sdjo0JPTxPA1YPqO6vmqFDyHttc4Rb65Dq4egDGJTdiamQs/sGQR5XnHU+U2sLMlzm+RlzaNrW9XctCU0VG0aQMg0Hp+SdlEDxsr/X3xM+c/nIyOjxOhwHA4iPBAQBzw03f+HqtXX28XCqJzM6dPV5H5xFTKR+04+eNIklWmyRZZuJKk5mZmV0eMz6uZmeFEDzOC7e8wtXfaGo6LzxviA6pg1jSHhNdnCbxdyM8T6vW1kSNjFSL5wp2UrmGE662dMReB1RLi7D9F6tstijCaET6wTnpqSek733FXitur5w/f0JPTpECBYAUIMEBAAvPbZ37iVq78ti7EotgeZ8frFy1Vyr1cqPjXUabtXaw3StiVyekktczM5GZmvLdzjG6WKRmwXUG066gn/J9E1+8aOi7G+QKgrp+tO2GSSmMPX/tuTx3y12WGhlrqTwt3E4q9nrAVrE19nxShYJbOqK9QqEso2hCBkF121ThB98wcXxHfPbMg3p8nD3IAaBBkOAAgPrlpm88WGtXDtTjWPg9PcJfvny5DWpeYQP3lz27hW4Sd9VqhWRNcdq3g3ilJydn3+Fd0sGgnE0G2SBQ5XKJzGQ09Tdugu1LNzPJLVkR5vqPhSlXZrfAzOfpyxsP5LXty7i6k4rRz53jDXzOVV+2PedUa5vwWlpimc1MiTAcnt021XtchuGXkoGBO0rfeaqfEwQAlg4SHADQGM7Z9tFau3JMMJsMyQarV++1QcAh+/lOo/U642aFzNYKyYtiMUqmpjx9+ayQRlwy4BIaLhiMorINzGMSHHMgiW2fXuewQidCukkbUUj/3QylYpPE5eo5rRsgseESXi4B2dwsVFtb4uXzbvbFmAiC8/Y1HpdB8KC9fn0hPnPmYT05yR8vAOBZJDgAYGkp2nZ/rV05tnCJkO5u4ff1rZC+f4tJkv024NhgEl2dFSIqcZuolLO6WAyMqxfikiFpLJzqImvPHxF+UCbBMQcxqaiVab2GU+DSt5jqMWBZyk1zW8QqbzQVhXIvFe502wG3tRmvqakis9lpEYUD0vNPS6Uek2F4T3Lx4l3l48eHObgAgOtBggMAcDVnbPt4rV09XimVRLR1W6ff03PAVCouGbLV6GSVK5wqKpVW2/J6phTq4rRvxselS4a4GhiLTUo5ozzvnA2qykKS4Jgz+qWPrbEBrltOQdHGOaJUSXnqvO3Wkv0sWvS/Ld8XqrlFeK0tscrlSm7bVBEEZ+3zPKaC4AFTLn++cu7sUVd7BQCAuUSCAwAwFwZt+1ytXT2wdbNDupYVgrVr98sw3G/iylaj9Xqhdbf9WptwW+qWSpGeLvp6YkLpyYl5qhni3kU2I0LKfqFkiS1i5zC4Vb5t3hXLcVRnebhlFBTBnONOt+ewlOdsG7Gf9czb77k0+6KQF15bh1H5QllmIlf74qL0/VMqDB4x5fLd5ZOnvmSmJic4MACAhUaCAwCw0CZtu6fWrh5LxRXhdXb5wbp1223g9HJTibcJrdeJJOkzWrfrSrlJlEpZMzPj66kpqd3skFLpepbKuN1sjonZYq6Y60D4SkUuTa2RUJpjsmLbgO3cCdt6bua4yTB0W6YKz22bmskWVRSNisA/I5T3hPT8r5q4fHt87tyJ6t8aAAB1hgQHAKCeueTDw7V29bgsjoXX0SEyq1f3yUzmZaZS3mcD6U1GmxVCJ13PLpUplUMbmPnxwEUlg3DQxtnn6eL5ZcplEW3bLsLNm6v/Nlo3ZuHaxeT6U8qLwsixq+5k4xJObtvUpqbqtqlqtnDnhAyjAel5rnDnN+zfxp2Vp089YGZm2DYVAJBKJDgAAI3kbK39K12BJWZIZqIRr6dHBN09scxmp2QYjrhtU4VSj9qP94ly6a7K+fP9ulKhtwAADUmaRt4nHQAAAAAALAnszQYAAAAAAFKPBAcAAAAAAEi9/y/AAFS8M/pttpmlAAAAAElFTkSuQmCC\x22);background-repeat:no-repeat;background-size:101% 100%;height:",[0,160],";position:absolute;width:101%;z-index:-1}\n.",[1],"user-name{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-wrap:wrap;flex-wrap:wrap;-webkit-justify-content:center;justify-content:center;width:",[0,500],"}\n.",[1],"user-name wx-image{border:2px solid #fff;border-radius:50%;height:",[0,130],";margin-bottom:",[0,30],";margin-left:",[0,14],";margin-top:",[0,94],";width:",[0,130],"}\n.",[1],"user-name wx-text{font-size:15px;margin-bottom:",[0,40],";text-align:center;width:100%}\n.",[1],"moeny{display:-webkit-flex;display:flex;-webkit-flex-wrap:wrap;flex-wrap:wrap}\n.",[1],"moeny wx-view{border:1px solid #ccc;border-radius:",[0,15],";color:#333}\n.",[1],"moeny wx-button,.",[1],"moeny wx-view{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;font-size:",[0,36],";height:",[0,80],";-webkit-justify-content:center;justify-content:center;margin-bottom:",[0,20],";margin-left:",[0,34],";width:",[0,200],"}\n.",[1],"moeny wx-button{background:#fff;border:1px solid #d92a2a;border-radius:",[0,15],";color:#d92a2a;margin-right:2px}\n.",[1],"moeny wx-view.",[1],"action{border-color:#d92a2a;color:#d92a2a}\n.",[1],"other{color:#1679f3;display:-webkit-flex;display:flex;font-size:",[0,28],";-webkit-justify-content:center;justify-content:center;letter-spacing:1px;padding-top:",[0,50],"}\n.",[1],"mask-back{background:#000;height:100%;opacity:.6;width:100%;z-index:1}\n.",[1],"mask-back,.",[1],"mask-text{left:0;position:fixed;top:0}\n.",[1],"mask-text{background-color:#fff;border-radius:",[0,20],";bottom:0;height:",[0,400],";margin:auto;right:0;width:90%;z-index:2}\n.",[1],"title{-webkit-align-items:center;align-items:center;border-bottom:1px solid #ccc;display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center;padding:",[0,20]," 0;position:relative}\n.",[1],"title wx-image{height:",[0,45],";position:absolute;right:",[0,15],";top:",[0,20],";width:",[0,45],"}\n.",[1],"title wx-text{font-size:",[0,30],";letter-spacing:1px}\n.",[1],"txmoeny{background:#f8f8f8;margin:",[0,50]," ",[0,30],";padding:",[0,15],";position:relative}\n.",[1],"txmoeny,.",[1],"txmoeny wx-text{display:-webkit-flex;display:flex}\n.",[1],"txmoeny wx-text{-webkit-align-items:center;align-items:center;font-size:",[0,34],"}\n.",[1],"txmoeny wx-input{-webkit-flex:1;flex:1;font-size:14px;height:100%;text-align:center}\n.",[1],"sumBtn{margin-left:5%;width:90%}\n.",[1],"smreward{-webkit-align-items:center;align-items:center;background-color:#d92a2a;border-radius:",[0,15],";color:#fff;display:-webkit-flex;display:flex;font-size:",[0,38],";height:",[0,90],";-webkit-justify-content:center;justify-content:center;margin:",[0,50]," auto 0;width:90%}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./tech_superarticle/pages/dashang/dashang.wxss:1:19687)",{path:"./tech_superarticle/pages/dashang/dashang.wxss"});
}$gwx1_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_2 || [];
function gz$gwx1_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'=='],[[7],[3,'ad_t_enabled']],[1,1]])
Z([[7],[3,'ad_t_id']])
Z([3,'height:calc(100% - 45.5px);overflow-y:auto;'])
Z([3,'page'])
Z([3,'page__hd'])
Z([3,'page__title'])
Z([a,[[7],[3,'title']]])
Z([[2,'==='],[[7],[3,'author']],[1,'']])
Z([3,'appinfo_name'])
Z([3,'网球记'])
Z(z[8])
Z([a,[[7],[3,'author']]])
Z(z[8])
Z([a,[[7],[3,'creatTime']]])
Z([3,'articleContent'])
Z([[9],[[9],[[9],[[8],'wxParseData',[[6],[[7],[3,'article']],[3,'nodes']]],[[8],'isplaying',[[7],[3,'isplaying']]]],[[8],'bfsrc',[[7],[3,'bfsrc']]]],[[8],'video_auto',[[7],[3,'video_auto']]]])
Z([3,'wxParse'])
Z([[7],[3,'isOpenAdmire']])
Z([3,'worthyBox'])
Z([[2,'=='],[[7],[3,'getinfo']],[1,1]])
Z([3,'updateUserInfo'])
Z([3,'payBtn'])
Z([3,'getUserInfo'])
Z([3,'mini'])
Z([3,'warn'])
Z([3,'赞赏'])
Z([[2,'=='],[[7],[3,'getinfo']],[1,0]])
Z([3,'goNext'])
Z(z[21])
Z(z[23])
Z(z[24])
Z(z[25])
Z([3,'personCount'])
Z([a,[[7],[3,'record_count']],[3,'人赞赏']])
Z([3,'headImgBox'])
Z([[7],[3,'headImgList']])
Z([[7],[3,'index']])
Z([3,'headImg'])
Z([[6],[[7],[3,'item']],[3,'heading']])
Z([3,'bottomInfo'])
Z([a,[3,'margin-bottom:'],[[2,'?:'],[[2,'||'],[[7],[3,'isOpenComments']],[[7],[3,'ad_d_enabled']]],[1,''],[1,'110rpx']]])
Z([3,'articleZan'])
Z([3,''])
Z([3,'readCount'])
Z([a,[3,'阅读 '],[[2,'?:'],[[2,'>'],[[7],[3,'readerCount']],[1,100000]],[1,'100000+'],[[7],[3,'readerCount']]]])
Z([3,'icon_praise_gray'])
Z([[2,'?:'],[[2,'=='],[[7],[3,'iszan']],[1,1]],[1,true],[1,false]])
Z([3,'../../resource/images/empty_heart.png'])
Z(z[45])
Z([[2,'?:'],[[2,'=='],[[7],[3,'iszan']],[1,0]],[1,true],[1,false]])
Z([3,'../../resource/images/full_heart.png'])
Z([3,'zanCount'])
Z([a,[[7],[3,'zanCount']]])
Z([3,'zanBox'])
Z([3,'none'])
Z([1,true])
Z([a,[3,'../tousu/tousu?title\x3d'],[[7],[3,'title']],[3,'\x26id\x3d'],[[7],[3,'tw_id']],[3,'\x26appimg\x3d'],[[7],[3,'appImg']]])
Z([3,'tousu'])
Z([3,'投诉'])
Z([[2,'=='],[[7],[3,'ad_d_enabled']],[1,1]])
Z([3,'ad_list'])
Z([a,z[40][1],[[2,'?:'],[[7],[3,'isOpenComments']],[1,''],[1,'110rpx']]])
Z([[7],[3,'ad_d_id']])
Z([[7],[3,'isOpenComments']])
Z([[7],[3,'hasComment']])
Z([3,'comment'])
Z([3,'chosseCom'])
Z([3,'精选留言'])
Z([[7],[3,'commentList']])
Z(z[36])
Z([[9],[[10],[[7],[3,'item']]],[[8],'index',[[7],[3,'index']]]])
Z([3,'commentCell'])
Z([[2,'=='],[[7],[3,'isOpenPYQ']],[1,1]])
Z([a,[3,'footer '],[[2,'?:'],[[7],[3,'isIPhoneX']],[1,'resizefooter'],[1,'']]])
Z([3,'leftArea'])
Z(z[19])
Z([3,'updateUserInfoW'])
Z([3,'writeComT'])
Z(z[22])
Z(z[23])
Z([3,'写留言'])
Z(z[26])
Z([3,'goWriteCom'])
Z(z[77])
Z(z[56][4])
Z(z[23])
Z(z[80])
Z([3,'rightArea'])
Z(z[54])
Z([3,'share'])
Z([3,'tabImg'])
Z([3,'../../resource/images/share.png'])
Z([3,'tabText_right'])
Z([3,'分享'])
Z([3,'getPoster'])
Z([3,'pyqArea'])
Z(z[90])
Z([3,'../../resource/images/pyq.png'])
Z(z[92])
Z([3,'朋友圈'])
Z([[2,'=='],[[7],[3,'isOpenPYQ']],[1,0]])
Z([3,'footer'])
Z([3,'leftAreaT'])
Z(z[19])
Z(z[76])
Z(z[77])
Z(z[22])
Z(z[23])
Z(z[80])
Z(z[26])
Z(z[82])
Z(z[77])
Z(z[56][4])
Z(z[23])
Z(z[80])
Z([3,'rightAreaT'])
Z(z[54])
Z(z[89])
Z(z[90])
Z(z[91])
Z(z[92])
Z(z[93])
Z([[7],[3,'isPoster']])
Z([3,'hideSlef'])
Z([a,[3,'posterView '],z[73][2]])
Z([3,'posterImg'])
Z([[7],[3,'posterSrc']])
Z([3,'savePhotos'])
Z([3,'keepImg'])
Z([3,'sharef'])
Z([3,'../../resource/images/shareF.png'])
Z([3,'keepTitle'])
Z([3,'保存图片'])
Z([[10],[[7],[3,'adInfo']]])
Z([3,'adcell'])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_2=true;
var x=['./tech_superarticle/pages/detail/detail.wxml','../../../utils/wxParse.wxml','../templates/view-cell.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_2_1()
var lQB=e_[x[0]].i
var aRB=_v()
_(r,aRB)
if(_oz(z,0,e,s,gg)){aRB.wxVkey=1
var oVB=_n('ad')
_rz(z,oVB,'unitId',1,e,s,gg)
_(aRB,oVB)
}
_ai(lQB,x[1],e_,x[0],1,59)
_ai(lQB,x[2],e_,x[0],1,110)
var xWB=_n('view')
_rz(z,xWB,'style',2,e,s,gg)
var oXB=_n('view')
_rz(z,oXB,'class',3,e,s,gg)
var o2B=_n('view')
_rz(z,o2B,'class',4,e,s,gg)
var c3B=_n('view')
_rz(z,c3B,'class',5,e,s,gg)
var o4B=_oz(z,6,e,s,gg)
_(c3B,o4B)
_(o2B,c3B)
var l5B=_n('view')
var a6B=_v()
_(l5B,a6B)
if(_oz(z,7,e,s,gg)){a6B.wxVkey=1
var t7B=_n('text')
_rz(z,t7B,'class',8,e,s,gg)
var e8B=_oz(z,9,e,s,gg)
_(t7B,e8B)
_(a6B,t7B)
}
else{a6B.wxVkey=2
var b9B=_n('text')
_rz(z,b9B,'class',10,e,s,gg)
var o0B=_oz(z,11,e,s,gg)
_(b9B,o0B)
_(a6B,b9B)
}
var xAC=_n('text')
_rz(z,xAC,'class',12,e,s,gg)
var oBC=_oz(z,13,e,s,gg)
_(xAC,oBC)
_(l5B,xAC)
a6B.wxXCkey=1
_(o2B,l5B)
_(oXB,o2B)
var fCC=_n('view')
_rz(z,fCC,'class',14,e,s,gg)
var cDC=_v()
_(fCC,cDC)
var hEC=_oz(z,16,e,s,gg)
var oFC=_gd(x[0],hEC,e_,d_)
if(oFC){
var cGC=_1z(z,15,e,s,gg) || {}
var cur_globalf=gg.f
cDC.wxXCkey=3
oFC(cGC,cGC,cDC,gg)
gg.f=cur_globalf
}
else _w(hEC,x[0],1,530)
_(oXB,fCC)
var fYB=_v()
_(oXB,fYB)
if(_oz(z,17,e,s,gg)){fYB.wxVkey=1
var oHC=_n('view')
_rz(z,oHC,'class',18,e,s,gg)
var lIC=_v()
_(oHC,lIC)
if(_oz(z,19,e,s,gg)){lIC.wxVkey=1
var tKC=_mz(z,'button',['bindgetuserinfo',20,'class',1,'openType',2,'size',3,'type',4],[],e,s,gg)
var eLC=_oz(z,25,e,s,gg)
_(tKC,eLC)
_(lIC,tKC)
}
var aJC=_v()
_(oHC,aJC)
if(_oz(z,26,e,s,gg)){aJC.wxVkey=1
var bMC=_mz(z,'button',['bindtap',27,'class',1,'size',2,'type',3],[],e,s,gg)
var oNC=_oz(z,31,e,s,gg)
_(bMC,oNC)
_(aJC,bMC)
}
var xOC=_n('text')
_rz(z,xOC,'class',32,e,s,gg)
var oPC=_oz(z,33,e,s,gg)
_(xOC,oPC)
_(oHC,xOC)
var fQC=_n('view')
_rz(z,fQC,'class',34,e,s,gg)
var cRC=_v()
_(fQC,cRC)
var hSC=function(cUC,oTC,oVC,gg){
var aXC=_mz(z,'image',['class',37,'src',1],[],cUC,oTC,gg)
_(oVC,aXC)
return oVC
}
cRC.wxXCkey=2
_2z(z,35,hSC,e,s,gg,cRC,'item','index','{{index}}')
_(oHC,fQC)
lIC.wxXCkey=1
aJC.wxXCkey=1
_(fYB,oHC)
}
var tYC=_mz(z,'view',['class',39,'style',1],[],e,s,gg)
var eZC=_mz(z,'view',['bindtap',41,'class',1],[],e,s,gg)
var b1C=_n('text')
_rz(z,b1C,'class',43,e,s,gg)
var o2C=_oz(z,44,e,s,gg)
_(b1C,o2C)
_(eZC,b1C)
var x3C=_mz(z,'image',['class',45,'hidden',1,'src',2],[],e,s,gg)
_(eZC,x3C)
var o4C=_mz(z,'image',['class',48,'hidden',1,'src',2],[],e,s,gg)
_(eZC,o4C)
var f5C=_n('text')
_rz(z,f5C,'class',51,e,s,gg)
var c6C=_oz(z,52,e,s,gg)
_(f5C,c6C)
_(eZC,f5C)
_(tYC,eZC)
var h7C=_mz(z,'navigator',['class',53,'hoverClass',1,'hoverStopPropagation',2,'url',3],[],e,s,gg)
var o8C=_n('text')
_rz(z,o8C,'class',57,e,s,gg)
var c9C=_oz(z,58,e,s,gg)
_(o8C,c9C)
_(h7C,o8C)
_(tYC,h7C)
_(oXB,tYC)
var cZB=_v()
_(oXB,cZB)
if(_oz(z,59,e,s,gg)){cZB.wxVkey=1
var o0C=_mz(z,'view',['class',60,'style',1],[],e,s,gg)
var lAD=_n('ad')
_rz(z,lAD,'unitId',62,e,s,gg)
_(o0C,lAD)
_(cZB,o0C)
}
var h1B=_v()
_(oXB,h1B)
if(_oz(z,63,e,s,gg)){h1B.wxVkey=1
var aBD=_v()
_(h1B,aBD)
if(_oz(z,64,e,s,gg)){aBD.wxVkey=1
var tCD=_n('view')
_rz(z,tCD,'class',65,e,s,gg)
var eDD=_n('text')
_rz(z,eDD,'class',66,e,s,gg)
var bED=_oz(z,67,e,s,gg)
_(eDD,bED)
_(tCD,eDD)
var oFD=_v()
_(tCD,oFD)
var xGD=function(fID,oHD,cJD,gg){
var oLD=_v()
_(cJD,oLD)
var cMD=_oz(z,71,fID,oHD,gg)
var oND=_gd(x[0],cMD,e_,d_)
if(oND){
var lOD=_1z(z,70,fID,oHD,gg) || {}
var cur_globalf=gg.f
oLD.wxXCkey=3
oND(lOD,lOD,oLD,gg)
gg.f=cur_globalf
}
else _w(cMD,x[0],1,2099)
return cJD
}
oFD.wxXCkey=2
_2z(z,68,xGD,e,s,gg,oFD,'item','index','{{index}}')
_(aBD,tCD)
}
aBD.wxXCkey=1
}
fYB.wxXCkey=1
cZB.wxXCkey=1
h1B.wxXCkey=1
_(xWB,oXB)
_(r,xWB)
var tSB=_v()
_(r,tSB)
if(_oz(z,72,e,s,gg)){tSB.wxVkey=1
var aPD=_n('view')
_rz(z,aPD,'class',73,e,s,gg)
var tQD=_n('view')
_rz(z,tQD,'class',74,e,s,gg)
var eRD=_v()
_(tQD,eRD)
if(_oz(z,75,e,s,gg)){eRD.wxVkey=1
var oTD=_mz(z,'button',['bindgetuserinfo',76,'class',1,'openType',2,'size',3],[],e,s,gg)
var xUD=_oz(z,80,e,s,gg)
_(oTD,xUD)
_(eRD,oTD)
}
var bSD=_v()
_(tQD,bSD)
if(_oz(z,81,e,s,gg)){bSD.wxVkey=1
var oVD=_mz(z,'button',['bindtap',82,'class',1,'data-id',2,'size',3],[],e,s,gg)
var fWD=_oz(z,86,e,s,gg)
_(oVD,fWD)
_(bSD,oVD)
}
eRD.wxXCkey=1
bSD.wxXCkey=1
_(aPD,tQD)
var cXD=_mz(z,'button',['class',87,'hoverClass',1,'openType',2],[],e,s,gg)
var hYD=_mz(z,'image',['class',90,'src',1],[],e,s,gg)
_(cXD,hYD)
var oZD=_n('text')
_rz(z,oZD,'class',92,e,s,gg)
var c1D=_oz(z,93,e,s,gg)
_(oZD,c1D)
_(cXD,oZD)
_(aPD,cXD)
var o2D=_mz(z,'view',['bindtap',94,'class',1],[],e,s,gg)
var l3D=_mz(z,'image',['class',96,'src',1],[],e,s,gg)
_(o2D,l3D)
var a4D=_n('text')
_rz(z,a4D,'class',98,e,s,gg)
var t5D=_oz(z,99,e,s,gg)
_(a4D,t5D)
_(o2D,a4D)
_(aPD,o2D)
_(tSB,aPD)
}
var eTB=_v()
_(r,eTB)
if(_oz(z,100,e,s,gg)){eTB.wxVkey=1
var e6D=_n('view')
_rz(z,e6D,'class',101,e,s,gg)
var b7D=_n('view')
_rz(z,b7D,'class',102,e,s,gg)
var o8D=_v()
_(b7D,o8D)
if(_oz(z,103,e,s,gg)){o8D.wxVkey=1
var o0D=_mz(z,'button',['bindgetuserinfo',104,'class',1,'openType',2,'size',3],[],e,s,gg)
var fAE=_oz(z,108,e,s,gg)
_(o0D,fAE)
_(o8D,o0D)
}
var x9D=_v()
_(b7D,x9D)
if(_oz(z,109,e,s,gg)){x9D.wxVkey=1
var cBE=_mz(z,'button',['bindtap',110,'class',1,'data-id',2,'size',3],[],e,s,gg)
var hCE=_oz(z,114,e,s,gg)
_(cBE,hCE)
_(x9D,cBE)
}
o8D.wxXCkey=1
x9D.wxXCkey=1
_(e6D,b7D)
var oDE=_mz(z,'button',['class',115,'hoverClass',1,'openType',2],[],e,s,gg)
var cEE=_mz(z,'image',['class',118,'src',1],[],e,s,gg)
_(oDE,cEE)
var oFE=_n('text')
_rz(z,oFE,'class',120,e,s,gg)
var lGE=_oz(z,121,e,s,gg)
_(oFE,lGE)
_(oDE,oFE)
_(e6D,oDE)
_(eTB,e6D)
}
var bUB=_v()
_(r,bUB)
if(_oz(z,122,e,s,gg)){bUB.wxVkey=1
var aHE=_mz(z,'cover-view',['bindtap',123,'class',1],[],e,s,gg)
var tIE=_mz(z,'cover-image',['class',125,'src',1],[],e,s,gg)
_(aHE,tIE)
var eJE=_mz(z,'cover-view',['catchtap',127,'class',1],[],e,s,gg)
var bKE=_mz(z,'cover-image',['class',129,'src',1],[],e,s,gg)
_(eJE,bKE)
var oLE=_n('cover-view')
_rz(z,oLE,'class',131,e,s,gg)
var xME=_oz(z,132,e,s,gg)
_(oLE,xME)
_(eJE,oLE)
_(aHE,eJE)
_(bUB,aHE)
}
_ai(lQB,x[2],e_,x[0],1,3838)
var oNE=_v()
_(r,oNE)
var fOE=_oz(z,134,e,s,gg)
var cPE=_gd(x[0],fOE,e_,d_)
if(cPE){
var hQE=_1z(z,133,e,s,gg) || {}
var cur_globalf=gg.f
oNE.wxXCkey=3
cPE(hQE,hQE,oNE,gg)
gg.f=cur_globalf
}
else _w(fOE,x[0],1,3901)
aRB.wxXCkey=1
tSB.wxXCkey=1
eTB.wxXCkey=1
bUB.wxXCkey=1
lQB.pop()
lQB.pop()
lQB.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1],x[2],x[2]],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tech_superarticle/pages/detail/detail.wxml'] = [$gwx1_XC_2, './tech_superarticle/pages/detail/detail.wxml'];else __wxAppCode__['tech_superarticle/pages/detail/detail.wxml'] = $gwx1_XC_2( './tech_superarticle/pages/detail/detail.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['tech_superarticle/pages/detail/detail.wxss'] = setCssToHead(["body{background-color:#fff;height:100%;position:relative}\n.",[1],"page{overflow:hidden}\nwx-view{max-width:100%}\n.",[1],"resizefooter{padding-bottom:20px}\n.",[1],"articleContent{padding:0 ",[0,20],"}\n.",[1],"page__hd{padding:",[0,30]," ",[0,40],"}\n.",[1],"appinfo_name{color:#999;font-size:13px;margin-right:",[0,40],"}\n.",[1],"weui-media-box__hd_in-appmsg{border:none;border-radius:50%;height:",[0,60],";line-height:",[0,60],";margin-right:.8em;text-align:center;width:",[0,60],"}\n.",[1],"weui-media-box:before{border-top:",[0,0]," solid #e5e5e5;color:#e5e5e5;content:\x22 \x22;height:1px;left:0;position:absolute;right:0;top:0}\n.",[1],"weui-media-box{padding:0 ",[0,0],";position:relative}\n.",[1],"weui-media-box__title{word-wrap:normal;word-wrap:break-word;color:#999;font-size:11px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;width:auto}\n.",[1],"weui-media-box__bd_in-appmsg{-webkit-box-flex:1;-webkit-flex:1;flex:1;margin-left:-10px;min-width:0}\n.",[1],"worthyBox{padding:",[0,40]," 0;text-align:center}\n.",[1],"personCount{color:#999;display:block;font-size:13px;margin-top:",[0,20],"}\n.",[1],"payBtn{display:block;width:25%}\n.",[1],"headImgBox{margin-left:15%;margin-top:",[0,20],";text-align:center;width:70%}\n.",[1],"headImg{height:",[0,60],";margin-right:",[0,10],";width:",[0,60],"}\n.",[1],"bottomInfo{display:-webkit-flex;padding-bottom:",[0,40],"}\n.",[1],"readCount{margin-left:",[0,20],";margin-right:",[0,40],";padding-top:",[0,14],";text-align:left}\n.",[1],"readCount,.",[1],"tousu{color:#999;font-size:13px}\n.",[1],"zanBox{-webkit-flex:1;flex:1;padding-right:",[0,20],";text-align:right}\n.",[1],"zanImg{width:",[0,26],"}\n.",[1],"icon_praise_gray{height:15px;margin-right:",[0,8],";vertical-align:-1px;width:15px}\n.",[1],"zanCount{color:#999;font-size:13px;margin-right:",[0,20],"}\n.",[1],"adBox{background:#f2f2f2}\n.",[1],"weui-loadmore_line{border-top:1px dotted #e5e5e5;margin-top:2.4em}\n.",[1],"weui-loadmore{font-size:14px;line-height:1.6em;margin:",[0,80]," auto 1.5em;overflow:visible;text-align:center;width:80%}\n.",[1],"weui-loadmore__tips{display:inline-block;vertical-align:middle}\n.",[1],"weui-loadmore__tips_in-line{background-color:#f2f2f2;color:#999;padding:0 .55em;position:relative;top:-.9em}\n.",[1],"adImgBox{left:10%;overflow:hidden;position:relative;top:",[0,-120],";width:80%}\n.",[1],"adImg{width:100%}\n.",[1],"adBageImg{bottom:",[0,-140],";opacity:.8;position:absolute;right:0;width:",[0,120],"}\n.",[1],"comment{background:#f2f2f2;padding:",[0,20],";text-align:center}\n.",[1],"chosseCom{color:#999;font-size:14px;letter-spacing:1px}\n.",[1],"writeCom{float:right}\n.",[1],"writeCom,.",[1],"writeComT{color:#546c93;font-size:14px;letter-spacing:1px}\n.",[1],"writeComT{height:",[0,90],";line-height:",[0,90],"}\n.",[1],"writeComTh{color:#546c93;font-size:14px;letter-spacing:1px}\n.",[1],"writeComT::after,.",[1],"writeComTh::after{border:0 solid #c33}\n.",[1],"placeholder{background-color:#ebebeb;color:#cfcfcf;line-height:2.3em;margin:5px;padding:0;text-align:left}\n.",[1],"commentCell{margin-top:",[0,40],"}\n.",[1],"userImg{margin:0 5px 0 0;padding:0;text-align:center}\n.",[1],"avatar{background:#f2f2f2;height:30px;width:30px}\n.",[1],"nickName{color:#999;font-size:15px;letter-spacing:1px;padding:0}\n.",[1],"commentMsg{margin-left:2px;margin-top:0;padding:0;text-align:left;width:100%}\n.",[1],"comText{display:block;font-size:15px;letter-spacing:1px;padding:0}\n.",[1],"comZanCount{color:#999;font-size:13px;margin-right:",[0,10],"}\n.",[1],"ver-scrol{background:#00c777;height:15px;width:",[0,3],"}\n.",[1],"author,.",[1],"ver-scrol{display:inline-block;vertical-align:middle}\n.",[1],"author{color:#999;font-size:14px;margin-left:",[0,10],"}\n.",[1],"rcomZanBox{left:",[0,100],";position:relative}\n.",[1],"rcomZanBox,.",[1],"reComBox{display:inline-block;vertical-align:top}\n.",[1],"footer{background:#fff;bottom:0;box-shadow:0 -1px 3px #ddd;height:",[0,90],";left:0;position:absolute;right:0;width:100%}\n.",[1],"leftArea{width:20%}\n.",[1],"leftArea,.",[1],"pyqArea{display:inline-block;height:",[0,90],";text-align:center}\n.",[1],"pyqArea{background:#f44b52;border:none;width:40%}\n.",[1],"tabImg{height:",[0,40],";line-height:",[0,100],";margin-right:5px;margin-top:",[0,30],";width:",[0,40],"}\n.",[1],"tabText,.",[1],"tabText_right{font-size:15px;vertical-align:3px}\n.",[1],"tabText_right{color:#fff}\n.",[1],"rightArea{background:#f67479;border:none;border-radius:0;display:inline-block;height:",[0,90],";text-align:center;vertical-align:top;width:40%}\n.",[1],"rightArea:after{border:none;border-radius:0}\n.",[1],"posterView{background:rgba(0,0,0,.6);bottom:0;left:0;position:fixed;right:0;text-align:center;top:0;z-index:999}\n.",[1],"posterImg{height:",[0,780],";margin:",[0,100]," auto ",[0,0],";width:80%}\n.",[1],"keepImg{background:#f44b52;border-radius:20px;height:",[0,70],";margin:",[0,50]," auto;padding:",[0,10]," 0 0;width:",[0,300],"}\n.",[1],"sharef{height:",[0,60],";width:",[0,60],"}\n.",[1],"keepTitle,.",[1],"sharef{display:inline-block;vertical-align:middle}\n.",[1],"keepTitle{color:#fff;font-size:16px}\n.",[1],"frBtn{height:",[0,60],";width:",[0,60],"}\n.",[1],"pyqBtn{right:",[0,20],"}\n.",[1],"ad-area,.",[1],"pyqBtn{bottom:",[0,120],";position:fixed}\n.",[1],"ad-area{overflow:visible;right:",[0,40],";text-align:center}\n.",[1],"leftAreaT{width:30%}\n.",[1],"leftAreaT,.",[1],"rightAreaT{display:inline-block;height:",[0,90],";text-align:center}\n.",[1],"rightAreaT{background:#2ab08b;border:none;border-radius:0;vertical-align:middle;width:70%}\nwx-button::after{border:none}\nwx-button{background:hsla(0,0%,100%,0);display:block;line-height:inherit;overflow:visible;padding:0}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./tech_superarticle/pages/detail/detail.wxss:1:4593)",{path:"./tech_superarticle/pages/detail/detail.wxss"});
}$gwx1_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_3 || [];
function gz$gwx1_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'>'],[[6],[[7],[3,'imgUrls']],[3,'length']],[1,0]])
Z([[7],[3,'autoplay']])
Z([[7],[3,'duration']])
Z([3,'rgba(255, 255, 255, .3)'])
Z([3,'rgba(0, 0, 0, .3)'])
Z([[7],[3,'indicatorDots']])
Z([[7],[3,'interval']])
Z([[7],[3,'imgUrls']])
Z([[7],[3,'index']])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'type']],[1,2]])
Z([[6],[[7],[3,'item']],[3,'appid']])
Z([3,'active'])
Z([3,'navigate'])
Z([[6],[[7],[3,'item']],[3,'pagePath']])
Z([3,'miniProgram'])
Z([3,'release'])
Z([3,'slide-image'])
Z([[6],[[7],[3,'item']],[3,'iconPath']])
Z([3,'swipertitle'])
Z([a,[[6],[[7],[3,'item']],[3,'text']]])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'type']],[1,3]])
Z(z[11])
Z(z[12])
Z([a,[3,'../webview/webview?datasrc\x3d'],[[6],[[7],[3,'item']],[3,'link']]])
Z(z[16])
Z(z[17])
Z(z[18])
Z([a,z[19][1]])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'type']],[1,4]])
Z([3,'makePhoneCall'])
Z(z[16])
Z([[6],[[7],[3,'item']],[3,'num']])
Z(z[17])
Z(z[18])
Z([a,z[19][1]])
Z([3,'zwt'])
Z([3,'../../resource/images/d04f7ba713b97e647721a4866526400.jpg'])
Z([3,'contentBox'])
Z([[2,'!=='],[[6],[[7],[3,'categoryList']],[3,'length']],[1,0]])
Z([3,'page-section-spacing'])
Z([a,[3,'top:'],[[2,'?:'],[[2,'>'],[[6],[[7],[3,'imgUrls']],[3,'length']],[1,0]],[1,''],[1,'0']],[3,';z-index:'],[[2,'?:'],[[2,'>'],[[6],[[7],[3,'imgUrls']],[3,'length']],[1,0]],[1,''],[1,'2']],[3,';']])
Z([3,'scroll-view_H'])
Z([1,true])
Z([[7],[3,'categoryList']])
Z(z[8])
Z([3,'changePage'])
Z([a,[3,'scroll-view-item_H '],[[2,'?:'],[[2,'=='],[[7],[3,'isActive']],[[7],[3,'index']]],[1,'active'],[1,'']]])
Z([[6],[[7],[3,'item']],[3,'id']])
Z(z[8])
Z([a,[[6],[[7],[3,'item']],[3,'name']]])
Z([3,'f6'])
Z([3,'listbox'])
Z([[7],[3,'arcticleList']])
Z(z[8])
Z([[10],[[7],[3,'item']]])
Z([3,'viewCell'])
Z([[7],[3,'isLoading']])
Z([3,'loadMore_loading'])
Z([[7],[3,'isNoData']])
Z([3,'loadMore_nodata'])
Z([[10],[[7],[3,'adInfo']]])
Z([3,'adcell'])
Z([[9],[[10],[[7],[3,'tabBar']]],[[8],'isIPhoneX',[[7],[3,'isIPhoneX']]]])
Z([3,'footerWx'])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_3=true;
var x=['./tech_superarticle/pages/list/list.wxml','../templates/view-cell.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_3_1()
var cSE=e_[x[0]].i
var oTE=_v()
_(r,oTE)
if(_oz(z,0,e,s,gg)){oTE.wxVkey=1
var lUE=_mz(z,'swiper',['circular',-1,'autoplay',1,'duration',1,'indicatorActiveColor',2,'indicatorColor',3,'indicatorDots',4,'interval',5],[],e,s,gg)
var aVE=_v()
_(lUE,aVE)
var tWE=function(bYE,eXE,oZE,gg){
var o2E=_v()
_(oZE,o2E)
if(_oz(z,9,bYE,eXE,gg)){o2E.wxVkey=1
var h5E=_mz(z,'navigator',['appId',10,'hoverClass',1,'openType',2,'path',3,'target',4,'version',5],[],bYE,eXE,gg)
var o6E=_n('swiper-item')
var c7E=_mz(z,'image',['class',16,'src',1],[],bYE,eXE,gg)
_(o6E,c7E)
var o8E=_n('view')
_rz(z,o8E,'class',18,bYE,eXE,gg)
var l9E=_oz(z,19,bYE,eXE,gg)
_(o8E,l9E)
_(o6E,o8E)
_(h5E,o6E)
_(o2E,h5E)
}
var f3E=_v()
_(oZE,f3E)
if(_oz(z,20,bYE,eXE,gg)){f3E.wxVkey=1
var a0E=_mz(z,'navigator',['hoverClass',21,'openType',1,'url',2],[],bYE,eXE,gg)
var tAF=_n('swiper-item')
var eBF=_mz(z,'image',['class',24,'src',1],[],bYE,eXE,gg)
_(tAF,eBF)
var bCF=_n('view')
_rz(z,bCF,'class',26,bYE,eXE,gg)
var oDF=_oz(z,27,bYE,eXE,gg)
_(bCF,oDF)
_(tAF,bCF)
_(a0E,tAF)
_(f3E,a0E)
}
var c4E=_v()
_(oZE,c4E)
if(_oz(z,28,bYE,eXE,gg)){c4E.wxVkey=1
var xEF=_n('swiper-item')
var oFF=_mz(z,'image',['bindtap',29,'class',1,'data-phonenum',2,'src',3],[],bYE,eXE,gg)
_(xEF,oFF)
var fGF=_n('view')
_rz(z,fGF,'class',33,bYE,eXE,gg)
var cHF=_oz(z,34,bYE,eXE,gg)
_(fGF,cHF)
_(xEF,fGF)
_(c4E,xEF)
}
o2E.wxXCkey=1
f3E.wxXCkey=1
c4E.wxXCkey=1
return oZE
}
aVE.wxXCkey=2
_2z(z,7,tWE,e,s,gg,aVE,'item','index','{{index}}')
_(oTE,lUE)
}
else{oTE.wxVkey=2
var hIF=_mz(z,'image',['class',35,'src',1],[],e,s,gg)
_(oTE,hIF)
}
_ai(cSE,x[1],e_,x[0],1,1182)
var oJF=_n('view')
_rz(z,oJF,'class',37,e,s,gg)
var cKF=_v()
_(oJF,cKF)
if(_oz(z,38,e,s,gg)){cKF.wxVkey=1
var oLF=_mz(z,'view',['class',39,'style',1],[],e,s,gg)
var lMF=_mz(z,'scroll-view',['class',41,'scrollX',1],[],e,s,gg)
var aNF=_v()
_(lMF,aNF)
var tOF=function(bQF,ePF,oRF,gg){
var oTF=_mz(z,'view',['bindtap',45,'class',1,'data-ide',2,'data-identfy',3],[],bQF,ePF,gg)
var fUF=_oz(z,49,bQF,ePF,gg)
_(oTF,fUF)
_(oRF,oTF)
return oRF
}
aNF.wxXCkey=2
_2z(z,43,tOF,e,s,gg,aNF,'item','index','{{index}}')
_(oLF,lMF)
_(cKF,oLF)
}
var cVF=_n('view')
_rz(z,cVF,'class',50,e,s,gg)
_(oJF,cVF)
var hWF=_n('view')
_rz(z,hWF,'class',51,e,s,gg)
var oZF=_v()
_(hWF,oZF)
var l1F=function(t3F,a2F,e4F,gg){
var o6F=_v()
_(e4F,o6F)
var x7F=_oz(z,55,t3F,a2F,gg)
var o8F=_gd(x[0],x7F,e_,d_)
if(o8F){
var f9F=_1z(z,54,t3F,a2F,gg) || {}
var cur_globalf=gg.f
o6F.wxXCkey=3
o8F(f9F,f9F,o6F,gg)
gg.f=cur_globalf
}
else _w(x7F,x[0],1,1738)
return e4F
}
oZF.wxXCkey=2
_2z(z,52,l1F,e,s,gg,oZF,'item','index','{{index}}')
var oXF=_v()
_(hWF,oXF)
if(_oz(z,56,e,s,gg)){oXF.wxVkey=1
var c0F=_v()
_(oXF,c0F)
var hAG=_oz(z,57,e,s,gg)
var oBG=_gd(x[0],hAG,e_,d_)
if(oBG){
var cCG={}
var cur_globalf=gg.f
c0F.wxXCkey=3
oBG(cCG,cCG,c0F,gg)
gg.f=cur_globalf
}
else _w(hAG,x[0],1,1837)
}
var cYF=_v()
_(hWF,cYF)
if(_oz(z,58,e,s,gg)){cYF.wxVkey=1
var oDG=_v()
_(cYF,oDG)
var lEG=_oz(z,59,e,s,gg)
var aFG=_gd(x[0],lEG,e_,d_)
if(aFG){
var tGG={}
var cur_globalf=gg.f
oDG.wxXCkey=3
aFG(tGG,tGG,oDG,gg)
gg.f=cur_globalf
}
else _w(lEG,x[0],1,1907)
}
oXF.wxXCkey=1
cYF.wxXCkey=1
_(oJF,hWF)
cKF.wxXCkey=1
_(r,oJF)
_ai(cSE,x[1],e_,x[0],1,1977)
var eHG=_v()
_(r,eHG)
var bIG=_oz(z,61,e,s,gg)
var oJG=_gd(x[0],bIG,e_,d_)
if(oJG){
var xKG=_1z(z,60,e,s,gg) || {}
var cur_globalf=gg.f
eHG.wxXCkey=3
oJG(xKG,xKG,eHG,gg)
gg.f=cur_globalf
}
else _w(bIG,x[0],1,2040)
var oLG=_v()
_(r,oLG)
var fMG=_oz(z,63,e,s,gg)
var cNG=_gd(x[0],fMG,e_,d_)
if(cNG){
var hOG=_1z(z,62,e,s,gg) || {}
var cur_globalf=gg.f
oLG.wxXCkey=3
cNG(hOG,hOG,oLG,gg)
gg.f=cur_globalf
}
else _w(fMG,x[0],1,2094)
oTE.wxXCkey=1
cSE.pop()
cSE.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1],x[1]],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tech_superarticle/pages/list/list.wxml'] = [$gwx1_XC_3, './tech_superarticle/pages/list/list.wxml'];else __wxAppCode__['tech_superarticle/pages/list/list.wxml'] = $gwx1_XC_3( './tech_superarticle/pages/list/list.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['tech_superarticle/pages/list/list.wxss'] = setCssToHead([".",[1],"f6{background-color:#f6f6f6;height:",[0,26],";width:100%}\n.",[1],"contentBox{background-color:#f0f0f0}\n.",[1],"swiper_container{background-color:#fff;height:",[0,55],";margin-top:",[0,20],";width:100%}\n.",[1],"swiper_item{font-size:",[0,25],";letter-spacing:2px;margin-top:",[0,10],";overflow:hidden;padding:",[0,0]," ",[0,20],";text-overflow:ellipsis;white-space:nowrap}\n.",[1],"tipsImg{height:",[0,35],";width:",[0,35],"}\n.",[1],"tipsImg,.",[1],"tipsMsg{vertical-align:middle}\n.",[1],"tipsMsg{margin-left:",[0,20],"}\n.",[1],"topSection{height:",[0,20],";margin-top:",[0,20],";width:100%}\n.",[1],"page-section-spacing{background:#fff;box-shadow:0 1px 5px #ddd;height:40px;margin-top:",[0,0],";width:100%}\n.",[1],"listbox{background:#fff}\n.",[1],"weui-media-box:after{border-bottom:",[0,1]," solid #f2f2f2;bottom:0;content:\x22 \x22;height:0;left:3%;position:absolute;right:3%}\n.",[1],"scroll-view_H{padding:",[0,15]," ",[0,0]," ",[0,10]," 0;white-space:nowrap}\n.",[1],"scroll-view-item_H{display:inline-block;font-size:",[0,30],";margin-left:",[0,20],";padding:",[0,0]," ",[0,10],";width:auto}\n.",[1],"active{color:#2ab08b}\n::-webkit-scrollbar{color:transparent;height:0;width:0}\n.",[1],"swiper{height:",[0,320],"}\n.",[1],"swiper wx-image{height:100%;width:100%}\n.",[1],"weui-loadmore{font-size:14px;line-height:1.6em;margin:1.5em auto;overflow:visible;text-align:center;width:65%}\n.",[1],"recommend{color:#3888c5}\n.",[1],"hot,.",[1],"recommend{font-size:12px;margin-right:",[0,20],"}\n.",[1],"hot{color:#f44b52}\n.",[1],"author{max-width:",[0,100],";overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"author,.",[1],"time{color:#999;display:inline-block;font-size:12px;margin-right:",[0,10],";vertical-align:middle}\n.",[1],"midBox{display:-webkit-box;display:-webkit-flex;display:flex;-webkit-justify-content:space-between;justify-content:space-between}\n.",[1],"midImgbox{overflow:hidden;padding-top:10px}\n.",[1],"midImg{height:",[0,150],";width:",[0,230],"}\n.",[1],"media-box{padding:10px;position:relative}\n.",[1],"media-box:after{border-bottom:",[0,1]," solid #f2f2f2;bottom:0;content:\x22\x22;height:0;left:3%;position:absolute;right:3%}\n.",[1],"weui-media-box__hd_in-appmsg{height:",[0,150],";line-height:",[0,150],";margin-left:1em;margin-right:0;overflow:hidden;width:",[0,230],"}\n.",[1],"weui-media-box{padding:15px 10px;position:relative}\n.",[1],"weui-media-box__titleT{-webkit-box-orient:vertical;-webkit-line-clamp:2;color:#292929;display:-webkit-box;font-size:17px;line-height:1.2;overflow:hidden;text-overflow:ellipsis}\n.",[1],"swiper{height:",[0,400],"}\n.",[1],"slide-image,.",[1],"swiper-image{height:100%;width:100%}\n.",[1],"swipertitle{bottom:",[0,10],";font-size:14px;left:",[0,20],";position:absolute}\nwx-button::after{border:none}\nwx-button{background:hsla(0,0%,100%,0);display:block;line-height:inherit;overflow:visible;padding:0}\n.",[1],"swiper{height:",[0,380],";width:100%}\n.",[1],"swiper .",[1],"swiper2{height:",[0,100],";letter-spacing:",[0,1],";line-height:",[0,100],";overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"swiper .",[1],"swiper1{display:block;height:",[0,400],";width:100%}\nwx-swiper-item wx-image{display:block;height:",[0,380],";width:100%}\n.",[1],"swiper .",[1],"wx-swiper-dots{-webkit-align-items:center;align-items:center;box-sizing:border-box;display:-webkit-flex;display:flex;-webkit-justify-content:flex-end;justify-content:flex-end;padding-left:",[0,20],";width:100%}\n.",[1],"swiper .",[1],"wx-swiper-dot{background-color:#fff;border-radius:0;height:",[0,10],";margin:0 ",[0,10],"!important;opacity:1;width:",[0,35],"}\n.",[1],"swiper .",[1],"wx-swiper-dot.",[1],"wx-swiper-dot-active{background-color:#2ab08b;border-radius:0;height:",[0,10],";opacity:1;width:",[0,35],"}\n.",[1],"swiper_title{bottom:0;color:#fff;font-size:",[0,30],";font-weight:700;height:",[0,40],";left:",[0,25],";line-height:",[0,40],";position:absolute}\n.",[1],"fang{background-image:url(\x22https://tournament.oss-cn-beijing.aliyuncs.com/WQJ/ICON/icon1.jpg\x22)}\n.",[1],"zwt{height:",[0,340],";width:100%}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./tech_superarticle/pages/list/list.wxss:1:2607)",{path:"./tech_superarticle/pages/list/list.wxss"});
}$gwx1_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_4 || [];
function gz$gwx1_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'weui-panel'])
Z([3,'weui-panel__hd'])
Z([3,'请选择投诉原因'])
Z([3,'weui-panel__bd'])
Z([3,'border:none'])
Z([3,'weui-media-box weui-media-box_small-appmsg'])
Z([3,'padding:15px;border:none;'])
Z([3,'weui-cells weui-cells_in-small-appmsg'])
Z(z[4])
Z([3,'weui-cell weui-cell_access'])
Z([a,[3,'./tousuMsg/tousuMsg?title\x3d'],[[7],[3,'title']],[3,'\x26id\x3d'],[[7],[3,'id']],[3,'\x26appimg\x3d'],[[7],[3,'appimg']],[3,'\x26reason\x3d色情']])
Z([3,'weui-cell__bd weui-cell_primary'])
Z([3,'size'])
Z([3,'色情'])
Z(z[9])
Z([a,[3,'./youdao/youdao?title\x3d'],z[10][2],z[10][3],z[10][4],z[10][5],z[10][6]])
Z(z[11])
Z(z[12])
Z([3,'诱导'])
Z([3,'weui-cell__ft weui-cell__ft_in-access'])
Z(z[9])
Z([3,'weui-cell_active'])
Z([a,z[10][1],z[10][2],z[10][3],z[10][4],z[10][5],z[10][6],[3,'\x26reason\x3d骚扰']])
Z(z[11])
Z(z[12])
Z([3,'骚扰'])
Z(z[9])
Z([a,z[10][1],z[10][2],z[10][3],z[10][4],z[10][5],z[10][6],[3,'\x26reason\x3d欺诈']])
Z(z[11])
Z(z[12])
Z([3,'欺诈'])
Z(z[9])
Z([a,z[10][1],z[10][2],z[10][3],z[10][4],z[10][5],z[10][6],[3,'\x26reason\x3d恶意营销']])
Z(z[11])
Z(z[12])
Z([3,'恶意营销'])
Z(z[9])
Z([a,z[10][1],z[10][2],z[10][3],z[10][4],z[10][5],z[10][6],[3,'\x26reason\x3d与服务类目不符']])
Z(z[11])
Z(z[12])
Z([3,'与服务类目不符'])
Z(z[9])
Z([a,z[10][1],z[10][2],z[10][3],z[10][4],z[10][5],z[10][6],[3,'\x26reason\x3d违法犯罪']])
Z(z[11])
Z(z[12])
Z([3,'违法犯罪'])
Z(z[9])
Z([a,z[10][1],z[10][2],z[10][3],z[10][4],z[10][5],z[10][6],[3,'\x26reason\x3d侵权（冒名、诽谤、抄袭）']])
Z(z[11])
Z(z[12])
Z([3,'侵权（冒名、诽谤、抄袭）'])
Z(z[9])
Z([a,[3,'./disInformation/disInformation?title\x3d'],z[10][2],z[10][3],z[10][4],z[10][5],z[10][6]])
Z(z[11])
Z(z[12])
Z([3,'不实信息'])
Z(z[19])
Z(z[9])
Z([a,z[10][1],z[10][2],z[10][3],z[10][4],z[10][5],z[10][6],[3,'\x26reason\x3d隐私信息收集']])
Z(z[11])
Z(z[12])
Z([3,'隐私信息收集'])
Z(z[9])
Z([a,z[10][1],z[10][2],z[10][3],z[10][4],z[10][5],z[10][6],[3,'\x26reason\x3d其他']])
Z(z[11])
Z(z[12])
Z([3,'其他'])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_4=true;
var x=['./tech_superarticle/pages/tousu/tousu.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_4_1()
var cQG=_n('view')
_rz(z,cQG,'class',0,e,s,gg)
var oRG=_n('view')
_rz(z,oRG,'class',1,e,s,gg)
var lSG=_oz(z,2,e,s,gg)
_(oRG,lSG)
_(cQG,oRG)
var aTG=_mz(z,'view',['class',3,'style',1],[],e,s,gg)
var tUG=_mz(z,'view',['class',5,'style',1],[],e,s,gg)
var eVG=_mz(z,'view',['class',7,'style',1],[],e,s,gg)
var bWG=_mz(z,'navigator',['class',9,'url',1],[],e,s,gg)
var oXG=_n('view')
_rz(z,oXG,'class',11,e,s,gg)
var xYG=_n('view')
_rz(z,xYG,'class',12,e,s,gg)
var oZG=_oz(z,13,e,s,gg)
_(xYG,oZG)
_(oXG,xYG)
_(bWG,oXG)
_(eVG,bWG)
var f1G=_mz(z,'navigator',['class',14,'url',1],[],e,s,gg)
var c2G=_n('view')
_rz(z,c2G,'class',16,e,s,gg)
var h3G=_n('view')
_rz(z,h3G,'class',17,e,s,gg)
var o4G=_oz(z,18,e,s,gg)
_(h3G,o4G)
_(c2G,h3G)
_(f1G,c2G)
var c5G=_n('view')
_rz(z,c5G,'class',19,e,s,gg)
_(f1G,c5G)
_(eVG,f1G)
var o6G=_mz(z,'navigator',['class',20,'hoverClass',1,'url',2],[],e,s,gg)
var l7G=_n('view')
_rz(z,l7G,'class',23,e,s,gg)
var a8G=_n('view')
_rz(z,a8G,'class',24,e,s,gg)
var t9G=_oz(z,25,e,s,gg)
_(a8G,t9G)
_(l7G,a8G)
_(o6G,l7G)
_(eVG,o6G)
var e0G=_mz(z,'navigator',['class',26,'url',1],[],e,s,gg)
var bAH=_n('view')
_rz(z,bAH,'class',28,e,s,gg)
var oBH=_n('view')
_rz(z,oBH,'class',29,e,s,gg)
var xCH=_oz(z,30,e,s,gg)
_(oBH,xCH)
_(bAH,oBH)
_(e0G,bAH)
_(eVG,e0G)
var oDH=_mz(z,'navigator',['class',31,'url',1],[],e,s,gg)
var fEH=_n('view')
_rz(z,fEH,'class',33,e,s,gg)
var cFH=_n('view')
_rz(z,cFH,'class',34,e,s,gg)
var hGH=_oz(z,35,e,s,gg)
_(cFH,hGH)
_(fEH,cFH)
_(oDH,fEH)
_(eVG,oDH)
var oHH=_mz(z,'navigator',['class',36,'url',1],[],e,s,gg)
var cIH=_n('view')
_rz(z,cIH,'class',38,e,s,gg)
var oJH=_n('view')
_rz(z,oJH,'class',39,e,s,gg)
var lKH=_oz(z,40,e,s,gg)
_(oJH,lKH)
_(cIH,oJH)
_(oHH,cIH)
_(eVG,oHH)
var aLH=_mz(z,'navigator',['class',41,'url',1],[],e,s,gg)
var tMH=_n('view')
_rz(z,tMH,'class',43,e,s,gg)
var eNH=_n('view')
_rz(z,eNH,'class',44,e,s,gg)
var bOH=_oz(z,45,e,s,gg)
_(eNH,bOH)
_(tMH,eNH)
_(aLH,tMH)
_(eVG,aLH)
var oPH=_mz(z,'navigator',['class',46,'url',1],[],e,s,gg)
var xQH=_n('view')
_rz(z,xQH,'class',48,e,s,gg)
var oRH=_n('view')
_rz(z,oRH,'class',49,e,s,gg)
var fSH=_oz(z,50,e,s,gg)
_(oRH,fSH)
_(xQH,oRH)
_(oPH,xQH)
_(eVG,oPH)
var cTH=_mz(z,'navigator',['class',51,'url',1],[],e,s,gg)
var hUH=_n('view')
_rz(z,hUH,'class',53,e,s,gg)
var oVH=_n('view')
_rz(z,oVH,'class',54,e,s,gg)
var cWH=_oz(z,55,e,s,gg)
_(oVH,cWH)
_(hUH,oVH)
_(cTH,hUH)
var oXH=_n('view')
_rz(z,oXH,'class',56,e,s,gg)
_(cTH,oXH)
_(eVG,cTH)
var lYH=_mz(z,'navigator',['class',57,'url',1],[],e,s,gg)
var aZH=_n('view')
_rz(z,aZH,'class',59,e,s,gg)
var t1H=_n('view')
_rz(z,t1H,'class',60,e,s,gg)
var e2H=_oz(z,61,e,s,gg)
_(t1H,e2H)
_(aZH,t1H)
_(lYH,aZH)
_(eVG,lYH)
var b3H=_mz(z,'navigator',['class',62,'url',1],[],e,s,gg)
var o4H=_n('view')
_rz(z,o4H,'class',64,e,s,gg)
var x5H=_n('view')
_rz(z,x5H,'class',65,e,s,gg)
var o6H=_oz(z,66,e,s,gg)
_(x5H,o6H)
_(o4H,x5H)
_(b3H,o4H)
_(eVG,b3H)
_(tUG,eVG)
_(aTG,tUG)
_(cQG,aTG)
_(r,cQG)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tech_superarticle/pages/tousu/tousu.wxml'] = [$gwx1_XC_4, './tech_superarticle/pages/tousu/tousu.wxml'];else __wxAppCode__['tech_superarticle/pages/tousu/tousu.wxml'] = $gwx1_XC_4( './tech_superarticle/pages/tousu/tousu.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['tech_superarticle/pages/tousu/tousu.wxss'] = setCssToHead(["wx-view{overflow:visible}\n.",[1],"weui-cell{margin:0 15px}\n.",[1],"size{font-size:",[0,26],";margin:",[0,10]," 0}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./tech_superarticle/pages/tousu/tousu.wxss:1:1)",{path:"./tech_superarticle/pages/tousu/tousu.wxss"});
}