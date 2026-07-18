var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){$gwxc++;if($gwxc>=16e3){throw"Dom limit exceeded, please check if there's any mistake you've made."}return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";__wxCodeSpace__.addComponentStaticConfig('pages/my_pages/account/account',{"navigationBarTitleText":"登录京东账号","usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/my_pages/accountv2/components/account-login/index',{"component":true,"usingComponents":{"jcap":"plugin://wx8568bdcce6406770/jcap"}});__wxCodeSpace__.addComponentStaticConfig('pages/my_pages/accountv2/components/bind-alert/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/my_pages/accountv2/components/bind-coupon/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/my_pages/accountv2/components/bind-loading/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/my_pages/accountv2/components/bind-scene/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/my_pages/accountv2/components/blocknumber-selector/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/my_pages/accountv2/components/help-alert/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/my_pages/accountv2/components/horizontal-tips/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/my_pages/accountv2/components/log-status/index',{"component":true,"usingComponents":{"bind-coupon":"../bind-coupon/index","success-resource":"../success-resource/index"}});__wxCodeSpace__.addComponentStaticConfig('pages/my_pages/accountv2/components/mobile-login/index',{"component":true,"usingComponents":{"bind-loading":"../bind-loading/index","jcap":"plugin://wx8568bdcce6406770/jcap"}});__wxCodeSpace__.addComponentStaticConfig('pages/my_pages/accountv2/components/set-password/index',{"component":true,"usingComponents":{"bind-loading":"../bind-loading/index","verify-code":"../verify-code/index"}});__wxCodeSpace__.addComponentStaticConfig('pages/my_pages/accountv2/components/success-resource/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/my_pages/accountv2/components/switch-account/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/my_pages/accountv2/components/verify-code/index',{"component":true,"usingComponents":{"bind-loading":"../bind-loading/index","jcap":"plugin://wx8568bdcce6406770/jcap"}});__wxCodeSpace__.addComponentStaticConfig('pages/my_pages/accountv2/components/wechat-login/index',{"component":true,"usingComponents":{"verify-code":"../verify-code/index"}});__wxCodeSpace__.addComponentStaticConfig('pages/my_pages/accountv2/index',{"navigationBarTitleText":"登录","usingComponents":{"log-status":"./components/log-status/index","bind-alert":"./components/bind-alert/index","help-alert":"./components/help-alert/index","bind-scene":"./components/bind-scene/index","bind-loading":"./components/bind-loading/index","wechat-login":"./components/wechat-login/index","mobile-login":"./components/mobile-login/index","account-login":"./components/account-login/index","switch-account":"./components/switch-account/index","set-password":"./components/set-password/index","horizontal-tips":"./components/horizontal-tips/index","blocknumber-selector":"./components/blocknumber-selector/index","privacy-modal":"/components/privacyPopup/privacyPopup"}});__wxCodeSpace__.addComponentStaticConfig('pages/my_pages/balance/balance',{"navigationBarTitleText":"账户余额","usingComponents":{"quick-nav":"/pages/common-components/quick-nav/quick-nav","nav-bar":"/components/nav-bar/nav-bar"},"componentPlaceholder":{"quick-nav":"view"},"navigationStyle":"custom","__warning__":"invalid page.json [\"componentPlaceholder\"]"});__wxCodeSpace__.addComponentStaticConfig('pages/my_pages/bindresult/bindresult',{"navigationBarTitleText":"绑定完成","usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/my_pages/components/modal-info/modal-info',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/my_pages/coupon/coupon',{"navigationBarTitleText":"优惠券","usingComponents":{},"componentPlaceholder":{"quick-nav":"view"},"navigationStyle":"custom","__warning__":"invalid page.json [\"componentPlaceholder\"]"});__wxCodeSpace__.addComponentStaticConfig('pages/my_pages/coupon_daojia_shoplist/coupon_daojia_shoplist',{"navigationBarTitleText":"选择门店","usingComponents":{"AddressLayer":"/pages/common-components/address-layer/index"},"componentPlaceholder":{"AddressLayer":"view"},"__warning__":"invalid page.json [\"componentPlaceholder\"]"});__wxCodeSpace__.addComponentStaticConfig('pages/my_pages/coupon_jd/components/coupon-account/index',{"component":true,"usingComponents":{"modal":"../modal/index"}});__wxCodeSpace__.addComponentStaticConfig('pages/my_pages/coupon_jd/components/coupon-empty/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/my_pages/coupon_jd/components/coupon-error/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/my_pages/coupon_jd/components/coupon-filter/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/my_pages/coupon_jd/components/coupon-list/index',{"component":true,"usingComponents":{"send-coupon":"plugin://wxf3f436ba9bd4be7b/send-coupon"}});__wxCodeSpace__.addComponentStaticConfig('pages/my_pages/coupon_jd/components/coupon-tab/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/my_pages/coupon_jd/components/modal/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/my_pages/coupon_jd/coupon',{"navigationBarTitleText":"优惠券","usingComponents":{"nav-bar":"../../../components/nav-bar/nav-bar","quick-nav":"/pages/common-components/quick-nav/quick-nav","modal":"./components/modal/index","coupon-tab":"./components/coupon-tab/index","coupon-filter":"./components/coupon-filter/index","coupon-list":"./components/coupon-list/index","coupon-empty":"./components/coupon-empty/index","coupon-error":"./components/coupon-error/index","coupon-account":"./components/coupon-account/index"},"componentPlaceholder":{"quick-nav":"view"},"navigationStyle":"custom","__warning__":"invalid page.json [\"componentPlaceholder\"]"});__wxCodeSpace__.addComponentStaticConfig('pages/my_pages/coupon_share/coupon_share',{"navigationBarTitleText":"优惠券","usingComponents":{"nav-bar":"/components/nav-bar/nav-bar"},"navigationStyle":"custom"});__wxCodeSpace__.addComponentStaticConfig('pages/my_pages/ecard/bind/bind',{"navigationBarTitleText":"绑定礼品卡","usingComponents":{"nav-bar":"/components/nav-bar/nav-bar","modal-info":"../../components/modal-info/modal-info"},"navigationStyle":"custom"});__wxCodeSpace__.addComponentStaticConfig('pages/my_pages/ecard/index/index',{"navigationBarTitleText":"礼品卡","usingComponents":{"quick-nav":"/pages/common-components/quick-nav/quick-nav","nav-bar":"/components/nav-bar/nav-bar","modal-info":"../../components/modal-info/modal-info"},"componentPlaceholder":{"quick-nav":"view"},"navigationStyle":"custom","__warning__":"invalid page.json [\"componentPlaceholder\"]"});__wxCodeSpace__.addComponentStaticConfig('pages/my_pages/frozenaccount/frozenaccount',{"navigationBarTitleText":"账号申诉","usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/my_pages/guide/guide',{"navigationBarTitleText":"账户余额","usingComponents":{"nav-bar":"/components/nav-bar/nav-bar"},"navigationStyle":"custom"});__wxCodeSpace__.addComponentStaticConfig('pages/my_pages/mid/components/bind-loading/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/my_pages/mid/mid',{"navigationBarTitleText":"登录认证结果","usingComponents":{"bind-loading":"./components/bind-loading/index"}});__wxCodeSpace__.addComponentStaticConfig('pages/my_pages/newpay/index',{"navigationBarTitleText":"免密支付设置","navigationStyle":"custom","usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/my_pages/pay/index',{"navigationBarTitleText":"开通免密支付","usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/my_pages/silverSetting/index',{"navigationBarTitleText":"模式切换","usingComponents":{"nav-bar":"../../../components/nav-bar/nav-bar"},"navigationStyle":"custom"});__wxCodeSpace__.addComponentStaticConfig('pages/my_pages/unbindtel/unbindtel',{"navigationBarTitleText":"解绑手机号","usingComponents":{}});__wxCodeSpace__.addTemplateDependencies("pages/my_pages/accountv2/components/account-login/index",["common/toast/toast"]);__wxCodeSpace__.addTemplateDependencies("pages/my_pages/accountv2/components/mobile-login/index",["common/modal/modal","common/toast/toast"]);__wxCodeSpace__.addTemplateDependencies("pages/my_pages/accountv2/components/switch-account/index",["common/toast/toast"]);__wxCodeSpace__.addTemplateDependencies("pages/my_pages/accountv2/components/wechat-login/index",["common/toast/toast"]);__wxCodeSpace__.addTemplateDependencies("pages/my_pages/accountv2/index",["common/modal/modal","common/toast/toast"]);__wxCodeSpace__.addTemplateDependencies("pages/my_pages/bindresult/bindresult",["common/modal/modal","common/toast/toast"]);__wxCodeSpace__.addTemplateDependencies("pages/my_pages/coupon_jd/coupon",["common/toast/toast"]);__wxCodeSpace__.addTemplateDependencies("pages/my_pages/coupon_share/coupon_share",["common/toast/toast","pages/my_pages/coupon_share/coupon/coupon","pages/my_pages/coupon_share/modal/modal"]);__wxCodeSpace__.addTemplateDependencies("pages/my_pages/ecard/bind/bind",["common/toast/toast"]);__wxCodeSpace__.addTemplateDependencies("pages/my_pages/ecard/index/index",["common/toast/toast","pages/my_pages/ecard/index/templates/card_unusable_tpl","pages/my_pages/ecard/index/templates/card_zero","pages/my_pages/ecard/index/templates/ecard_useable_tpl","pages/my_pages/ecard/index/templates/jpcard_useable_tpl"]);__wxCodeSpace__.addTemplateDependencies("pages/my_pages/frozenaccount/frozenaccount",["common/modal/modal","common/toast/toast"]);__wxCodeSpace__.addTemplateDependencies("pages/my_pages/mid/mid",["common/modal/modal","common/toast/toast"]);__wxCodeSpace__.addTemplateDependencies("pages/my_pages/pay/index",["common/toast/toast"]);__wxCodeSpace__.addTemplateDependencies("pages/my_pages/unbindtel/unbindtel",["common/modal/modal","common/toast/toast"]);	var __wxAppConsole__ = console;definePlugin("plugin://wx8568bdcce6406770", function(define, require, module, exports, global, wx, App, Page, Component, Behavior, getApp, getCurrentPages, console, requireMiniProgram, WXWebAssembly, __wxCodeSpace__) {            var __vd_version_info__=__vd_version_info__||{};            if (typeof console === 'undefined') {console=__wxAppConsole__; };			
			/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx_wx8568bdcce6406770=function(path,global){
if(typeof global === 'undefined') global={};if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
function _(a,b){if(typeof(b)!='undefined')a.children.push(b);}
function _v(k){if(typeof(k)!='undefined')return {tag:'virtual','wxKey':k,children:[]};return {tag:'virtual',children:[]};}
function _n(tag){$gwxc++;if($gwxc>=16000){throw 'Dom limit exceeded, please check if there\'s any mistake you\'ve made.'};return {tag:'wx-'+tag,attr:{},children:[],n:[],raw:{},generics:{}}}
function _p(a,b){b&&a.properities.push(b);}
function _s(scope,env,key){return typeof(scope[key])!='undefined'?scope[key]:env[key]}
function _wp(m){console.warn("WXMLRT_$gwx_wx8568bdcce6406770:"+m)}
function _wl(tname,prefix){_wp(prefix+':-1:-1:-1: Template `' + tname + '` is being called recursively, will be stop.')}
$gwn=console.warn;
$gwl=console.log;
function $gwh()
{
function x()
{
}
x.prototype = 
{
hn: function( obj, all )
{
if( typeof(obj) == 'object' )
{
var cnt=0;
var any1=false,any2=false;
for(var x in obj)
{
any1=any1|x==='__value__';
any2=any2|x==='__wxspec__';
cnt++;
if(cnt>2)break;
}
return cnt == 2 && any1 && any2 && ( all || obj.__wxspec__ !== 'm' || this.hn(obj.__value__) === 'h' ) ? "h" : "n";
}
return "n";
},
nh: function( obj, special )
{
return { __value__: obj, __wxspec__: special ? special : true }
},
rv: function( obj )
{
return this.hn(obj,true)==='n'?obj:this.rv(obj.__value__);
},
hm: function( obj )
{
if( typeof(obj) == 'object' )
{
var cnt=0;
var any1=false,any2=false;
for(var x in obj)
{
any1=any1|x==='__value__';
any2=any2|x==='__wxspec__';
cnt++;
if(cnt>2)break;
}
return cnt == 2 && any1 && any2 && (obj.__wxspec__ === 'm' || this.hm(obj.__value__) );
}
return false;
}
}
return new x;
}
wh=$gwh();
function $gstack(s){
var tmp=s.split('\n '+' '+' '+' ');
for(var i=0;i<tmp.length;++i){
if(0==i) continue;
if(")"===tmp[i][tmp[i].length-1])
tmp[i]=tmp[i].replace(/\s\(.*\)$/,"");
else
tmp[i]="at anonymous function";
}
return tmp.join('\n '+' '+' '+' ');
}
function $gwrt( should_pass_type_info )
{
function ArithmeticEv( ops, e, s, g, o )
{
var _f = false;
var rop = ops[0][1];
var _a,_b,_c,_d, _aa, _bb;
switch( rop )
{
case '?:':
_a = rev( ops[1], e, s, g, o, _f );
_c = should_pass_type_info && ( wh.hn(_a) === 'h' );
_d = wh.rv( _a ) ? rev( ops[2], e, s, g, o, _f ) : rev( ops[3], e, s, g, o, _f );
_d = _c && wh.hn( _d ) === 'n' ? wh.nh( _d, 'c' ) : _d;
return _d;
break;
case '&&':
_a = rev( ops[1], e, s, g, o, _f );
_c = should_pass_type_info && ( wh.hn(_a) === 'h' );
_d = wh.rv( _a ) ? rev( ops[2], e, s, g, o, _f ) : wh.rv( _a );
_d = _c && wh.hn( _d ) === 'n' ? wh.nh( _d, 'c' ) : _d;
return _d;
break;
case '||':
_a = rev( ops[1], e, s, g, o, _f );
_c = should_pass_type_info && ( wh.hn(_a) === 'h' );
_d = wh.rv( _a ) ? wh.rv(_a) : rev( ops[2], e, s, g, o, _f );
_d = _c && wh.hn( _d ) === 'n' ? wh.nh( _d, 'c' ) : _d;
return _d;
break;
case '+':
case '*':
case '/':
case '%':
case '|':
case '^':
case '&':
case '===':
case '==':
case '!=':
case '!==':
case '>=':
case '<=':
case '>':
case '<':
case '<<':
case '>>':
_a = rev( ops[1], e, s, g, o, _f );
_b = rev( ops[2], e, s, g, o, _f );
_c = should_pass_type_info && (wh.hn( _a ) === 'h' || wh.hn( _b ) === 'h');
switch( rop )
{
case '+':
_d = wh.rv( _a ) + wh.rv( _b );
break;
case '*':
_d = wh.rv( _a ) * wh.rv( _b );
break;
case '/':
_d = wh.rv( _a ) / wh.rv( _b );
break;
case '%':
_d = wh.rv( _a ) % wh.rv( _b );
break;
case '|':
_d = wh.rv( _a ) | wh.rv( _b );
break;
case '^':
_d = wh.rv( _a ) ^ wh.rv( _b );
break;
case '&':
_d = wh.rv( _a ) & wh.rv( _b );
break;
case '===':
_d = wh.rv( _a ) === wh.rv( _b );
break;
case '==':
_d = wh.rv( _a ) == wh.rv( _b );
break;
case '!=':
_d = wh.rv( _a ) != wh.rv( _b );
break;
case '!==':
_d = wh.rv( _a ) !== wh.rv( _b );
break;
case '>=':
_d = wh.rv( _a ) >= wh.rv( _b );
break;
case '<=':
_d = wh.rv( _a ) <= wh.rv( _b );
break;
case '>':
_d = wh.rv( _a ) > wh.rv( _b );
break;
case '<':
_d = wh.rv( _a ) < wh.rv( _b );
break;
case '<<':
_d = wh.rv( _a ) << wh.rv( _b );
break;
case '>>':
_d = wh.rv( _a ) >> wh.rv( _b );
break;
default:
break;
}
return _c ? wh.nh( _d, "c" ) : _d;
break;
case '-':
_a = ops.length === 3 ? rev( ops[1], e, s, g, o, _f ) : 0;
_b = ops.length === 3 ? rev( ops[2], e, s, g, o, _f ) : rev( ops[1], e, s, g, o, _f );
_c = should_pass_type_info && (wh.hn( _a ) === 'h' || wh.hn( _b ) === 'h');
_d = _c ? wh.rv( _a ) - wh.rv( _b ) : _a - _b;
return _c ? wh.nh( _d, "c" ) : _d;
break;
case '!':
_a = rev( ops[1], e, s, g, o, _f );
_c = should_pass_type_info && (wh.hn( _a ) == 'h');
_d = !wh.rv(_a);
return _c ? wh.nh( _d, "c" ) : _d;
case '~':
_a = rev( ops[1], e, s, g, o, _f );
_c = should_pass_type_info && (wh.hn( _a ) == 'h');
_d = ~wh.rv(_a);
return _c ? wh.nh( _d, "c" ) : _d;
default:
$gwn('unrecognized op' + rop );
}
}
function rev( ops, e, s, g, o, newap )
{
var op = ops[0];
var _f = false;
if ( typeof newap !== "undefined" ) o.ap = newap;
if( typeof(op)==='object' )
{
var vop=op[0];
var _a, _aa, _b, _bb, _c, _d, _s, _e, _ta, _tb, _td;
switch(vop)
{
case 2:
return ArithmeticEv(ops,e,s,g,o);
break;
case 4: 
return rev( ops[1], e, s, g, o, _f );
break;
case 5: 
switch( ops.length )
{
case 2: 
_a = rev( ops[1],e,s,g,o,_f );
return should_pass_type_info?[_a]:[wh.rv(_a)];
return [_a];
break;
case 1: 
return [];
break;
default:
_a = rev( ops[1],e,s,g,o,_f );
_b = rev( ops[2],e,s,g,o,_f );
_a.push( 
should_pass_type_info ?
_b :
wh.rv( _b )
);
return _a;
break;
}
break;
case 6:
_a = rev(ops[1],e,s,g,o);
var ap = o.ap;
_ta = wh.hn(_a)==='h';
_aa = _ta ? wh.rv(_a) : _a;
o.is_affected |= _ta;
if( should_pass_type_info )
{
if( _aa===null || typeof(_aa) === 'undefined' )
{
return _ta ? wh.nh(undefined, 'e') : undefined;
}
_b = rev(ops[2],e,s,g,o,_f);
_tb = wh.hn(_b) === 'h';
_bb = _tb ? wh.rv(_b) : _b;
o.ap = ap;
o.is_affected |= _tb;
if( _bb===null || typeof(_bb) === 'undefined' || 
_bb === "__proto__" || _bb === "prototype" || _bb === "caller" ) 
{
return (_ta || _tb) ? wh.nh(undefined, 'e') : undefined;
}
_d = _aa[_bb];
if ( typeof _d === 'function' && !ap ) _d = undefined;
_td = wh.hn(_d)==='h';
o.is_affected |= _td;
return (_ta || _tb) ? (_td ? _d : wh.nh(_d, 'e')) : _d;
}
else
{
if( _aa===null || typeof(_aa) === 'undefined' )
{
return undefined;
}
_b = rev(ops[2],e,s,g,o,_f);
_tb = wh.hn(_b) === 'h';
_bb = _tb ? wh.rv(_b) : _b;
o.ap = ap;
o.is_affected |= _tb;
if( _bb===null || typeof(_bb) === 'undefined' || 
_bb === "__proto__" || _bb === "prototype" || _bb === "caller" ) 
{
return undefined;
}
_d = _aa[_bb];
if ( typeof _d === 'function' && !ap ) _d = undefined;
_td = wh.hn(_d)==='h';
o.is_affected |= _td;
return _td ? wh.rv(_d) : _d;
}
case 7: 
switch(ops[1][0])
{
case 11:
o.is_affected |= wh.hn(g)==='h';
return g;
case 3:
_s = wh.rv( s );
_e = wh.rv( e );
_b = ops[1][1];
if (g && g.f && g.f.hasOwnProperty(_b) )
{
_a = g.f;
o.ap = true;
}
else
{
_a = _s && _s.hasOwnProperty(_b) ? 
s : (_e && _e.hasOwnProperty(_b) ? e : undefined );
}
if( should_pass_type_info )
{
if( _a )
{
_ta = wh.hn(_a) === 'h';
_aa = _ta ? wh.rv( _a ) : _a;
_d = _aa[_b];
_td = wh.hn(_d) === 'h';
o.is_affected |= _ta || _td;
_d = _ta && !_td ? wh.nh(_d,'e') : _d;
return _d;
}
}
else
{
if( _a )
{
_ta = wh.hn(_a) === 'h';
_aa = _ta ? wh.rv( _a ) : _a;
_d = _aa[_b];
_td = wh.hn(_d) === 'h';
o.is_affected |= _ta || _td;
return wh.rv(_d);
}
}
return undefined;
}
break;
case 8: 
_a = {};
_a[ops[1]] = rev(ops[2],e,s,g,o,_f);
return _a;
break;
case 9: 
_a = rev(ops[1],e,s,g,o,_f);
_b = rev(ops[2],e,s,g,o,_f);
function merge( _a, _b, _ow )
{
var ka, _bbk;
_ta = wh.hn(_a)==='h';
_tb = wh.hn(_b)==='h';
_aa = wh.rv(_a);
_bb = wh.rv(_b);
for(var k in _bb)
{
if ( _ow || !_aa.hasOwnProperty(k) )
{
_aa[k] = should_pass_type_info ? (_tb ? wh.nh(_bb[k],'e') : _bb[k]) : wh.rv(_bb[k]);
}
}
return _a;
}
var _c = _a
var _ow = true
if ( typeof(ops[1][0]) === "object" && ops[1][0][0] === 10 ) {
_a = _b
_b = _c
_ow = false
}
if ( typeof(ops[1][0]) === "object" && ops[1][0][0] === 10 ) {
var _r = {}
return merge( merge( _r, _a, _ow ), _b, _ow );
}
else
return merge( _a, _b, _ow );
break;
case 10:
_a = rev(ops[1],e,s,g,o,_f);
_a = should_pass_type_info ? _a : wh.rv( _a );
return _a ;
break;
case 12:
var _r;
_a = rev(ops[1],e,s,g,o);
if ( !o.ap )
{
return should_pass_type_info && wh.hn(_a)==='h' ? wh.nh( _r, 'f' ) : _r;
}
var ap = o.ap;
_b = rev(ops[2],e,s,g,o,_f);
o.ap = ap;
_ta = wh.hn(_a)==='h';
_tb = _ca(_b);
_aa = wh.rv(_a);	
_bb = wh.rv(_b); snap_bb=$gdc(_bb,"nv_");
try{
_r = typeof _aa === "function" ? $gdc(_aa.apply(null, snap_bb)) : undefined;
} catch (e){
e.message = e.message.replace(/nv_/g,"");
e.stack = e.stack.substring(0,e.stack.indexOf("\n", e.stack.lastIndexOf("at nv_")));
e.stack = e.stack.replace(/\snv_/g," "); 
e.stack = $gstack(e.stack);	
if(g.debugInfo)
{
e.stack += "\n "+" "+" "+" at "+g.debugInfo[0]+":"+g.debugInfo[1]+":"+g.debugInfo[2];
console.error(e);
}
_r = undefined;
}
return should_pass_type_info && (_tb || _ta) ? wh.nh( _r, 'f' ) : _r;
}
}
else
{
if( op === 3 || op === 1) return ops[1];
else if( op === 11 ) 
{
var _a='';
for( var i = 1 ; i < ops.length ; i++ )
{
var xp = wh.rv(rev(ops[i],e,s,g,o,_f));
_a += typeof(xp) === 'undefined' ? '' : xp;
}
return _a;
}
}
}
function wrapper( ops, e, s, g, o, newap )
{
if( ops[0] == '11182016' )
{
g.debugInfo = ops[2];
return rev( ops[1], e, s, g, o, newap );
}
else
{
g.debugInfo = null;
return rev( ops, e, s, g, o, newap );
}
}
return wrapper;
}
gra=$gwrt(true); 
grb=$gwrt(false); 
function TestTest( expr, ops, e,s,g, expect_a, expect_b, expect_affected )
{
{
var o = {is_affected:false};
var a = gra( ops, e,s,g, o );
if( JSON.stringify(a) != JSON.stringify( expect_a )
|| o.is_affected != expect_affected )
{
console.warn( "A. " + expr + " get result " + JSON.stringify(a) + ", " + o.is_affected + ", but " + JSON.stringify( expect_a ) + ", " + expect_affected + " is expected" );
}
}
{
var o = {is_affected:false};
var a = grb( ops, e,s,g, o );
if( JSON.stringify(a) != JSON.stringify( expect_b )
|| o.is_affected != expect_affected )
{
console.warn( "B. " + expr + " get result " + JSON.stringify(a) + ", " + o.is_affected + ", but " + JSON.stringify( expect_b ) + ", " + expect_affected + " is expected" );
}
}
}

function wfor( to_iter, func, env, _s, global, father, itemname, indexname, keyname )
{
var _n = wh.hn( to_iter ) === 'n'; 
var scope = wh.rv( _s ); 
var has_old_item = scope.hasOwnProperty(itemname);
var has_old_index = scope.hasOwnProperty(indexname);
var old_item = scope[itemname];
var old_index = scope[indexname];
var full = Object.prototype.toString.call(wh.rv(to_iter));
var type = full[8]; 
if( type === 'N' && full[10] === 'l' ) type = 'X'; 
var _y;
if( _n )
{
if( type === 'A' ) 
{
var r_iter_item;
for( var i = 0 ; i < to_iter.length ; i++ )
{
scope[itemname] = to_iter[i];
scope[indexname] = _n ? i : wh.nh(i, 'h');
r_iter_item = wh.rv(to_iter[i]);
var key = keyname && r_iter_item ? (keyname==="*this" ? r_iter_item : wh.rv(r_iter_item[keyname])) : undefined;
_y = _v(key);
_(father,_y);
func( env, scope, _y, global );
}
}
else if( type === 'O' ) 
{
var i = 0;
var r_iter_item;
for( var k in to_iter )
{
scope[itemname] = to_iter[k];
scope[indexname] = _n ? k : wh.nh(k, 'h');
r_iter_item = wh.rv(to_iter[k]);
var key = keyname && r_iter_item ? (keyname==="*this" ? r_iter_item : wh.rv(r_iter_item[keyname])) : undefined;
_y = _v(key);
_(father,_y);
func( env,scope,_y,global );
i++;
}
}
else if( type === 'S' ) 
{
for( var i = 0 ; i < to_iter.length ; i++ )
{
scope[itemname] = to_iter[i];
scope[indexname] = _n ? i : wh.nh(i, 'h');
_y = _v( to_iter[i] + i );
_(father,_y);
func( env,scope,_y,global );
}
}
else if( type === 'N' ) 
{
for( var i = 0 ; i < to_iter ; i++ )
{
scope[itemname] = i;
scope[indexname] = _n ? i : wh.nh(i, 'h');
_y = _v( i );
_(father,_y);
func(env,scope,_y,global);
}
}
else
{
}
}
else
{
var r_to_iter = wh.rv(to_iter);
var r_iter_item, iter_item;
if( type === 'A' ) 
{
for( var i = 0 ; i < r_to_iter.length ; i++ )
{
iter_item = r_to_iter[i];
iter_item = wh.hn(iter_item)==='n' ? wh.nh(iter_item,'h') : iter_item;
r_iter_item = wh.rv( iter_item );
scope[itemname] = iter_item
scope[indexname] = _n ? i : wh.nh(i, 'h');
var key = keyname && r_iter_item ? (keyname==="*this" ? r_iter_item : wh.rv(r_iter_item[keyname])) : undefined;
_y = _v(key);
_(father,_y);
func( env, scope, _y, global );
}
}
else if( type === 'O' ) 
{
var i=0;
for( var k in r_to_iter )
{
iter_item = r_to_iter[k];
iter_item = wh.hn(iter_item)==='n'? wh.nh(iter_item,'h') : iter_item;
r_iter_item = wh.rv( iter_item );
scope[itemname] = iter_item;
scope[indexname] = _n ? k : wh.nh(k, 'h');
var key = keyname && r_iter_item ? (keyname==="*this" ? r_iter_item : wh.rv(r_iter_item[keyname])) : undefined;
_y=_v(key);
_(father,_y);
func( env, scope, _y, global );
i++
}
}
else if( type === 'S' ) 
{
for( var i = 0 ; i < r_to_iter.length ; i++ )
{
iter_item = wh.nh(r_to_iter[i],'h');
scope[itemname] = iter_item;
scope[indexname] = _n ? i : wh.nh(i, 'h');
_y = _v( to_iter[i] + i );
_(father,_y);
func( env, scope, _y, global );
}
}
else if( type === 'N' ) 
{
for( var i = 0 ; i < r_to_iter ; i++ )
{
iter_item = wh.nh(i,'h');
scope[itemname] = iter_item;
scope[indexname]= _n ? i : wh.nh(i,'h');
_y = _v( i );
_(father,_y);
func(env,scope,_y,global);
}
}
else
{
}
}
if(has_old_item)
{
scope[itemname]=old_item;
}
else
{
delete scope[itemname];
}
if(has_old_index)
{
scope[indexname]=old_index;
}
else
{
delete scope[indexname];
}
}

function _ca(o)
{ 
if ( wh.hn(o) == 'h' ) return true;
if ( typeof o !== "object" ) return false;
for(var i in o){ 
if ( o.hasOwnProperty(i) ){
if (_ca(o[i])) return true;
}
}
return false;
}
function _da( node, attrname, opindex, raw, o )
{
var isaffected = false;
var value = $gdc( raw, "", 2 );
if ( o.ap && value && value.constructor===Function ) 
{
attrname = "$wxs:" + attrname; 
node.attr["$gdc"] = $gdc;
}
if ( o.is_affected || _ca(raw) ) 
{
node.n.push( attrname );
node.raw[attrname] = raw;
}
node.attr[attrname] = value;
}
function _r( node, attrname, opindex, env, scope, global ) 
{
global.opindex=opindex;
var o = {}, _env;
var a = grb( z[opindex], env, scope, global, o );
_da( node, attrname, opindex, a, o );
}
function _rz( z, node, attrname, opindex, env, scope, global ) 
{
global.opindex=opindex;
var o = {}, _env;
var a = grb( z[opindex], env, scope, global, o );
_da( node, attrname, opindex, a, o );
}
function _o( opindex, env, scope, global )
{
global.opindex=opindex;
var nothing = {};
var r = grb( z[opindex], env, scope, global, nothing );
return (r&&r.constructor===Function) ? undefined : r;
}
function _oz( z, opindex, env, scope, global )
{
global.opindex=opindex;
var nothing = {};
var r = grb( z[opindex], env, scope, global, nothing );
return (r&&r.constructor===Function) ? undefined : r;
}
function _1( opindex, env, scope, global, o )
{
var o = o || {};
global.opindex=opindex;
return gra( z[opindex], env, scope, global, o );
}
function _1z( z, opindex, env, scope, global, o )
{
var o = o || {};
global.opindex=opindex;
return gra( z[opindex], env, scope, global, o );
}
function _2( opindex, func, env, scope, global, father, itemname, indexname, keyname )
{
var o = {};
var to_iter = _1( opindex, env, scope, global );
wfor( to_iter, func, env, scope, global, father, itemname, indexname, keyname );
}
function _2z( z, opindex, func, env, scope, global, father, itemname, indexname, keyname )
{
var o = {};
var to_iter = _1z( z, opindex, env, scope, global );
wfor( to_iter, func, env, scope, global, father, itemname, indexname, keyname );
}


function _m(tag,attrs,generics,env,scope,global)
{
var tmp=_n(tag);
var base=0;
for(var i = 0 ; i < attrs.length ; i+=2 )
{
if(base+attrs[i+1]<0)
{
tmp.attr[attrs[i]]=true;
}
else
{
_r(tmp,attrs[i],base+attrs[i+1],env,scope,global);
if(base===0)base=attrs[i+1];
}
}
for(var i=0;i<generics.length;i+=2)
{
if(base+generics[i+1]<0)
{
tmp.generics[generics[i]]="";
}
else
{
var $t=grb(z[base+generics[i+1]],env,scope,global);
if ($t!="") $t="wx-"+$t;
tmp.generics[generics[i]]=$t;
if(base===0)base=generics[i+1];
}
}
return tmp;
}
function _mz(z,tag,attrs,generics,env,scope,global)
{
var tmp=_n(tag);
var base=0;
for(var i = 0 ; i < attrs.length ; i+=2 )
{
if(base+attrs[i+1]<0)
{
tmp.attr[attrs[i]]=true;
}
else
{
_rz(z, tmp,attrs[i],base+attrs[i+1],env,scope,global);
if(base===0)base=attrs[i+1];
}
}
for(var i=0;i<generics.length;i+=2)
{
if(base+generics[i+1]<0)
{
tmp.generics[generics[i]]="";
}
else
{
var $t=grb(z[base+generics[i+1]],env,scope,global);
if ($t!="") $t="wx-"+$t;
tmp.generics[generics[i]]=$t;
if(base===0)base=generics[i+1];
}
}
return tmp;
}

var nf_init=function(){
if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){
nf_init_Object();nf_init_Function();nf_init_Array();nf_init_String();nf_init_Boolean();nf_init_Number();nf_init_Math();nf_init_Date();nf_init_RegExp();
}
if(typeof __WXML_GLOBAL__!=="undefined") __WXML_GLOBAL__.wxs_nf_init=true;
};
var nf_init_Object=function(){
Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"})
Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return "[object Object]"}})
}
var nf_init_Function=function(){
Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"})
Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length;},set:function(){}});
Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return "[function Function]"}})
}
var nf_init_Array=function(){
Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join();}})
Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(s){
s=undefined==s?',':s;
var r="";
for(var i=0;i<this.length;++i){
if(0!=i) r+=s;
if(null==this[i]||undefined==this[i]) r+='';	
else if(typeof this[i]=='function') r+=this[i].nv_toString();
else if(typeof this[i]=='object'&&this[i].nv_constructor==="Array") r+=this[i].nv_join();
else r+=this[i].toString();
}
return r;
}})
Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"})
Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat})
Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop})
Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push})
Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse})
Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift})
Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice})
Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort})
Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice})
Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift})
Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf})
Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf})
Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every})
Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some})
Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach})
Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map})
Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter})
Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce})
Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight})
Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length;},set:function(value){this.length=value;}});
}
var nf_init_String=function(){
Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"})
Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString})
Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf})
Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt})
Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt})
Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat})
Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf})
Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf})
Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare})
Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match})
Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace})
Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search})
Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice})
Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split})
Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring})
Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase})
Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase})
Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase})
Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase})
Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim})
Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length;},set:function(value){this.length=value;}});
}
var nf_init_Boolean=function(){
Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"})
Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString})
Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})
}
var nf_init_Number=function(){
Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE})
Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE})
Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY})
Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY})
Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"})
Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString})
Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString})
Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf})
Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed})
Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential})
Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})
}
var nf_init_Math=function(){
Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E})
Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10})
Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2})
Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E})
Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E})
Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI})
Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2})
Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2})
Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs})
Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos})
Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin})
Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan})
Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2})
Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil})
Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos})
Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp})
Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor})
Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log})
Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max})
Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min})
Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow})
Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random})
Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round})
Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin})
Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt})
Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})
}
var nf_init_Date=function(){
Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"})
Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse})
Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC})
Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now})
Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString})
Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString})
Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString})
Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString})
Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString})
Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString})
Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf})
Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime})
Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear})
Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear})
Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth})
Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth})
Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate})
Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate})
Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay})
Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay})
Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours})
Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours})
Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes})
Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes})
Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds})
Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds})
Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds})
Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds})
Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset})
Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime})
Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds})
Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds})
Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds})
Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds})
Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes})
Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes})
Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours})
Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours})
Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate})
Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate})
Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth})
Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth})
Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear})
Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear})
Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString})
Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString})
Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})
}
var nf_init_RegExp=function(){
Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"})
Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec})
Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test})
Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString})
Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source;},set:function(){}});
Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global;},set:function(){}});
Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase;},set:function(){}});
Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline;},set:function(){}});
Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex;},set:function(v){this.lastIndex=v;}});
}
nf_init();
var nv_getDate=function(){var args=Array.prototype.slice.call(arguments);args.unshift(Date);return new(Function.prototype.bind.apply(Date, args));}
var nv_getRegExp=function(){var args=Array.prototype.slice.call(arguments);args.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp, args));}
var nv_console={}
nv_console.nv_log=function(){var res="WXSRT:";for(var i=0;i<arguments.length;++i)res+=arguments[i]+" ";console.log(res);}
var nv_parseInt = parseInt, nv_parseFloat = parseFloat, nv_isNaN = isNaN, nv_isFinite = isFinite, nv_decodeURI = decodeURI, nv_decodeURIComponent = decodeURIComponent, nv_encodeURI = encodeURI, nv_encodeURIComponent = encodeURIComponent;
function $gdc(o,p,r) {
o=wh.rv(o);
if(o===null||o===undefined) return o;
if(typeof o==="string"||typeof o==="boolean"||typeof o==="number") return o;
if(o.constructor===Object){
var copy={};
for(var k in o)
if(Object.prototype.hasOwnProperty.call(o,k))
if(undefined===p) copy[k.substring(3)]=$gdc(o[k],p,r);
else copy[p+k]=$gdc(o[k],p,r);
return copy;
}
if(o.constructor===Array){
var copy=[];
for(var i=0;i<o.length;i++) copy.push($gdc(o[i],p,r));
return copy;
}
if(o.constructor===Date){
var copy=new Date();
copy.setTime(o.getTime());
return copy;
}
if(o.constructor===RegExp){
var f="";
if(o.global) f+="g";
if(o.ignoreCase) f+="i";
if(o.multiline) f+="m";
return (new RegExp(o.source,f));
}
if(r&&typeof o==="function"){
if ( r == 1 ) return $gdc(o(),undefined, 2);
if ( r == 2 ) return o;
}
return null;
}
var nv_JSON={}
nv_JSON.nv_stringify=function(o){
JSON.stringify(o);
return JSON.stringify($gdc(o));
}
nv_JSON.nv_parse=function(o){
if(o===undefined) return undefined;
var t=JSON.parse(o);
return $gdc(t,'nv_');
}

function _af(p, a, r, c){
p.extraAttr = {"t_action": a, "t_rawid": r };
if ( typeof(c) != 'undefined' ) p.extraAttr.t_cid = c;
}

function _ai(i,p,e,me,r,c){var x=_grp(p,e,me);if(x)i.push(x);else{i.push('');_wp(me+':import:'+r+':'+c+': Path `'+p+'` not found from `'+me+'`.')}}
function _grp(p,e,me){if(p[0]!='/'){var mepart=me.split('/');mepart.pop();var ppart=p.split('/');for(var i=0;i<ppart.length;i++){if( ppart[i]=='..')mepart.pop();else if(!ppart[i]||ppart[i]=='.')continue;else mepart.push(ppart[i]);}p=mepart.join('/');}if(me[0]=='.'&&p[0]=='/')p='.'+p;if(e[p])return p;if(e[p+'.wxml'])return p+'.wxml';}
function _gd(p,c,e,d){if(!c)return;if(d[p][c])return d[p][c];for(var x=e[p].i.length-1;x>=0;x--){if(e[p].i[x]&&d[e[p].i[x]][c])return d[e[p].i[x]][c]};for(var x=e[p].ti.length-1;x>=0;x--){var q=_grp(e[p].ti[x],e,p);if(q&&d[q][c])return d[q][c]}var ii=_gapi(e,p);for(var x=0;x<ii.length;x++){if(ii[x]&&d[ii[x]][c])return d[ii[x]][c]}for(var k=e[p].j.length-1;k>=0;k--)if(e[p].j[k]){for(var q=e[e[p].j[k]].ti.length-1;q>=0;q--){var pp=_grp(e[e[p].j[k]].ti[q],e,p);if(pp&&d[pp][c]){return d[pp][c]}}}}
function _gapi(e,p){if(!p)return [];if($gaic[p]){return $gaic[p]};var ret=[],q=[],h=0,t=0,put={},visited={};q.push(p);visited[p]=true;t++;while(h<t){var a=q[h++];for(var i=0;i<e[a].ic.length;i++){var nd=e[a].ic[i];var np=_grp(nd,e,a);if(np&&!visited[np]){visited[np]=true;q.push(np);t++;}}for(var i=0;a!=p&&i<e[a].ti.length;i++){var ni=e[a].ti[i];var nm=_grp(ni,e,a);if(nm&&!put[nm]){put[nm]=true;ret.push(nm);}}}$gaic[p]=ret;return ret;}
var $ixc={};function _ic(p,ent,me,e,s,r,gg){var x=_grp(p,ent,me);ent[me].j.push(x);if(x){if($ixc[x]){_wp('-1:include:-1:-1: `'+p+'` is being included in a loop, will be stop.');return;}$ixc[x]=true;try{ent[x].f(e,s,r,gg)}catch(e){}$ixc[x]=false;}else{_wp(me+':include:-1:-1: Included path `'+p+'` not found from `'+me+'`.')}}
function _w(tn,f,line,c){_wp(f+':template:'+line+':'+c+': Template `'+tn+'` not found.');}function _ev(dom){var changed=false;delete dom.properities;delete dom.n;if(dom.children){do{changed=false;var newch = [];for(var i=0;i<dom.children.length;i++){var ch=dom.children[i];if( ch.tag=='virtual'){changed=true;for(var j=0;ch.children&&j<ch.children.length;j++){newch.push(ch.children[j]);}}else { newch.push(ch); } } dom.children = newch; }while(changed);for(var i=0;i<dom.children.length;i++){_ev(dom.children[i]);}} return dom; }
function _tsd( root )
{
if( root.tag == "wx-wx-scope" ) 
{
root.tag = "virtual";
root.wxCkey = "11";
root['wxScopeData'] = root.attr['wx:scope-data'];
delete root.n;
delete root.raw;
delete root.generics;
delete root.attr;
}
for( var i = 0 ; root.children && i < root.children.length ; i++ )
{
_tsd( root.children[i] );
}
return root;
}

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
var z=__WXML_GLOBAL__.ops_set.$gwx_wx8568bdcce6406770 || [];
function gz$gwx_wx8568bdcce6406770_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx8568bdcce6406770_1)return __WXML_GLOBAL__.ops_cached.$gwx_wx8568bdcce6406770_1
__WXML_GLOBAL__.ops_cached.$gwx_wx8568bdcce6406770_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_wx8568bdcce6406770_1);return __WXML_GLOBAL__.ops_cached.$gwx_wx8568bdcce6406770_1
}
function gz$gwx_wx8568bdcce6406770_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx8568bdcce6406770_2)return __WXML_GLOBAL__.ops_cached.$gwx_wx8568bdcce6406770_2
__WXML_GLOBAL__.ops_cached.$gwx_wx8568bdcce6406770_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'display']])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx8568bdcce6406770_2);return __WXML_GLOBAL__.ops_cached.$gwx_wx8568bdcce6406770_2
}
function gz$gwx_wx8568bdcce6406770_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx8568bdcce6406770_3)return __WXML_GLOBAL__.ops_cached.$gwx_wx8568bdcce6406770_3
__WXML_GLOBAL__.ops_cached.$gwx_wx8568bdcce6406770_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'display']])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx8568bdcce6406770_3);return __WXML_GLOBAL__.ops_cached.$gwx_wx8568bdcce6406770_3
}
function gz$gwx_wx8568bdcce6406770_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx8568bdcce6406770_4)return __WXML_GLOBAL__.ops_cached.$gwx_wx8568bdcce6406770_4
__WXML_GLOBAL__.ops_cached.$gwx_wx8568bdcce6406770_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'pop-click-pic'])
Z([3,'refreshTap'])
Z([3,'body'])
Z([[7],[3,'signDisplay']])
Z([[7],[3,'showMsg']])
Z([[7],[3,'msg_msg']])
Z([[7],[3,'msg_type']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'showMsg']]],[[7],[3,'isReloading']]])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx8568bdcce6406770_4);return __WXML_GLOBAL__.ops_cached.$gwx_wx8568bdcce6406770_4
}
function gz$gwx_wx8568bdcce6406770_5(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx8568bdcce6406770_5)return __WXML_GLOBAL__.ops_cached.$gwx_wx8568bdcce6406770_5
__WXML_GLOBAL__.ops_cached.$gwx_wx8568bdcce6406770_5=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'pop-click-pic'])
Z([3,'refreshTap'])
Z([3,'body'])
Z([[7],[3,'showMsg']])
Z([[7],[3,'msg_msg']])
Z([[7],[3,'msg_type']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'showMsg']]],[[7],[3,'isReloading']]])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx8568bdcce6406770_5);return __WXML_GLOBAL__.ops_cached.$gwx_wx8568bdcce6406770_5
}
function gz$gwx_wx8568bdcce6406770_6(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx8568bdcce6406770_6)return __WXML_GLOBAL__.ops_cached.$gwx_wx8568bdcce6406770_6
__WXML_GLOBAL__.ops_cached.$gwx_wx8568bdcce6406770_6=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'pop-jigsaw'])
Z([3,'refreshTap'])
Z([3,'body'])
Z([[7],[3,'showMsg']])
Z([[7],[3,'msg_msg']])
Z([[7],[3,'msg_type']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'showMsg']]],[[7],[3,'isReloading']]])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx8568bdcce6406770_6);return __WXML_GLOBAL__.ops_cached.$gwx_wx8568bdcce6406770_6
}
function gz$gwx_wx8568bdcce6406770_7(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx8568bdcce6406770_7)return __WXML_GLOBAL__.ops_cached.$gwx_wx8568bdcce6406770_7
__WXML_GLOBAL__.ops_cached.$gwx_wx8568bdcce6406770_7=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'pop-click-pic'])
Z([3,'refreshTap'])
Z([3,'body'])
Z([[7],[3,'showMsg']])
Z([[7],[3,'msg_msg']])
Z([[7],[3,'msg_type']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'showMsg']]],[[7],[3,'isReloading']]])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx8568bdcce6406770_7);return __WXML_GLOBAL__.ops_cached.$gwx_wx8568bdcce6406770_7
}
function gz$gwx_wx8568bdcce6406770_8(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx8568bdcce6406770_8)return __WXML_GLOBAL__.ops_cached.$gwx_wx8568bdcce6406770_8
__WXML_GLOBAL__.ops_cached.$gwx_wx8568bdcce6406770_8=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'rotate-img'])
Z([3,'refreshTap'])
Z([3,'body'])
Z([[7],[3,'showMsg']])
Z([[7],[3,'msg_msg']])
Z([[7],[3,'msg_type']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'showMsg']]],[[7],[3,'isReloading']]])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx8568bdcce6406770_8);return __WXML_GLOBAL__.ops_cached.$gwx_wx8568bdcce6406770_8
}
function gz$gwx_wx8568bdcce6406770_9(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx8568bdcce6406770_9)return __WXML_GLOBAL__.ops_cached.$gwx_wx8568bdcce6406770_9
__WXML_GLOBAL__.ops_cached.$gwx_wx8568bdcce6406770_9=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'rotate-img-back'])
Z([3,'refreshTap'])
Z([3,'body'])
Z([3,'info-mask'])
Z([[7],[3,'showMsg']])
Z([[7],[3,'msg_msg']])
Z([[7],[3,'msg_type']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'showMsg']]],[[7],[3,'isReloading']]])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx8568bdcce6406770_9);return __WXML_GLOBAL__.ops_cached.$gwx_wx8568bdcce6406770_9
}
function gz$gwx_wx8568bdcce6406770_10(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx8568bdcce6406770_10)return __WXML_GLOBAL__.ops_cached.$gwx_wx8568bdcce6406770_10
__WXML_GLOBAL__.ops_cached.$gwx_wx8568bdcce6406770_10=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_wx8568bdcce6406770_10);return __WXML_GLOBAL__.ops_cached.$gwx_wx8568bdcce6406770_10
}
function gz$gwx_wx8568bdcce6406770_11(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx8568bdcce6406770_11)return __WXML_GLOBAL__.ops_cached.$gwx_wx8568bdcce6406770_11
__WXML_GLOBAL__.ops_cached.$gwx_wx8568bdcce6406770_11=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'sliding-track'])
Z([3,'refreshTap'])
Z([3,'body'])
Z([3,'info-mask'])
Z([[7],[3,'showMsg']])
Z([[7],[3,'msg_msg']])
Z([[7],[3,'msg_type']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'showMsg']]],[[7],[3,'isReloading']]])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx8568bdcce6406770_11);return __WXML_GLOBAL__.ops_cached.$gwx_wx8568bdcce6406770_11
}
function gz$gwx_wx8568bdcce6406770_12(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx8568bdcce6406770_12)return __WXML_GLOBAL__.ops_cached.$gwx_wx8568bdcce6406770_12
__WXML_GLOBAL__.ops_cached.$gwx_wx8568bdcce6406770_12=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'need_jd_captcha']])
Z([[2,'==='],[[7],[3,'firstTP']],[1,5]])
Z([[2,'==='],[[7],[3,'cur_tp']],[1,9]])
Z([3,'_doCheck'])
Z([3,'_getRefresh'])
Z([3,'simpleDefault'])
Z([[7],[3,'fp_data']])
Z([[2,'&&'],[[7],[3,'popDisplay']],[[2,'||'],[[2,'||'],[[2,'||'],[[2,'||'],[[2,'||'],[[2,'||'],[[2,'==='],[[7],[3,'cur_tp']],[1,2]],[[2,'==='],[[7],[3,'cur_tp']],[1,22]]],[[2,'==='],[[7],[3,'cur_tp']],[1,3]]],[[2,'==='],[[7],[3,'cur_tp']],[1,25]]],[[2,'==='],[[7],[3,'cur_tp']],[1,26]]],[[2,'==='],[[7],[3,'cur_tp']],[1,27]]],[[2,'==='],[[7],[3,'cur_tp']],[1,4]]]])
Z([3,'captcha'])
Z([[2,'==='],[[7],[3,'cur_tp']],[1,2]])
Z(z[3])
Z(z[4])
Z([3,'popClickPic'])
Z(z[6])
Z([[2,'==='],[[7],[3,'cur_tp']],[1,3]])
Z(z[3])
Z(z[4])
Z([3,'slidingTrack'])
Z(z[6])
Z([[2,'==='],[[7],[3,'cur_tp']],[1,22]])
Z(z[3])
Z(z[4])
Z([3,'popClickSmart'])
Z(z[6])
Z([[2,'==='],[[7],[3,'cur_tp']],[1,25]])
Z(z[3])
Z(z[4])
Z([3,'popPuzzle'])
Z(z[6])
Z([[2,'==='],[[7],[3,'cur_tp']],[1,26]])
Z(z[3])
Z(z[4])
Z([3,'rotateImg'])
Z(z[6])
Z([[2,'==='],[[7],[3,'cur_tp']],[1,27]])
Z(z[3])
Z(z[4])
Z([3,'rotateImgBack'])
Z(z[6])
Z([[2,'==='],[[7],[3,'cur_tp']],[1,4]])
Z(z[3])
Z(z[4])
Z([3,'popJigsaw'])
Z(z[6])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx8568bdcce6406770_12);return __WXML_GLOBAL__.ops_cached.$gwx_wx8568bdcce6406770_12
}
__WXML_GLOBAL__.ops_set.$gwx_wx8568bdcce6406770=z;
__WXML_GLOBAL__.ops_init.$gwx_wx8568bdcce6406770=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=['./components/_base/capHeader/capHeader.wxml','./components/_base/infoMask/infoMask.wxml','./components/_base/loadingLayer/loadingLayer.wxml','./components/popClickPic/popClickPic.wxml','./components/popClickSmart/popClickSmart.wxml','./components/popJigsaw/popJigsaw.wxml','./components/popPuzzle/popPuzzle.wxml','./components/rotateImg/rotateImg.wxml','./components/rotateImgBack/rotateImgBack.wxml','./components/simpleDefault/simpleDefault.wxml','./components/slidingTrack/slidingTrack.wxml','./page/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_wx8568bdcce6406770_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
var m1=function(e,s,r,gg){
var z=gz$gwx_wx8568bdcce6406770_2()
var xC=_v()
_(r,xC)
if(_oz(z,0,e,s,gg)){xC.wxVkey=1
}
xC.wxXCkey=1
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
var m2=function(e,s,r,gg){
var z=gz$gwx_wx8568bdcce6406770_3()
var fE=_v()
_(r,fE)
if(_oz(z,0,e,s,gg)){fE.wxVkey=1
}
fE.wxXCkey=1
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[3]]={}
var m3=function(e,s,r,gg){
var z=gz$gwx_wx8568bdcce6406770_4()
var hG=_n('view')
_rz(z,hG,'class',0,e,s,gg)
var oH=_n('cap-header')
_rz(z,oH,'bind:refreshTap',1,e,s,gg)
_(hG,oH)
var cI=_n('view')
_rz(z,cI,'class',2,e,s,gg)
var oJ=_v()
_(cI,oJ)
if(_oz(z,3,e,s,gg)){oJ.wxVkey=1
}
var lK=_mz(z,'info-mask',['display',4,'msg',1,'type',2],[],e,s,gg)
_(cI,lK)
var aL=_n('loading-layer')
_rz(z,aL,'display',7,e,s,gg)
_(cI,aL)
oJ.wxXCkey=1
_(hG,cI)
_(r,hG)
return r
}
e_[x[3]]={f:m3,j:[],i:[],ti:[],ic:[]}
d_[x[4]]={}
var m4=function(e,s,r,gg){
var z=gz$gwx_wx8568bdcce6406770_5()
var eN=_n('view')
_rz(z,eN,'class',0,e,s,gg)
var bO=_n('cap-header')
_rz(z,bO,'bind:refreshTap',1,e,s,gg)
_(eN,bO)
var oP=_n('view')
_rz(z,oP,'class',2,e,s,gg)
var xQ=_mz(z,'info-mask',['display',3,'msg',1,'type',2],[],e,s,gg)
_(oP,xQ)
var oR=_n('loading-layer')
_rz(z,oR,'display',6,e,s,gg)
_(oP,oR)
_(eN,oP)
_(r,eN)
return r
}
e_[x[4]]={f:m4,j:[],i:[],ti:[],ic:[]}
d_[x[5]]={}
var m5=function(e,s,r,gg){
var z=gz$gwx_wx8568bdcce6406770_6()
var cT=_n('view')
_rz(z,cT,'class',0,e,s,gg)
var hU=_n('cap-header')
_rz(z,hU,'bind:refreshTap',1,e,s,gg)
_(cT,hU)
var oV=_n('view')
_rz(z,oV,'class',2,e,s,gg)
var cW=_mz(z,'info-mask',['display',3,'msg',1,'type',2],[],e,s,gg)
_(oV,cW)
var oX=_n('loading-layer')
_rz(z,oX,'display',6,e,s,gg)
_(oV,oX)
_(cT,oV)
_(r,cT)
return r
}
e_[x[5]]={f:m5,j:[],i:[],ti:[],ic:[]}
d_[x[6]]={}
var m6=function(e,s,r,gg){
var z=gz$gwx_wx8568bdcce6406770_7()
var aZ=_n('view')
_rz(z,aZ,'class',0,e,s,gg)
var t1=_n('cap-header')
_rz(z,t1,'bind:refreshTap',1,e,s,gg)
_(aZ,t1)
var e2=_n('view')
_rz(z,e2,'class',2,e,s,gg)
var b3=_mz(z,'info-mask',['display',3,'msg',1,'type',2],[],e,s,gg)
_(e2,b3)
var o4=_n('loading-layer')
_rz(z,o4,'display',6,e,s,gg)
_(e2,o4)
_(aZ,e2)
_(r,aZ)
return r
}
e_[x[6]]={f:m6,j:[],i:[],ti:[],ic:[]}
d_[x[7]]={}
var m7=function(e,s,r,gg){
var z=gz$gwx_wx8568bdcce6406770_8()
var o6=_n('view')
_rz(z,o6,'class',0,e,s,gg)
var f7=_n('cap-header')
_rz(z,f7,'bind:refreshTap',1,e,s,gg)
_(o6,f7)
var c8=_n('view')
_rz(z,c8,'class',2,e,s,gg)
var h9=_mz(z,'info-mask',['display',3,'msg',1,'type',2],[],e,s,gg)
_(c8,h9)
var o0=_n('loading-layer')
_rz(z,o0,'display',6,e,s,gg)
_(c8,o0)
_(o6,c8)
_(r,o6)
return r
}
e_[x[7]]={f:m7,j:[],i:[],ti:[],ic:[]}
d_[x[8]]={}
var m8=function(e,s,r,gg){
var z=gz$gwx_wx8568bdcce6406770_9()
var oBB=_n('view')
_rz(z,oBB,'class',0,e,s,gg)
var lCB=_n('cap-header')
_rz(z,lCB,'bind:refreshTap',1,e,s,gg)
_(oBB,lCB)
var aDB=_n('view')
_rz(z,aDB,'class',2,e,s,gg)
var tEB=_mz(z,'info-mask',['class',3,'display',1,'msg',2,'type',3],[],e,s,gg)
_(aDB,tEB)
var eFB=_n('loading-layer')
_rz(z,eFB,'display',7,e,s,gg)
_(aDB,eFB)
_(oBB,aDB)
_(r,oBB)
return r
}
e_[x[8]]={f:m8,j:[],i:[],ti:[],ic:[]}
d_[x[9]]={}
var m9=function(e,s,r,gg){
var z=gz$gwx_wx8568bdcce6406770_10()
return r
}
e_[x[9]]={f:m9,j:[],i:[],ti:[],ic:[]}
d_[x[10]]={}
var m10=function(e,s,r,gg){
var z=gz$gwx_wx8568bdcce6406770_11()
var xIB=_n('view')
_rz(z,xIB,'class',0,e,s,gg)
var oJB=_n('cap-header')
_rz(z,oJB,'bind:refreshTap',1,e,s,gg)
_(xIB,oJB)
var fKB=_n('view')
_rz(z,fKB,'class',2,e,s,gg)
var cLB=_mz(z,'info-mask',['class',3,'display',1,'msg',2,'type',3],[],e,s,gg)
_(fKB,cLB)
var hMB=_n('loading-layer')
_rz(z,hMB,'display',7,e,s,gg)
_(fKB,hMB)
_(xIB,fKB)
_(r,xIB)
return r
}
e_[x[10]]={f:m10,j:[],i:[],ti:[],ic:[]}
d_[x[11]]={}
var m11=function(e,s,r,gg){
var z=gz$gwx_wx8568bdcce6406770_12()
var cOB=_v()
_(r,cOB)
if(_oz(z,0,e,s,gg)){cOB.wxVkey=1
var oPB=_n('view')
var lQB=_v()
_(oPB,lQB)
if(_oz(z,1,e,s,gg)){lQB.wxVkey=1
}
var aRB=_v()
_(oPB,aRB)
if(_oz(z,2,e,s,gg)){aRB.wxVkey=1
var eTB=_mz(z,'simple-default',['bind:_doCheck',3,'bind:_getRefresh',1,'id',2,'option',3],[],e,s,gg)
_(aRB,eTB)
}
var tSB=_v()
_(oPB,tSB)
if(_oz(z,7,e,s,gg)){tSB.wxVkey=1
var bUB=_n('view')
_rz(z,bUB,'class',8,e,s,gg)
var oVB=_v()
_(bUB,oVB)
if(_oz(z,9,e,s,gg)){oVB.wxVkey=1
var xWB=_mz(z,'pop-click-pic',['bind:_doCheck',10,'bind:_getRefresh',1,'id',2,'option',3],[],e,s,gg)
_(oVB,xWB)
}
else if(_oz(z,14,e,s,gg)){oVB.wxVkey=2
var oXB=_mz(z,'sliding-track',['bind:_doCheck',15,'bind:_getRefresh',1,'id',2,'option',3],[],e,s,gg)
_(oVB,oXB)
}
else if(_oz(z,19,e,s,gg)){oVB.wxVkey=3
var fYB=_mz(z,'pop-click-smart',['bind:_doCheck',20,'bind:_getRefresh',1,'id',2,'option',3],[],e,s,gg)
_(oVB,fYB)
}
else if(_oz(z,24,e,s,gg)){oVB.wxVkey=4
var cZB=_mz(z,'pop-puzzle',['bind:_doCheck',25,'bind:_getRefresh',1,'id',2,'option',3],[],e,s,gg)
_(oVB,cZB)
}
else if(_oz(z,29,e,s,gg)){oVB.wxVkey=5
var h1B=_mz(z,'rotate-img',['bind:_doCheck',30,'bind:_getRefresh',1,'id',2,'option',3],[],e,s,gg)
_(oVB,h1B)
}
else if(_oz(z,34,e,s,gg)){oVB.wxVkey=6
var o2B=_mz(z,'rotate-img-back',['bind:_doCheck',35,'bind:_getRefresh',1,'id',2,'option',3],[],e,s,gg)
_(oVB,o2B)
}
else if(_oz(z,39,e,s,gg)){oVB.wxVkey=7
var c3B=_mz(z,'pop-jigsaw',['bind:_doCheck',40,'bind:_getRefresh',1,'id',2,'option',3],[],e,s,gg)
_(oVB,c3B)
}
oVB.wxXCkey=1
oVB.wxXCkey=3
oVB.wxXCkey=3
oVB.wxXCkey=3
oVB.wxXCkey=3
oVB.wxXCkey=3
oVB.wxXCkey=3
oVB.wxXCkey=3
_(tSB,bUB)
}
lQB.wxXCkey=1
aRB.wxXCkey=1
aRB.wxXCkey=3
tSB.wxXCkey=1
tSB.wxXCkey=3
_(cOB,oPB)
}
cOB.wxXCkey=1
cOB.wxXCkey=3
return r
}
e_[x[11]]={f:m11,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
return root;
}
}
}

				global.__wxAppCode__['plugin-private://wx8568bdcce6406770/components/_base/capHeader/capHeader.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx8568bdcce6406770/components/_base/capHeader/capHeader.wxml'] = [$gwx_wx8568bdcce6406770, './components/_base/capHeader/capHeader.wxml' ];else global.__wxAppCode__['plugin-private://wx8568bdcce6406770/components/_base/capHeader/capHeader.wxml'] = $gwx_wx8568bdcce6406770( './components/_base/capHeader/capHeader.wxml' );
		global.__wxAppCode__['plugin-private://wx8568bdcce6406770/components/_base/infoMask/infoMask.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx8568bdcce6406770/components/_base/infoMask/infoMask.wxml'] = [$gwx_wx8568bdcce6406770, './components/_base/infoMask/infoMask.wxml' ];else global.__wxAppCode__['plugin-private://wx8568bdcce6406770/components/_base/infoMask/infoMask.wxml'] = $gwx_wx8568bdcce6406770( './components/_base/infoMask/infoMask.wxml' );
		global.__wxAppCode__['plugin-private://wx8568bdcce6406770/components/_base/loadingLayer/loadingLayer.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx8568bdcce6406770/components/_base/loadingLayer/loadingLayer.wxml'] = [$gwx_wx8568bdcce6406770, './components/_base/loadingLayer/loadingLayer.wxml' ];else global.__wxAppCode__['plugin-private://wx8568bdcce6406770/components/_base/loadingLayer/loadingLayer.wxml'] = $gwx_wx8568bdcce6406770( './components/_base/loadingLayer/loadingLayer.wxml' );
		global.__wxAppCode__['plugin-private://wx8568bdcce6406770/components/popClickPic/popClickPic.json'] = {"component":true,"usingComponents":{"cap-header":"../_base/capHeader/capHeader","info-mask":"../_base/infoMask/infoMask","loading-layer":"../_base/loadingLayer/loadingLayer"}};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx8568bdcce6406770/components/popClickPic/popClickPic.wxml'] = [$gwx_wx8568bdcce6406770, './components/popClickPic/popClickPic.wxml' ];else global.__wxAppCode__['plugin-private://wx8568bdcce6406770/components/popClickPic/popClickPic.wxml'] = $gwx_wx8568bdcce6406770( './components/popClickPic/popClickPic.wxml' );
		global.__wxAppCode__['plugin-private://wx8568bdcce6406770/components/popClickSmart/popClickSmart.json'] = {"component":true,"usingComponents":{"cap-header":"../_base/capHeader/capHeader","info-mask":"../_base/infoMask/infoMask","loading-layer":"../_base/loadingLayer/loadingLayer"}};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx8568bdcce6406770/components/popClickSmart/popClickSmart.wxml'] = [$gwx_wx8568bdcce6406770, './components/popClickSmart/popClickSmart.wxml' ];else global.__wxAppCode__['plugin-private://wx8568bdcce6406770/components/popClickSmart/popClickSmart.wxml'] = $gwx_wx8568bdcce6406770( './components/popClickSmart/popClickSmart.wxml' );
		global.__wxAppCode__['plugin-private://wx8568bdcce6406770/components/popJigsaw/popJigsaw.json'] = {"component":true,"usingComponents":{"cap-header":"../_base/capHeader/capHeader","info-mask":"../_base/infoMask/infoMask","loading-layer":"../_base/loadingLayer/loadingLayer"}};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx8568bdcce6406770/components/popJigsaw/popJigsaw.wxml'] = [$gwx_wx8568bdcce6406770, './components/popJigsaw/popJigsaw.wxml' ];else global.__wxAppCode__['plugin-private://wx8568bdcce6406770/components/popJigsaw/popJigsaw.wxml'] = $gwx_wx8568bdcce6406770( './components/popJigsaw/popJigsaw.wxml' );
		global.__wxAppCode__['plugin-private://wx8568bdcce6406770/components/popPuzzle/popPuzzle.json'] = {"component":true,"usingComponents":{"cap-header":"../_base/capHeader/capHeader","info-mask":"../_base/infoMask/infoMask","loading-layer":"../_base/loadingLayer/loadingLayer"}};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx8568bdcce6406770/components/popPuzzle/popPuzzle.wxml'] = [$gwx_wx8568bdcce6406770, './components/popPuzzle/popPuzzle.wxml' ];else global.__wxAppCode__['plugin-private://wx8568bdcce6406770/components/popPuzzle/popPuzzle.wxml'] = $gwx_wx8568bdcce6406770( './components/popPuzzle/popPuzzle.wxml' );
		global.__wxAppCode__['plugin-private://wx8568bdcce6406770/components/rotateImg/rotateImg.json'] = {"component":true,"usingComponents":{"cap-header":"../_base/capHeader/capHeader","info-mask":"../_base/infoMask/infoMask","loading-layer":"../_base/loadingLayer/loadingLayer"}};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx8568bdcce6406770/components/rotateImg/rotateImg.wxml'] = [$gwx_wx8568bdcce6406770, './components/rotateImg/rotateImg.wxml' ];else global.__wxAppCode__['plugin-private://wx8568bdcce6406770/components/rotateImg/rotateImg.wxml'] = $gwx_wx8568bdcce6406770( './components/rotateImg/rotateImg.wxml' );
		global.__wxAppCode__['plugin-private://wx8568bdcce6406770/components/rotateImgBack/rotateImgBack.json'] = {"component":true,"usingComponents":{"cap-header":"../_base/capHeader/capHeader","info-mask":"../_base/infoMask/infoMask","loading-layer":"../_base/loadingLayer/loadingLayer"}};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx8568bdcce6406770/components/rotateImgBack/rotateImgBack.wxml'] = [$gwx_wx8568bdcce6406770, './components/rotateImgBack/rotateImgBack.wxml' ];else global.__wxAppCode__['plugin-private://wx8568bdcce6406770/components/rotateImgBack/rotateImgBack.wxml'] = $gwx_wx8568bdcce6406770( './components/rotateImgBack/rotateImgBack.wxml' );
		global.__wxAppCode__['plugin-private://wx8568bdcce6406770/components/simpleDefault/simpleDefault.json'] = {"component":true,"usingComponents":{"info-mask":"../_base/infoMask/infoMask"}};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx8568bdcce6406770/components/simpleDefault/simpleDefault.wxml'] = [$gwx_wx8568bdcce6406770, './components/simpleDefault/simpleDefault.wxml' ];else global.__wxAppCode__['plugin-private://wx8568bdcce6406770/components/simpleDefault/simpleDefault.wxml'] = $gwx_wx8568bdcce6406770( './components/simpleDefault/simpleDefault.wxml' );
		global.__wxAppCode__['plugin-private://wx8568bdcce6406770/components/slidingTrack/slidingTrack.json'] = {"component":true,"usingComponents":{"cap-header":"../_base/capHeader/capHeader","info-mask":"../_base/infoMask/infoMask","loading-layer":"../_base/loadingLayer/loadingLayer"}};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx8568bdcce6406770/components/slidingTrack/slidingTrack.wxml'] = [$gwx_wx8568bdcce6406770, './components/slidingTrack/slidingTrack.wxml' ];else global.__wxAppCode__['plugin-private://wx8568bdcce6406770/components/slidingTrack/slidingTrack.wxml'] = $gwx_wx8568bdcce6406770( './components/slidingTrack/slidingTrack.wxml' );
		global.__wxAppCode__['plugin-private://wx8568bdcce6406770/page/index.json'] = {"component":true,"usingComponents":{"pop-click-pic":"../components/popClickPic/popClickPic","simple-default":"../components/simpleDefault/simpleDefault","pop-click-smart":"../components/popClickSmart/popClickSmart","sliding-track":"../components/slidingTrack/slidingTrack","pop-puzzle":"../components/popPuzzle/popPuzzle","rotate-img":"../components/rotateImg/rotateImg","rotate-img-back":"../components/rotateImgBack/rotateImgBack","pop-jigsaw":"../components/popJigsaw/popJigsaw"}};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx8568bdcce6406770/page/index.wxml'] = [$gwx_wx8568bdcce6406770, './page/index.wxml' ];else global.__wxAppCode__['plugin-private://wx8568bdcce6406770/page/index.wxml'] = $gwx_wx8568bdcce6406770( './page/index.wxml' );
		global.__wxAppCode__['plugin-private://wx8568bdcce6406770/plugin.json'] = {"publicComponents":{"jcap":"page/index"},"main":"index.js"};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx8568bdcce6406770/plugin.wxml'] = [$gwx_wx8568bdcce6406770, './plugin.wxml' ];else global.__wxAppCode__['plugin-private://wx8568bdcce6406770/plugin.wxml'] = $gwx_wx8568bdcce6406770( './plugin.wxml' );
	
				define("@babel/runtime/helpers/arrayLikeToArray.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
function _arrayLikeToArray(r,a){(null==a||a>r.length)&&(a=r.length);for(var e=0,n=new Array(a);e<a;e++)n[e]=r[e];return n}module.exports=_arrayLikeToArray; 
 			}); 
		define("@babel/runtime/helpers/arrayWithoutHoles.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
var arrayLikeToArray=require("./arrayLikeToArray");function _arrayWithoutHoles(r){if(Array.isArray(r))return arrayLikeToArray(r)}module.exports=_arrayWithoutHoles; 
 			}); 
		define("@babel/runtime/helpers/defineProperty.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
function _defineProperty(e,r,n){return r in e?Object.defineProperty(e,r,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[r]=n,e}module.exports=_defineProperty; 
 			}); 
		define("@babel/runtime/helpers/iterableToArray.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
function _iterableToArray(r){if("undefined"!=typeof Symbol&&Symbol.iterator in Object(r))return Array.from(r)}module.exports=_iterableToArray; 
 			}); 
		define("@babel/runtime/helpers/nonIterableSpread.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
function _nonIterableSpread(){throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}module.exports=_nonIterableSpread; 
 			}); 
		define("@babel/runtime/helpers/toConsumableArray.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
var arrayWithoutHoles=require("./arrayWithoutHoles"),iterableToArray=require("./iterableToArray"),unsupportedIterableToArray=require("./unsupportedIterableToArray"),nonIterableSpread=require("./nonIterableSpread");function _toConsumableArray(r){return arrayWithoutHoles(r)||iterableToArray(r)||unsupportedIterableToArray(r)||nonIterableSpread()}module.exports=_toConsumableArray; 
 			}); 
		define("@babel/runtime/helpers/typeof.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
function _typeof(o){return"function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?module.exports=_typeof=function(o){return typeof o}:module.exports=_typeof=function(o){return o&&"function"==typeof Symbol&&o.constructor===Symbol&&o!==Symbol.prototype?"symbol":typeof o},_typeof(o)}module.exports=_typeof; 
 			}); 
		define("@babel/runtime/helpers/unsupportedIterableToArray.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
var arrayLikeToArray=require("./arrayLikeToArray");function _unsupportedIterableToArray(r,e){if(r){if("string"==typeof r)return arrayLikeToArray(r,e);var t=Object.prototype.toString.call(r).slice(8,-1);return"Object"===t&&r.constructor&&(t=r.constructor.name),"Map"===t||"Set"===t?Array.from(r):"Arguments"===t||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t)?arrayLikeToArray(r,e):void 0}}module.exports=_unsupportedIterableToArray; 
 			}); 
		define("api/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict"; 
 			}); 
		define("index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";module.exports={}; 
 			}); 
		define("util/cipher_wx.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var e,r=require("../@babel/runtime/helpers/typeof");e||(e="undefined"!=typeof Module?Module:{});var n,t={};for(n in e)e.hasOwnProperty(n)&&(t[n]=e[n]);var a,i,f,o,c,u="object"===("undefined"==typeof window?"undefined":r(window)),s="function"==typeof importScripts,A="object"===("undefined"==typeof process?"undefined":r(process))&&"object"===r(process.versions)&&"string"==typeof process.versions.node,l="";A?(l=s?require("path").dirname(l)+"/":__dirname+"/",a=function(e,r){var n=V(e);return n?r?n:n.toString():(o||(o=require("fs")),c||(c=require("path")),e=c.normalize(e),o.readFileSync(e,r?null:"utf8"))},f=function(e){return(e=a(e,!0)).buffer||(e=new Uint8Array(e)),e.buffer||W("Assertion failed: undefined"),e},i=function(e,r,n){var t=V(e);t&&r(t),o||(o=require("fs")),c||(c=require("path")),e=c.normalize(e),o.readFile(e,(function(e,t){e?n(e):r(t.buffer)}))},1<process.argv.length&&process.argv[1].replace(/\\/g,"/"),process.argv.slice(2),"undefined"!=typeof module&&(module.exports=e),process.on("uncaughtException",(function(e){throw e})),process.on("unhandledRejection",W),e.inspect=function(){return"[Emscripten Module object]"}):(u||s)&&(s?l=self.location.href:"undefined"!=typeof document&&document.currentScript&&(l=document.currentScript.src),l=0!==l.indexOf("blob:")?l.substr(0,l.lastIndexOf("/")+1):"",a=function(e){try{var r=new XMLHttpRequest;return r.open("GET",e,!1),r.send(null),r.responseText}catch(a){if(e=V(e)){r=[];for(var n=0;n<e.length;n++){var t=e[n];255<t&&(N&&W("Assertion failed: Character code "+t+" ("+String.fromCharCode(t)+")  at offset "+n+" not in 0x00-0xFF."),t&=255),r.push(String.fromCharCode(t))}return r.join("")}throw a}},s&&(f=function(e){try{var r=new XMLHttpRequest;return r.open("GET",e,!1),r.responseType="arraybuffer",r.send(null),new Uint8Array(r.response)}catch(r){if(e=V(e))return e;throw r}}),i=function(e,r,n){var t=new XMLHttpRequest;t.open("GET",e,!0),t.responseType="arraybuffer",t.onload=function(){if(200==t.status||0==t.status&&t.response)r(t.response);else{var a=V(e);a?r(a.buffer):n()}},t.onerror=n,t.send(null)}),e.print||console.log.bind(console);var b=e.printErr||console.warn.bind(console);for(n in t)t.hasOwnProperty(n)&&(e[n]=t[n]);t=null;var v,k=0;e.wasmBinary&&(v=e.wasmBinary);e.noExitRuntime;function p(){this.exports=function(e){function r(e,r,n){for(var a,i=0,f=r,o=n.length,c=r+(3*o>>2)-("="==n[o-2])-("="==n[o-1]);i<o;i+=4)r=t[n.charCodeAt(i+1)],a=t[n.charCodeAt(i+2)],e[f++]=t[n.charCodeAt(i)]<<2|r>>4,f<c&&(e[f++]=r<<4|a>>2),f<c&&(e[f++]=a<<6|t[n.charCodeAt(i+3)])}for(var n,t=new Uint8Array(123),a=25;0<=a;--a)t[48+a]=52+a,t[65+a]=a,t[97+a]=26+a;return t[43]=62,t[47]=63,function(e){function t(e,r,n,t,a){var i,f,o,c,u=0,s=0;j=f=j-80|0,S[f+76>>2]=r;var A=f+55|0,b=f+56|0;r=0;e:{r:for(;;){0>(0|u)||((2147483647-u|0)<(0|r)?(S[628]=61,u=-1):u=r+u|0);n:{t:{a:{if(r=o=S[f+76>>2],i=U[0|r])for(;;){i:{f:if(i&=255){if(37!=(0|i))break i;for(i=r;;){if(37!=U[r+1|0])break f;var p=r+2|0;S[f+76>>2]=p,i=i+1|0;var d=U[r+2|0];if(r=p,37!=(0|d))break}}else i=r;if(r=i-o|0,e&&v(e,o,r),r)continue r;var w=-1;p=f,i=!(10>E[S[f+76>>2]+1|0]-48>>>0),r=S[f+76>>2],i|36!=U[r+2|0]?i=1:(w=E[r+1|0]-48|0,s=1,i=3),r=i+r|0,S[p+76>>2]=r;var g=0,_=E[0|r];f:if(31<(p=_-32|0)>>>0)i=r;else if(i=r,p=1<<p,75913&p)for(;;){if(i=r+1|0,S[f+76>>2]=i,g|=p,32<=(p=(_=E[r+1|0])-32|0)>>>0)break f;if(r=i,!(75913&(p=1<<p)))break}if(42==(0|_)){if(p=f,10>E[i+1|0]-48>>>0&&(r=S[f+76>>2],36==U[r+2|0])){S[((E[r+1|0]<<2)+a|0)-192>>2]=10;var R=S[((E[r+1|0]<<3)+t|0)-384>>2];s=1,r=r+3|0}else{if(s)break a;R=s=0,e&&(r=S[n>>2],S[n>>2]=r+4,R=S[r>>2]),r=S[f+76>>2]+1|0}S[p+76>>2]=r,-1<(0|R)||(R=0-R|0,g|=8192)}else{if(0>(0|(R=y(f+76|0))))break a;r=S[f+76>>2]}var C=-1;f:if(46==U[0|r])if(42==U[r+1|0]){if(10>E[r+2|0]-48>>>0&&(r=S[f+76>>2],36==U[r+3|0])){S[((E[r+2|0]<<2)+a|0)-192>>2]=10,C=S[((E[r+2|0]<<3)+t|0)-384>>2],r=r+4|0,S[f+76>>2]=r;break f}if(s)break a;e?(r=S[n>>2],S[n>>2]=r+4,C=S[r>>2]):C=0,r=S[f+76>>2]+2|0,S[f+76>>2]=r}else S[f+76>>2]=r+1,C=y(f+76|0),r=S[f+76>>2];for(i=0;;){p=i;var I=-1;if(57<E[0|r]-65>>>0)break e;if(_=r+1|0,S[f+76>>2]=_,i=E[0|r],r=_,!(8>(i=U[1439+(i+T(p,58)|0)|0])-1>>>0))break}f:{o:{if(19!=(0|i)){if(!i)break e;if(0<=(0|w)){S[(w<<2)+a>>2]=i,i=S[(r=(w<<3)+t|0)+4>>2],S[f+64>>2]=S[r>>2],S[f+68>>2]=i;break o}if(!e)break n;l(f- -64|0,i,n),_=S[f+76>>2];break f}if(-1<(0|w))break e}if(r=0,!e)continue r}d=-65537&g,i=8192&g?d:g,I=0,w=1248,g=b;f:{o:{c:{u:{s:{A:{l:{b:{v:{k:{p:{d:{h:{m:{y:{switch(r=E[_-1|0],(r=p&&3==(15&r)?-33&r:r)-88|0){case 11:break f;case 9:case 13:case 14:case 15:break o;case 27:break l;case 12:case 17:break k;case 23:break p;case 0:case 32:break d;case 24:break h;case 22:break m;case 29:break y;case 1:case 2:case 3:case 4:case 5:case 6:case 7:case 8:case 10:case 16:case 18:case 19:case 20:case 21:case 25:case 26:case 28:case 30:case 31:break t}switch(r-65|0){case 0:case 4:case 5:case 6:break o;case 2:break s;case 1:case 3:break t}if(83==(0|r))break A;break t}d=S[f+64>>2],o=S[f+68>>2],w=1248;break v}r=0;m:switch(255&p){case 0:case 1:S[S[f+64>>2]>>2]=u;continue r;case 2:i=S[f+64>>2],S[i>>2]=u,S[i+4>>2]=u>>31;continue r;case 3:M[S[f+64>>2]>>1]=u;continue r;case 4:E[S[f+64>>2]]=u;continue r;case 6:S[S[f+64>>2]>>2]=u;continue r;case 7:break m;default:continue r}i=S[f+64>>2],S[i>>2]=u,S[i+4>>2]=u>>31;continue r}C=8<C>>>0?C:8,i|=8,r=120}p=b;var D=32&r;if((o=_=S[f+68>>2])|(d=S[f+64>>2]))for(;;){E[0|(p=p-1|0)]=D|U[1968+(15&d)|0];var O=!o&15<d>>>0|0!=(0|o);if(_=o,o=o>>>4|0,d=(15&_)<<28|d>>>4,!O)break}if(o=p,!(S[f+64>>2]|S[f+68>>2])|!(8&i))break b;w=1248+(r>>>4|0)|0,I=2;break b}if(r=b,o=p=S[f+68>>2],p|(d=S[f+64>>2]))for(;E[0|(r=r-1|0)]=7&d|48,_=!o&7<d>>>0|0!=(0|o),o=(p=o)>>>3|0,d=(7&p)<<29|d>>>3,_;);if(o=r,!(8&i))break b;C=(0|(r=b-o|0))<(0|C)?C:r+1|0;break b}o=r=S[f+68>>2],d=S[f+64>>2],-1>(0|r)||-1>=(0|r)?(o=0|-((0!=(0|d))+o|0),d=0-d|0,S[f+64>>2]=d,S[f+68>>2]=o,I=1,w=1248):2048&i?(I=1,w=1249):w=(I=1&i)?1250:1248}if(p=b,1>o>>>0)r=d;else for(;;){r=d;var L=c=0;if(O=_=o,o){var Q=61-x(O)|0,W=0-Q|0,H=63&Q;if(D=31&H,32<=H>>>0?(H=0,O=O>>>D|0):(H=O>>>D|0,O=((1<<D)-1&O)<<32-D|r>>>D),D=31&(W&=63),32<=W>>>0?(_=r<<D,r=0):(_=(1<<D)-1&r>>>32-D|_<<D,r<<=D),Q)for(;O=(c=D=O<<1|_>>>31)-(W=10&(D=-((H=H<<1|O>>>31)+(9<D>>>0)|0)>>31))|0,H=H-(W>>>0>c>>>0)|0,_=_<<1|r>>>31,r=L|r<<1,L=c=1&D,Q=Q-1|0;);z=_<<1|r>>>31,r=c|r<<1}else z=0,r=(r>>>0)/10|0;if(_=D=z,O=p=p-1|0,d=d-h(r,D,10,0)|48,E[0|O]=d,D=9<o>>>0,d=r,o=_,!D)break}if(r)for(;o=(r>>>0)/10|0,E[0|(p=p-1|0)]=r-T(o,10)|48,d=9<r>>>0,r=o,d;);o=p}if(i=-1<(0|C)?-65537&i:i,p=r=S[f+68>>2],!(C|0!=(0|(d=S[f+64>>2]))|0!=(0|r))){C=0,o=b;break t}C=(0|(r=!(p|d)+(b-o|0)|0))<(0|C)?C:r;break t}p=0!=(0|(i=C));l:{b:{v:{k:if(!(!(3&(r=o=(r=S[f+64>>2])?r:1301))|!i))for(;;){if(!U[0|r])break v;if(p=0!=(0|(i=i-1|0)),!(3&(r=r+1|0)))break k;if(!i)break}if(!p)break b}v:if(!(!U[0|r]|4>i>>>0))for(;;){if((-1^(p=S[r>>2]))&p-16843009&-2139062144)break v;if(r=r+4|0,!(3<(i=i-4|0)>>>0))break}if(i)for(;;){if(p=r,!U[0|r])break l;if(r=r+1|0,!(i=i-1|0))break}}p=0}g=(r=p)?r:o+C|0,i=d,C=r?r-o|0:C;break t}if(p=S[f+64>>2],C)break u;r=0,m(e,32,R,0,i);break c}S[f+12>>2]=0,S[f+8>>2]=S[f+64>>2],S[f+64>>2]=f+8,C=-1,p=f+8|0}r=0;u:{for(;;){if(!(o=S[p>>2]))break u;if(!((d=0>(0|(o=k(f+4|0,o))))|o>>>0>C-r>>>0)){if(p=p+4|0,C>>>0>(r=r+o|0)>>>0)continue;break u}break}if(I=-1,d)break e}if(m(e,32,R,r,i),r)for(p=0,_=S[f+64>>2];;){if(!(o=S[_>>2]))break c;if((0|(p=(o=k(f+4|0,o))+p|0))>(0|r))break c;if(v(e,f+4|0,o),_=_+4|0,!(r>>>0>p>>>0))break}else r=0}m(e,32,R,r,8192^i),r=(0|r)<(0|R)?R:r;continue r}r=0|P[0](e,F[f+64>>3],R,C,i,r);continue r}E[f+55|0]=S[f+64>>2],C=1,o=A,i=d;break t}p=r+1|0,S[f+76>>2]=p,i=U[r+1|0],r=p}if(I=u,e)break e;if(!s)break n;for(r=1;;){if(e=S[(r<<2)+a>>2]){if(l((r<<3)+t|0,e,n),I=1,10!=(0|(r=r+1|0)))continue;break e}break}if(I=1,10<=r>>>0)break e;for(;;){if(S[(r<<2)+a>>2])break a;if(10==(0|(r=r+1|0)))break}break e}I=-1;break e}m(e,32,r=(0|(p=(C=(0|(d=g-o|0))>(0|C)?d:C)+I|0))>(0|R)?p:R,p,i),v(e,w,I),m(e,48,r,p,65536^i),m(e,48,C,d,0),v(e,o,d),m(e,32,r,p,8192^i);continue}break}I=0}return j=f+80|0,I}function a(e){var r,n,t=0,a=8;e:{r:if(!(4294967239<e>>>0))for(;;){a=8<a>>>0?a:8,t=n=S[907];var i=r=S[906];if(127>=(e=8<e>>>0?e+3&-4:8)>>>0)var f=(e>>>3|0)-1|0;else{var u=x(e);f=110+((e>>>29-u^4)-(u<<2)|0)|0,4095>=e>>>0||(f=63>(u=71+((e>>>30-u^2)-(u<<1)|0)|0)>>>0?u:63)}var s=31&(u=f);if(32<=(63&u)>>>0){var A=0;i=n>>>s|0}else A=n>>>s|0,i=((1<<s)-1&n)<<32-s|i>>>s;if(u=A,i|A){for(;;){n=i,(A=u)|i?(r=A-1|0,A=63-(i=32==(0|(A=x((r=-1!=(0|(s=i-1|0))?r+1|0:r)^A)))?x(i^s)+32|0:A)|0,z=0-(63<i>>>0)|0):(z=0,A=64),r=31&(i=A),32<=(63&i)>>>0?(A=0,u=u>>>r|0):(A=u>>>r|0,u=((1<<r)-1&u)<<32-r|n>>>r);var l=u;if(u=A,(0|(r=S[(n=(f=i+f|0)<<4)+2600>>2]))!=(0|(i=n+2592|0))){if(t=c(r,a,e))break r;A=S[r+4>>2],S[A+8>>2]=S[r+8>>2],S[S[r+8>>2]+4>>2]=A,S[r+8>>2]=i,A=n+2596|0,S[r+4>>2]=S[A>>2],S[A>>2]=r,S[S[r+4>>2]+8>>2]=r,f=f+1|0,i=(1&u)<<31|l>>>1,u=u>>>1|0}else{s=S[907],t=31&(r=63&(i=f)),32<=r>>>0?(n=0,A=-1>>>t|0):(n=-1>>>t|0,A=(1<<t)-1<<32-t|-1>>>t),A&=-2,t=31&r,32<=r>>>0?(n=A<<t,r=0):(n=(1<<t)-1&A>>>32-t|n<<t,r=A<<t),A=n;var b=31&(i=t=0-i&63);32<=i>>>0?(n=-1<<b,i=0):(n=(1<<b)-1&-1>>>32-b|-1<<b,i=-1<<b),i&=-2,b=31&t,32<=t>>>0?(t=0,i=n>>>b|0):(t=n>>>b|0,i=((1<<b)-1&n)<<32-b|i>>>b),i|=r,z=A|t,S[906]&=i,S[907]=z&s,i=1^l}if(!(i|u))break}t=S[907],r=S[906]}n:{if(r|t){n=(u=63-(32==(0|(u=x(t)))?x(r)+32|0:u)<<4)+2592|0,i=S[u+2600>>2];t:if(!(!t&1073741824>r>>>0)&&(u=98,(0|i)!=(0|n)))for(;;){if(t=c(i,a,e))break r;if((0|n)==(0|(i=S[i+8>>2])))break t;if(A=u,u=u-1|0,!A)break}if(o(e+48|0))break n;if(!i|(0|i)==(0|n))break e;for(;;){if(t=c(i,a,e))break r;if((0|n)==(0|(i=S[i+8>>2])))break}break e}if(!o(e+48|0))break e}if(t=0,a-1&a)break r;if(!(4294967239>=e>>>0))break}return t}return 0}function i(e,r,n){var t;j=t=j-16|0;var i=U[1262]|U[1263]<<8|U[1264]<<16|U[1265]<<24,o=U[1258]|U[1259]<<8|U[1260]<<16|U[1261]<<24;S[t>>2]=o,S[t+4>>2]=i,i=U[1270]|U[1271]<<8|U[1272]<<16|U[1273]<<24,S[t+8>>2]=U[1266]|U[1267]<<8|U[1268]<<16|U[1269]<<24,S[t+12>>2]=i;var c=0;e:{if(255&o&&(c=1,U[t+1|0]&&(c=2,U[t+2|0]&&(c=3,U[t+3|0]&&(c=4,U[t+4|0]&&(c=5,U[t+5|0]&&(c=6,U[t+6|0]&&(c=7,U[t+7|0]&&(c=8,U[t+8|0]&&(c=9,U[t+9|0]&&(c=10,U[t+10|0]&&(c=11,U[t+11|0]&&(c=12,U[t+12|0]&&(c=13,U[t+13|0])))))))))))))){if(U[t+14|0])break e;c=14}A(1+(c|t)|0,0,15^c)}if(r){i=0;var u=(r>>>2|0)+(0!=(3&r))|0,s=u+1|0;if(o=g(s,4)){var l=o+(u<<2)|0;S[l>>2]=r;var v=f(o,e,r),k=g(4,4);if(k){if(e=S[t+4>>2],S[k>>2]=S[t>>2],S[k+4>>2]=e,e=S[t+12>>2],S[k+8>>2]=S[t+8>>2],S[k+12>>2]=e,u){var p=3&u;for(i=5+(52/(s>>>0)|0)|0,r=S[l>>2],e=0;;){c=i;var d=(e=e-1640531527|0)>>>2&3;for(i=0;;){var h=S[((o=i+1|0)<<2)+v>>2];if(r=(r=(S[((3&i^d)<<2)+k>>2]^r)+(h^e)^P[1](r,h,e)^(h<<2^r>>>5)+(r<<4^h>>>3))+S[(i=(i<<2)+v|0)>>2]|0,S[i>>2]=r,(0|u)==(0|(i=o)))break}if(i=S[v>>2],r=((S[((d^p)<<2)+k>>2]^r)+(i^e)^P[1](r,i,e)^(i<<2^r>>>5)+(r<<4^i>>>3))+S[l>>2]|0,S[l>>2]=r,i=c-1|0,!c)break}}r=f(i=a(1|(e=s<<2)),v,e)+e|0,E[0|r]=0,S[n>>2]=e,b(v)}else k=v;b(k)}}else i=0;return j=t+16|0,i}function f(e,r,n){if(512<=n>>>0)return H(0|e,0|r,0|n),e;var t=e+n|0;if(3&(e^r))if(4>t>>>0)n=e;else{var a=t-4|0;if(a>>>0<e>>>0)n=e;else for(n=e;E[0|n]=U[0|r],E[n+1|0]=U[r+1|0],E[n+2|0]=U[r+2|0],E[n+3|0]=U[r+3|0],r=r+4|0,a>>>0>=(n=n+4|0)>>>0;);}else{e:if(3&e)if(1>(0|n))n=e;else for(n=e;;){if(E[0|n]=U[0|r],r=r+1|0,!(3&(n=n+1|0)))break e;if(!(n>>>0<t>>>0))break}else n=e;if(!(64>(a=-4&t)>>>0)){var i=a+-64|0;if(!(i>>>0<n>>>0))for(;S[n>>2]=S[r>>2],S[n+4>>2]=S[r+4>>2],S[n+8>>2]=S[r+8>>2],S[n+12>>2]=S[r+12>>2],S[n+16>>2]=S[r+16>>2],S[n+20>>2]=S[r+20>>2],S[n+24>>2]=S[r+24>>2],S[n+28>>2]=S[r+28>>2],S[n+32>>2]=S[r+32>>2],S[n+36>>2]=S[r+36>>2],S[n+40>>2]=S[r+40>>2],S[n+44>>2]=S[r+44>>2],S[n+48>>2]=S[r+48>>2],S[n+52>>2]=S[r+52>>2],S[n+56>>2]=S[r+56>>2],S[n+60>>2]=S[r+60>>2],r=r- -64|0,i>>>0>=(n=n- -64|0)>>>0;);}if(!(n>>>0>=a>>>0))for(;S[n>>2]=S[r>>2],r=r+4|0,a>>>0>(n=n+4|0)>>>0;);}if(n>>>0<t>>>0)for(;E[0|n]=U[0|r],r=r+1|0,(0|t)!=(0|(n=n+1|0)););return e}function o(e){var r=S[553],n=e+3&-4,t=r+n|0;if(r>>>0>=t>>>0&&n||t>>>0>(I.byteLength/65536|0)<<16>>>0&&!(0|W(0|t))?(S[628]=48,r=-1):S[553]=t,t=r,-1!=(0|r)){S[(r=(n=e+t|0)-16|0)+12>>2]=16,S[r>>2]=16;var a=(e=S[904])?S[e+8>>2]:0;e:{r:{if((0|a)==(0|t)){var i=t-(-2&S[t-4>>2])|0,f=S[i-4>>2];if(S[e+8>>2]=n,n=-16,!(1&E[((e=i-(-2&f)|0)+S[e>>2]|0)-4|0]))break r;n=S[e+4>>2],S[n+8>>2]=S[e+8>>2],S[S[e+8>>2]+4>>2]=n,r=r-e|0,S[e>>2]=r;break e}S[t+12>>2]=16,S[t>>2]=16,S[t+8>>2]=n,S[t+4>>2]=e,S[904]=t,n=16}r=r-(e=n+t|0)|0,S[e>>2]=r}S[((-4&r)+e|0)-4>>2]=1|r,a=e,127>=(i=S[e>>2]-8|0)>>>0?r=(i>>>3|0)-1|0:(r=110+((i>>>29-(f=x(i))^4)-(f<<2)|0)|0,4095>=i>>>0||(r=63>(r=71+((i>>>30-f^2)-(f<<1)|0)|0)>>>0?r:63)),n=r<<4,S[a+4>>2]=n+2592,n=n+2600|0,S[e+8>>2]=S[n>>2],S[n>>2]=e,S[S[e+8>>2]+4>>2]=e,n=S[907],e=31&r,32<=(63&r)>>>0?(r=1<<e,e=0):(r=(1<<e)-1&1>>>32-e,e=1<<e),S[906]|=e,S[907]=r|n}return-1!=(0|t)}function c(e,r,n){var t=e+4|0,a=(t+r|0)-1&0-r;if(a+n>>>0<=((r=S[e>>2])+e|0)-4>>>0){var i=S[e+4>>2];if(S[i+8>>2]=S[e+8>>2],S[S[e+8>>2]+4>>2]=i,(0|t)!=(0|a)&&(a=a-t|0,i=e-(-2&S[e-4>>2])|0,t=a+S[i>>2]|0,S[i>>2]=t,S[(i+(-4&t)|0)-4>>2]=t,r=r-a|0,S[(e=e+a|0)>>2]=r),n+24>>>0<=r>>>0){r=(r-n|0)-8|0,S[(t=8+(e+n|0)|0)>>2]=r,S[(t+(-4&r)|0)-4>>2]=1|r;var f=t;127>=(i=S[t>>2]-8|0)>>>0?a=(i>>>3|0)-1|0:(a=110+((i>>>29-(r=x(i))^4)-(r<<2)|0)|0,4095>=i>>>0||(a=63>(r=71+((i>>>30-r^2)-(r<<1)|0)|0)>>>0?r:63)),a=(r=a)<<4,S[f+4>>2]=a+2592,a=a+2600|0,S[t+8>>2]=S[a>>2],S[a>>2]=t,S[S[t+8>>2]+4>>2]=t,a=S[907],t=31&r,32<=(63&r)>>>0?(r=1<<t,f=0):(r=(1<<t)-1&1>>>32-t,f=1<<t),S[906]|=f,S[907]=r|a,r=n+8|0,S[e>>2]=r,S[((-4&r)+e|0)-4>>2]=r}else S[(e+r|0)-4>>2]=r;e=e+4|0}else e=0;return e}function u(e,r,n){var a,i;j=i=j-16|0,S[i+12>>2]=n,j=a=j-160|0,f(a+8|0,1352,144),S[a+52>>2]=e,S[a+28>>2]=e;var o=-2-e|0,c=2147483647>o>>>0?o:2147483647;if(S[a+56>>2]=c,e=e+c|0,S[a+36>>2]=e,S[a+24>>2]=e,e=a+8|0,j=o=j-208|0,S[o+204>>2]=n,A(o+160|0,0,40),S[o+200>>2]=S[o+204>>2],!(0>(0|t(0,r,o+200|0,o+80|0,o+160|0)))){n=S[e>>2],0>=E[e+74|0]&&(S[e>>2]=-33&n);var u=32&n;S[e+48>>2]?t(e,r,o+200|0,o+80|0,o+160|0):(S[e+48>>2]=80,S[e+16>>2]=o+80,S[e+28>>2]=o,S[e+20>>2]=o,n=S[e+44>>2],S[e+44>>2]=o,t(e,r,o+200|0,o+80|0,o+160|0),n&&(P[S[e+36>>2]](e,0,0),S[e+48>>2]=0,S[e+44>>2]=n,S[e+28>>2]=0,S[e+16>>2]=0,S[e+20>>2]=0)),S[e>>2]|=u}j=o+208|0,c&&(e=S[a+28>>2],E[e-((0|e)==S[a+24>>2])|0]=0),j=a+160|0,j=i+16|0}function s(e,r,n){var t,a,i=0,f=0;if(!n)return 0;for(t=a=r;;){var o=i+2|0,c=(0|r)<(0|t)?r:t;if((0|o)<(0|c))for(;;){var u=n+f|0,s=e+i|0;E[0|u]=U[1104+(U[0|s]>>>2|0)|0];var A=U[0|s]<<4&48;if(s=s+1|0,E[u+1|0]=U[1104+(A|U[0|s]>>>4)|0],o=e+o|0,E[u+2|0]=U[1104+(U[0|s]<<2&60|U[0|o]>>>6)|0],E[u+3|0]=U[1104+(63&U[0|o])|0],f=f+4|0,o=i+5|0,i=i+3|0,!((0|o)<(0|c)))break}if(!((0|r)>(0|t)))break;t=c+a|0}e:{if((0|(t=i+1|0))<(0|r))i=e+i|0,E[0|(r=n+f|0)]=U[1104+(U[0|i]>>>2|0)|0],e=e+t|0,E[r+1|0]=U[1104+(U[0|i]<<4&48|U[0|e]>>>4)|0],E[r+2|0]=U[1104+(U[0|e]<<2&60)|0];else{if(t=f,(0|r)<=(0|i))break e;e=e+i|0,E[0|(r=n+f|0)]=U[1104+(U[0|e]>>>2|0)|0],E[r+1|0]=U[1104+(U[0|e]<<4&48)|0],E[(f+2|0)+n|0]=61}E[(f+3|0)+n|0]=61,t=f+4|0}return E[(i=t)+n|0]=0,i}function A(e,r,n){if(n){var t=e+n|0;if(E[t-1|0]=r,E[0|e]=r,!(3>n>>>0||(E[t-2|0]=r,E[e+1|0]=r,E[t-3|0]=r,E[e+2|0]=r,7>n>>>0||(E[t-4|0]=r,E[e+3|0]=r,9>n>>>0)))){t=(t=e)+(e=0-e&3)|0;var a=T(255&r,16843009);if(S[t>>2]=a,S[(r=(e=n-e&-4)+t|0)-4>>2]=a,!(9>e>>>0||(S[t+8>>2]=a,S[t+4>>2]=a,S[r-8>>2]=a,S[r-12>>2]=a,25>e>>>0||(S[t+24>>2]=a,S[t+20>>2]=a,S[t+16>>2]=a,S[t+12>>2]=a,S[r-16>>2]=a,S[r-20>>2]=a,S[r-24>>2]=a,S[r-28>>2]=a,r=4&t|24,n=e-r|0,32>n>>>0))))for(a=h(a,0,1,1),e=z,r=r+t|0;S[r+24>>2]=a,t=e,S[r+28>>2]=t,S[r+16>>2]=a,S[r+20>>2]=t,S[r+8>>2]=a,S[r+12>>2]=t,S[r>>2]=a,S[r+4>>2]=t,r=r+32|0,31<(n=n-32|0)>>>0;);}}}function l(e,r,n){e:if(!(20<r>>>0)){r:switch(r-9|0){case 0:return r=S[n>>2],S[n>>2]=r+4,void(S[e>>2]=S[r>>2]);case 1:return r=S[n>>2],S[n>>2]=r+4,r=S[r>>2],S[e>>2]=r,void(S[e+4>>2]=r>>31);case 2:return r=S[n>>2],S[n>>2]=r+4,S[e>>2]=S[r>>2],void(S[e+4>>2]=0);case 3:return r=S[n>>2]+7&-8,S[n>>2]=r+8,n=S[r+4>>2],S[e>>2]=S[r>>2],void(S[e+4>>2]=n);case 4:return r=S[n>>2],S[n>>2]=r+4,r=M[r>>1],S[e>>2]=r,void(S[e+4>>2]=r>>31);case 5:return r=S[n>>2],S[n>>2]=r+4,S[e>>2]=D[r>>1],void(S[e+4>>2]=0);case 6:return r=S[n>>2],S[n>>2]=r+4,r=E[0|r],S[e>>2]=r,void(S[e+4>>2]=r>>31);case 7:return r=S[n>>2],S[n>>2]=r+4,S[e>>2]=U[0|r],void(S[e+4>>2]=0);case 8:return r=S[n>>2]+7&-8,S[n>>2]=r+8,void(F[e>>3]=F[r>>3]);case 9:break r;default:break e}P[0](e,n)}}function b(e){var r;if(e){var n=e-4|0,t=r=S[n>>2],a=n,i=S[e-8>>2];(0|(e=-2&i))!=(0|i)&&(t=S[(a=n-e|0)+4>>2],S[t+8>>2]=S[a+8>>2],S[S[a+8>>2]+4>>2]=t,t=e+r|0),(0|(n=S[(e=n+r|0)>>2]))!=S[(e+n|0)-4>>2]&&(r=S[e+4>>2],S[r+8>>2]=S[e+8>>2],S[S[e+8>>2]+4>>2]=r,t=t+n|0),S[a>>2]=t,S[((-4&t)+a|0)-4>>2]=1|t,i=a,127>=(t=S[a>>2]-8|0)>>>0?e=(t>>>3|0)-1|0:(e=110+((t>>>29-(r=x(t))^4)-(r<<2)|0)|0,4095>=t>>>0||(e=63>(e=71+((t>>>30-r^2)-(r<<1)|0)|0)>>>0?e:63)),n=e<<4,S[i+4>>2]=n+2592,n=n+2600|0,S[a+8>>2]=S[n>>2],S[n>>2]=a,S[S[a+8>>2]+4>>2]=a,n=S[907],a=31&e,32<=(63&e)>>>0?(e=1<<a,a=0):(e=(1<<a)-1&1>>>32-a,a=1<<a),S[906]|=a,S[907]=e|n}}function v(e,r,n){var t;if(!(32&U[0|e]))e:{var a=e;if(t=S[a+16>>2])e=t;else{if(t=U[a+74|0],E[a+74|0]=t-1|t,8&(t=S[a>>2])?(S[e>>2]=32|t,e=-1):(S[e+4>>2]=0,S[e+8>>2]=0,t=S[e+44>>2],S[e+28>>2]=t,S[e+20>>2]=t,S[e+16>>2]=t+S[e+48>>2],e=0),e)break e;e=S[a+16>>2]}if(e-(t=S[a+20>>2])>>>0<n>>>0)P[S[a+36>>2]](a,r,n);else{r:if(!(0>E[a+75|0])){for(e=n;;){var i=e;if(!e)break r;if(10==U[r+(e=i-1|0)|0])break}if(P[S[a+36>>2]](a,r,i)>>>0<i>>>0)break e;r=r+i|0,n=n-i|0,t=S[a+20>>2]}f(t,r,n),S[a+20>>2]+=n}}}function k(e,r){if(!e)return 0;e:{r:{if(e){if(127>=r>>>0)break r;if(S[S[539]>>2]){if(2047>=r>>>0){E[e+1|0]=63&r|128,E[0|e]=r>>>6|192,e=2;break e}if(!(57344!=(-8192&r)&&55296<=r>>>0)){E[e+2|0]=63&r|128,E[0|e]=r>>>12|224,E[e+1|0]=r>>>6&63|128,e=3;break e}if(1048575>=r-65536>>>0){E[e+3|0]=63&r|128,E[0|e]=r>>>18|240,E[e+2|0]=r>>>6&63|128,E[e+1|0]=r>>>12&63|128,e=4;break e}}else if(57216==(-128&r))break r;S[628]=25,e=-1}else e=1;break e}E[0|e]=r,e=1}return e}function p(e,r){var n=e;e:{if(!(3&(n^r))){if(3&r)for(;;){var t=U[0|r];if(E[0|n]=t,!t)break e;if(n=n+1|0,!(3&(r=r+1|0)))break}if(!((-1^(t=S[r>>2]))&t-16843009&-2139062144))for(;S[n>>2]=t,t=S[r+4>>2],n=n+4|0,r=r+4|0,!(t-16843009&(-1^t)&-2139062144););}if(t=U[0|r],E[0|n]=t)for(;t=U[r+1|0],E[n+1|0]=t,n=n+1|0,r=r+1|0,t;);}return e}function d(e){var r=e;e:{if(3&r)for(;;){if(!U[0|r])break e;if(!(3&(r=r+1|0)))break}for(;;){var n=r;r=r+4|0;var t=S[n>>2];if((-1^t)&t-16843009&-2139062144)break}if(!(255&t))return n-e|0;for(;t=U[n+1|0],n=r=n+1|0,t;);}return r-e|0}function h(e,r,n,t){var a=n>>>16|0,i=e>>>16|0,f=T(a,i),o=65535&n,c=65535&e,u=T(o,c);return a=(65535&(i=(u>>>16|0)+T(i,o)|0))+T(a,c)|0,z=(T(r,n)+f|0)+T(e,t)+(i>>>16)+(a>>>16)|0,65535&u|a<<16}function m(e,r,n,t,a){var i;if(j=i=j-256|0,!(73728&a|(0|n)<=(0|t))){if(A(i,255&r,(t=256>(n=n-t|0)>>>0)?n:256),!t)for(;v(e,i,256),255<(n=n-256|0)>>>0;);v(e,i,n)}j=i+256|0}function y(e){var r=0;if(10>E[S[e>>2]]-48>>>0)for(;;){var n=S[e>>2],t=E[0|n];if(S[e>>2]=n+1,r=(T(r,10)+t|0)-48|0,!(10>E[n+1|0]-48>>>0))break}return r}function w(){var e=h(S[630],S[631],1284865837,1481765933)+1|0,r=z;return r=1>e>>>0?r+1|0:r,S[630]=e,S[631]=r,r>>>1|0}function g(e,r){return(e=a(r=T(e,r)))&&A(e,0,r),e}function _(e,r){return p(d(e)+e|0,r),e}function R(e){S[630]=e-1,S[631]=0}var C=e.memory,I=C.buffer;C.grow=function(e){var r=I.byteLength/65536|0;return r<(e=r+(0|e)|0)&&65536>e&&(e=new ArrayBuffer(T(e,65536)),new Int8Array(e).set(E),E=new Int8Array(e),M=new Int16Array(e),S=new Int32Array(e),U=new Uint8Array(e),D=new Uint16Array(e),new Uint32Array(e),new Float32Array(e),F=new Float64Array(e),I=e,C.buffer=I,n=U),r};var E=new Int8Array(I),M=new Int16Array(I),S=new Int32Array(I),U=new Uint8Array(I),D=new Uint16Array(I);new Uint32Array(I),new Float32Array(I);var F=new Float64Array(I),T=Math.imul,x=Math.clz32,O=e.time,L=e.getTimestamp,Q=e.getRandom,W=e.emscripten_resize_heap,H=e.emscripten_memcpy_big,j=5246512,z=0;r(n=U,1024,"QUJDREVGR0hJSktMTU5PUFFSU1RVVldYWVphYmNkZWZnaGlqa2xtbm9wcXJzdHV2d3h5ejAxMjM0NTY3ODkrLw=="),r(n,1104,"QUJDREVGR0hJSktMTU5PUFFSU1RVVldYWVphYmNkZWZnaGlqa2xtbm9wcXJzdHV2d3h5ejAxMjM0NTY3ODktXw=="),r(n,1184,"MDEyMzQ1Njc4OWFiY2RlZmdoaWprbG1ub3BxcnN0dXZ3eHl6e30AIiwidmVyc2lvbiI6ImpkbWluaWFwcCJ9AC0rICAgMFgweAAzZ2JoZGlyZXltODdzNnprdWxjMDF3dnFwb3hqNTJmbgAlMDZkACUwNGQAKG51bGwpACIsInRva2VuIjoiAHsibm9uY2UiOiIAIiwic2lkIjoiAHsiZGF0YSI6Ig=="),r(n,1388,"Ag=="),r(n,1427,"//////8="),r(n,1504,"EQAKABEREQAAAAAFAAAAAAAACQAAAAALAAAAAAAAAAARAA8KERERAwoHAAEACQsLAAAJBgsAAAsABhEAAAARERE="),r(n,1585,"CwAAAAAAAAAAEQAKChEREQAKAAACAAkLAAAACQALAAAL"),r(n,1643,"DA=="),r(n,1655,"DAAAAAAMAAAAAAkMAAAAAAAMAAAM"),r(n,1701,"Dg=="),r(n,1713,"DQAAAAQNAAAAAAkOAAAAAAAOAAAO"),r(n,1759,"EA=="),r(n,1771,"DwAAAAAPAAAAAAkQAAAAAAAQAAAQAAASAAAAEhIS"),r(n,1826,"EgAAABISEgAAAAAAAAk="),r(n,1875,"Cw=="),r(n,1887,"CgAAAAAKAAAAAAkLAAAAAAALAAAL"),r(n,1933,"DA=="),r(n,1945,"DAAAAAAMAAAAAAkMAAAAAAAMAAAMAAAwMTIzNDU2Nzg5QUJDREVG"),r(n,2156,"CAo="),r(n,2212,"MA5Q");var P=function(e){return e.set=function(e,r){this[e]=r},e.get=function(e){return this[e]},e}([null,function(e,r,n){return(63&((0|n)>>>4^(e|=0)+(r|=0)>>>3))+(e<<6^r>>>3)|0},function(e,r,n){n|=0;var t=S[(e|=0)+20>>2],a=S[e+16>>2]-t|0;return f(t,0|r,a=n>>>0<a>>>0?n:a),S[e+20>>2]=a+S[e+20>>2],0|n}]);return{__wasm_call_ctors:function(){for(var e,r,n=0;r=(e=n<<4)+2592|0,S[e+2596>>2]=r,S[e+2600>>2]=r,64!=(0|(n=n+1|0)););o(48)},malloc:function(e){return 0|a(0|e)},free:function(e){b(0|e)},__indirect_function_table:P,tk:function(e,r,n){e|=0,r|=0,n|=0;var t,a=0;j=t=j-131136|0;var f=0|L(),o=d(e),c=g(5,1),A=t;S[A+32>>2]=o,S[A+36>>2]=0,u(c,1296,A+32|0);var l=d(r),v=g(5,1);S[A+16>>2]=l,S[A+20>>2]=0,u(v,1296,A+16|0);var k=d(n),h=g(7,1);S[A>>2]=k,S[A+4>>2]=0,u(h,1291,A);var m=0|Q(41);if(R(0|O(0)),A=g(m+1|0,1),1<=(0|m))for(;;){var y=A+a|0,C=U[1184+((0|w())%36|0)|0];if(E[0|y]=C,(0|m)==(0|(a=a+1|0)))break}return e=_(_(_(_(_(_(p(g(3+(((((d(f)+((o+l|0)+k|0)|0)+d(c)|0)+d(v)|0)+d(n)|0)+d(A)|0)|0,1),f),c),e),v),r),h),n),r=d(e)+e|0,n=U[1220]|U[1221]<<8,E[0|r]=n,E[r+1|0]=n>>>8,E[r+2|0]=U[1222],e=g(s(i(o=_(e,A),d(o),t+131132|0),S[t+131132>>2],t+48|0)+34|0,1),r=U[1349]|U[1350]<<8,E[e+8|0]=r,E[e+9|0]=r>>>8,r=U[1345]|U[1346]<<8|U[1347]<<16|U[1348]<<24,n=U[1341]|U[1342]<<8|U[1343]<<16|U[1344]<<24,E[0|e]=n,E[e+1|0]=n>>>8,E[e+2|0]=n>>>16,E[e+3|0]=n>>>24,E[e+4|0]=r,E[e+5|0]=r>>>8,E[e+6|0]=r>>>16,E[e+7|0]=r>>>24,e=d(l=_(e,t+48|0))+l|0,n=U[1227]|U[1228]<<8|U[1229]<<16|U[1230]<<24,m=U[1223]|U[1224]<<8|U[1225]<<16|U[1226]<<24,E[0|e]=m,E[e+1|0]=m>>>8,E[e+2|0]=m>>>16,E[e+3|0]=m>>>24,E[e+4|0]=n,E[e+5|0]=n>>>8,E[e+6|0]=n>>>16,E[e+7|0]=n>>>24,E[e+24|0]=U[1247],r=U[1243]|U[1244]<<8|U[1245]<<16|U[1246]<<24,n=U[1239]|U[1240]<<8|U[1241]<<16|U[1242]<<24,E[e+16|0]=n,E[e+17|0]=n>>>8,E[e+18|0]=n>>>16,E[e+19|0]=n>>>24,E[e+20|0]=r,E[e+21|0]=r>>>8,E[e+22|0]=r>>>16,E[e+23|0]=r>>>24,r=U[1235]|U[1236]<<8|U[1237]<<16|U[1238]<<24,n=U[1231]|U[1232]<<8|U[1233]<<16|U[1234]<<24,E[e+8|0]=n,E[e+9|0]=n>>>8,E[e+10|0]=n>>>16,E[e+11|0]=n>>>24,E[e+12|0]=r,E[e+13|0]=r>>>8,E[e+14|0]=r>>>16,E[e+15|0]=r>>>24,f&&b(f),c&&b(c),v&&b(v),h&&b(h),A&&b(A),b(o),j=t+131136|0,0|l},ct:function(e,r,n,t){e|=0,r|=0,n=0,j=t=j-131104|0;var a=0|Q(19);R(0|O(0));var f=g(a+1|0,1);if(1<=(0|a))for(;;){var o=n+f|0,c=U[1184+((0|w())%36|0)|0];if(E[0|o]=c,(0|a)==(0|(n=n+1|0)))break}c=d(e),a=g(5,1),S[(n=t)>>2]=c,S[n+4>>2]=0,u(a,1296,n);var A=0|L();c=_(_(_(_(p(g(1+((((d(f)+c|0)+d(a)|0)+d(r)|0)+d(A)|0)|0,1),f),a),e),r),A),e=g(s(i(c,d(c),n+131100|0),S[n+131100>>2],n+16|0)+34|0,1),r=U[1349]|U[1350]<<8,E[e+8|0]=r,E[e+9|0]=r>>>8,r=U[1345]|U[1346]<<8|U[1347]<<16|U[1348]<<24,o=U[1341]|U[1342]<<8|U[1343]<<16|U[1344]<<24,E[0|e]=o,E[e+1|0]=o>>>8,E[e+2|0]=o>>>16,E[e+3|0]=o>>>24,E[e+4|0]=r,E[e+5|0]=r>>>8,E[e+6|0]=r>>>16,E[e+7|0]=r>>>24;var l=_(e,n+16|0);return e=d(l)+l|0,n=U[1227]|U[1228]<<8|U[1229]<<16|U[1230]<<24,o=U[1223]|U[1224]<<8|U[1225]<<16|U[1226]<<24,E[0|e]=o,E[e+1|0]=o>>>8,E[e+2|0]=o>>>16,E[e+3|0]=o>>>24,E[e+4|0]=n,E[e+5|0]=n>>>8,E[e+6|0]=n>>>16,E[e+7|0]=n>>>24,E[e+24|0]=U[1247],r=U[1243]|U[1244]<<8|U[1245]<<16|U[1246]<<24,n=U[1239]|U[1240]<<8|U[1241]<<16|U[1242]<<24,E[e+16|0]=n,E[e+17|0]=n>>>8,E[e+18|0]=n>>>16,E[e+19|0]=n>>>24,E[e+20|0]=r,E[e+21|0]=r>>>8,E[e+22|0]=r>>>16,E[e+23|0]=r>>>24,r=U[1235]|U[1236]<<8|U[1237]<<16|U[1238]<<24,n=U[1231]|U[1232]<<8|U[1233]<<16|U[1234]<<24,E[e+8|0]=n,E[e+9|0]=n>>>8,E[e+10|0]=n>>>16,E[e+11|0]=n>>>24,E[e+12|0]=r,E[e+13|0]=r>>>8,E[e+14|0]=r>>>16,E[e+15|0]=r>>>24,f&&b(f),a&&b(a),A&&b(A),c&&b(c),j=t+131104|0,0|l},se:function(e,r){e|=0,r|=0;var n,t,a=0;for(j=n=j-131088|0,R(0|O(0)),t=g(17,1);;){var f=a+t|0,o=U[1184+((0|w())%36|0)|0];if(E[0|f]=o,16==(0|(a=a+1|0)))break}a=g(33+((d(t)+d(e)|0)+d(r)|0)|0,1),f=U[1327]|U[1328]<<8|U[1329]<<16|U[1330]<<24,E[a+7|0]=f,E[a+8|0]=f>>>8,E[a+9|0]=f>>>16,E[a+10|0]=f>>>24,f=U[1324]|U[1325]<<8|U[1326]<<16|U[1327]<<24,o=U[1320]|U[1321]<<8|U[1322]<<16|U[1323]<<24,E[0|a]=o,E[a+1|0]=o>>>8,E[a+2|0]=o>>>16,E[a+3|0]=o>>>24,E[a+4|0]=f,E[a+5|0]=f>>>8,E[a+6|0]=f>>>16,E[a+7|0]=f>>>24;var c=_(a,t);return a=d(c)+c|0,f=U[1312]|U[1313]<<8|U[1314]<<16|U[1315]<<24,o=U[1308]|U[1309]<<8|U[1310]<<16|U[1311]<<24,E[0|a]=o,E[a+1|0]=o>>>8,E[a+2|0]=o>>>16,E[a+3|0]=o>>>24,E[a+4|0]=f,E[a+5|0]=f>>>8,E[a+6|0]=f>>>16,E[a+7|0]=f>>>24,f=U[1316]|U[1317]<<8|U[1318]<<16|U[1319]<<24,E[a+8|0]=f,E[a+9|0]=f>>>8,E[a+10|0]=f>>>16,E[a+11|0]=f>>>24,e=d(o=_(c,e))+o|0,a=U[1335]|U[1336]<<8|U[1337]<<16|U[1338]<<24,f=U[1331]|U[1332]<<8|U[1333]<<16|U[1334]<<24,E[0|e]=f,E[e+1|0]=f>>>8,E[e+2|0]=f>>>16,E[e+3|0]=f>>>24,E[e+4|0]=a,E[e+5|0]=a>>>8,E[e+6|0]=a>>>16,E[e+7|0]=a>>>24,a=U[1339]|U[1340]<<8,E[e+8|0]=a,E[e+9|0]=a>>>8,e=d(a=_(o,r))+a|0,r=U[1245]|U[1246]<<8,E[0|e]=r,E[e+1|0]=r>>>8,E[e+2|0]=U[1247],e=g(s(i(a,d(a),n+131084|0),S[n+131084>>2],n)+34|0,1),r=U[1349]|U[1350]<<8,E[e+8|0]=r,E[e+9|0]=r>>>8,r=U[1345]|U[1346]<<8|U[1347]<<16|U[1348]<<24,f=U[1341]|U[1342]<<8|U[1343]<<16|U[1344]<<24,E[0|e]=f,E[e+1|0]=f>>>8,E[e+2|0]=f>>>16,E[e+3|0]=f>>>24,E[e+4|0]=r,E[e+5|0]=r>>>8,E[e+6|0]=r>>>16,E[e+7|0]=r>>>24,e=d(c=_(e,n))+c|0,f=U[1227]|U[1228]<<8|U[1229]<<16|U[1230]<<24,o=U[1223]|U[1224]<<8|U[1225]<<16|U[1226]<<24,E[0|e]=o,E[e+1|0]=o>>>8,E[e+2|0]=o>>>16,E[e+3|0]=o>>>24,E[e+4|0]=f,E[e+5|0]=f>>>8,E[e+6|0]=f>>>16,E[e+7|0]=f>>>24,E[e+24|0]=U[1247],r=U[1243]|U[1244]<<8|U[1245]<<16|U[1246]<<24,f=U[1239]|U[1240]<<8|U[1241]<<16|U[1242]<<24,E[e+16|0]=f,E[e+17|0]=f>>>8,E[e+18|0]=f>>>16,E[e+19|0]=f>>>24,E[e+20|0]=r,E[e+21|0]=r>>>8,E[e+22|0]=r>>>16,E[e+23|0]=r>>>24,r=U[1235]|U[1236]<<8|U[1237]<<16|U[1238]<<24,f=U[1231]|U[1232]<<8|U[1233]<<16|U[1234]<<24,E[e+8|0]=f,E[e+9|0]=f>>>8,E[e+10|0]=f>>>16,E[e+11|0]=f>>>24,E[e+12|0]=r,E[e+13|0]=r>>>8,E[e+14|0]=r>>>16,E[e+15|0]=r>>>24,b(t),b(a),j=n+131088|0,0|c},__errno_location:function(){return 2512},stackSave:function(){return 0|j},stackRestore:function(e){j=0|e},stackAlloc:function(e){return j=e=j-(0|e)&-16,0|e}}}(e)}(q)}var d=Error,h={};v=[],"object"!==r(h)&&W("no native wasm support detected");var m,y,w,g,_,R=!1,C="undefined"!=typeof TextDecoder?new TextDecoder("utf8"):void 0;function I(e,r,n,t){if(0<t){t=n+t-1;for(var a=0;a<e.length;++a){var i=e.charCodeAt(a);if(55296<=i&&57343>=i)i=65536+((1023&i)<<10)|1023&e.charCodeAt(++a);if(127>=i){if(n>=t)break;r[n++]=i}else{if(2047>=i){if(n+1>=t)break;r[n++]=192|i>>6}else{if(65535>=i){if(n+2>=t)break;r[n++]=224|i>>12}else{if(n+3>=t)break;r[n++]=240|i>>18,r[n++]=128|i>>12&63}r[n++]=128|i>>6&63}r[n++]=128|63&i}}r[n]=0}}function E(e){for(var r=0,n=0;n<e.length;++n){var t=e.charCodeAt(n);55296<=t&&57343>=t&&(t=65536+((1023&t)<<10)|1023&e.charCodeAt(++n)),127>=t?++r:r=2047>=t?r+2:65535>=t?r+3:r+4}return r}function M(r){y=r,e.HEAP8=w=new Int8Array(r),e.HEAP16=new Int16Array(r),e.HEAP32=_=new Int32Array(r),e.HEAPU8=g=new Uint8Array(r),e.HEAPU16=new Uint16Array(r),e.HEAPU32=new Uint32Array(r),e.HEAPF32=new Float32Array(r),e.HEAPF64=new Float64Array(r)}"undefined"!=typeof TextDecoder&&new TextDecoder("utf-16le");var S=e.INITIAL_MEMORY||16777216;(m=e.wasmMemory?e.wasmMemory:new function(){this.buffer=new ArrayBuffer(S/65536*65536)})&&(y=m.buffer),S=y.byteLength,M(y);var U,D=[],F=[],T=[];function x(){var r=e.preRun.shift();D.unshift(r)}var O=0,L=null,Q=null;function W(r){throw e.onAbort&&e.onAbort(r),b(r),R=!0,new d("abort("+r+"). Build with -s ASSERTIONS=1 for more info.")}e.preloadedImages={},e.preloadedAudios={};var H,j="data:application/octet-stream;base64,";if(!(H="cipher.wasm").startsWith(j)){var z=H;H=e.locateFile?e.locateFile(z,l):l+z}function P(){var e=H;try{if(e==H&&v)return new Uint8Array(v);var r=V(e);if(r)return r;if(f)return f(e);throw"both async and sync fetching of the wasm failed"}catch(e){W(e)}}function G(r){for(;0<r.length;){var n=r.shift();if("function"==typeof n)n(e);else{var t=n.h;"number"==typeof t?void 0===n.g?U.get(t)():U.get(t)(n.g):t(void 0===n.g?null:n.g)}}}var N=!1,B="function"==typeof atob?atob:function(e){var r="",n=0;e=e.replace(/[^A-Za-z0-9\+\/=]/g,"");do{var t="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=".indexOf(e.charAt(n++)),a="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=".indexOf(e.charAt(n++)),i="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=".indexOf(e.charAt(n++)),f="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=".indexOf(e.charAt(n++));t=t<<2|a>>4,a=(15&a)<<4|i>>2;var o=(3&i)<<6|f;r+=String.fromCharCode(t),64!==i&&(r+=String.fromCharCode(a)),64!==f&&(r+=String.fromCharCode(o))}while(n<e.length);return r};function V(e){if(e.startsWith(j)){if(e=e.slice(j.length),"boolean"==typeof A&&A){var r=Buffer.from(e,"base64");r=new Uint8Array(r.buffer,r.byteOffset,r.byteLength)}else try{var n=B(e),t=new Uint8Array(n.length);for(e=0;e<n.length;++e)t[e]=n.charCodeAt(e);r=t}catch(e){throw Error("Converting base64 string to bytes failed.")}return r}}var q={emscripten_memcpy_big:function(e,r,n){g.copyWithin(e,r,r+n)},emscripten_resize_heap:function(e){var r=g.length;if(2147483648<(e>>>=0))return!1;for(var n=1;4>=n;n*=2){var t=r*(1+.2/n);t=Math.min(t,e+100663296),0<(t=Math.max(e,t))%65536&&(t+=65536-t%65536);e:{try{m.grow(Math.min(2147483648,t)-y.byteLength+65535>>>16),M(m.buffer);var a=1;break e}catch(e){}a=void 0}if(a)return!0}return!1},getRandom:function(e){return Date.parse(new Date)%e},getTempRet0:function(){return k},getTimestamp:function(){var e=Date.parse(new Date).toString(),r=E(e)+1,n=J(r);return I(e,g,n,r),n},memory:m,setTempRet0:function(e){k=e},time:function(e){var r=Date.now()/1e3|0;return e&&(_[e>>2]=r),r}};!function(){function r(r){e.asm=r.exports,U=e.asm.__indirect_function_table,F.unshift(e.asm.__wasm_call_ctors),O--,e.monitorRunDependencies&&e.monitorRunDependencies(O),0==O&&(null!==L&&(clearInterval(L),L=null),Q&&(r=Q,Q=null,r()))}function n(e){r(e.instance)}function t(e){return function(){if(!v&&(u||s)){if("function"==typeof fetch&&!H.startsWith("file://"))return fetch(H,{credentials:"same-origin"}).then((function(e){if(!e.ok)throw"failed to load wasm binary file at '"+H+"'";return e.arrayBuffer()})).catch((function(){return P()}));if(i)return new Promise((function(e,r){i(H,(function(r){e(new Uint8Array(r))}),r)}))}return Promise.resolve().then((function(){return P()}))}().then((function(){return{then:function(e){e({instance:new p})}}})).then(e,(function(e){b("failed to asynchronously prepare wasm: "+e),W(e)}))}var a={env:q,wasi_snapshot_preview1:q};if(O++,e.monitorRunDependencies&&e.monitorRunDependencies(O),e.instantiateWasm)try{return e.instantiateWasm(a,r)}catch(e){return b("Module.instantiateWasm callback failed with error: "+e),!1}v||"function"!=typeof h.instantiateStreaming||H.startsWith(j)||H.startsWith("file://")||"function"!=typeof fetch?t(n):fetch(H,{credentials:"same-origin"}).then((function(e){return h.instantiateStreaming(e,a).then(n,(function(e){return b("wasm streaming compile failed: "+e),b("falling back to ArrayBuffer instantiation"),t(n)}))}))}(),e.___wasm_call_ctors=function(){return(e.___wasm_call_ctors=e.asm.__wasm_call_ctors).apply(null,arguments)};var Z,J=e._malloc=function(){return(J=e._malloc=e.asm.malloc).apply(null,arguments)};function Y(){function r(){if(!Z&&(Z=!0,e.calledRun=!0,!R)){if(G(F),e.onRuntimeInitialized&&e.onRuntimeInitialized(),e.postRun)for("function"==typeof e.postRun&&(e.postRun=[e.postRun]);e.postRun.length;){var r=e.postRun.shift();T.unshift(r)}G(T)}}if(!(0<O)){if(e.preRun)for("function"==typeof e.preRun&&(e.preRun=[e.preRun]);e.preRun.length;)x();G(D),0<O||(e.setStatus?(e.setStatus("Running..."),setTimeout((function(){setTimeout((function(){e.setStatus("")}),1),r()}),1)):r())}}if(e._free=function(){return(e._free=e.asm.free).apply(null,arguments)},e._tk=function(){return(e._tk=e.asm.tk).apply(null,arguments)},e._ct=function(){return(e._ct=e.asm.ct).apply(null,arguments)},e._se=function(){return(e._se=e.asm.se).apply(null,arguments)},e.___errno_location=function(){return(e.___errno_location=e.asm.__errno_location).apply(null,arguments)},e.stackSave=function(){return(e.stackSave=e.asm.stackSave).apply(null,arguments)},e.stackRestore=function(){return(e.stackRestore=e.asm.stackRestore).apply(null,arguments)},e.stackAlloc=function(){return(e.stackAlloc=e.asm.stackAlloc).apply(null,arguments)},e.UTF8ToString=function(e,r){if(e){var n=g,t=e+r;for(r=e;n[r]&&!(r>=t);)++r;if(16<r-e&&n.subarray&&C)e=C.decode(n.subarray(e,r));else{for(t="";e<r;){var a=n[e++];if(128&a){var i=63&n[e++];if(192==(224&a))t+=String.fromCharCode((31&a)<<6|i);else{var f=63&n[e++];65536>(a=224==(240&a)?(15&a)<<12|i<<6|f:(7&a)<<18|i<<12|f<<6|63&n[e++])?t+=String.fromCharCode(a):(a-=65536,t+=String.fromCharCode(55296|a>>10,56320|1023&a))}}else t+=String.fromCharCode(a)}e=t}}else e="";return e},e.allocateUTF8=function(e){var r=E(e)+1,n=J(r);return n&&I(e,w,n,r),n},Q=function e(){Z||Y(),Z||(Q=e)},e.run=Y,e.preInit)for("function"==typeof e.preInit&&(e.preInit=[e.preInit]);0<e.preInit.length;)e.preInit.pop()();Y(),module.exports={cipher:e}; 
 			}); 
		define("util/config.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";module.exports={api:function(c){var p="https://wxapplogin.m.jd.com/jcap";return"pre"===c&&(p="https://beta-wxapplogin.m.jd.com/jcap"),{getSId:"".concat(p,"/cgi-bin/wxapp/getsessionid"),fp:"".concat(p,"/cgi-bin/wxapp/fp"),refresh:"".concat(p,"/cgi-bin/wxapp/refresh"),check:"".concat(p,"/cgi-bin/wxapp/check")}}}; 
 			}); 
		define("util/language.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";module.exports={langMap:{zh:1,en:3,ru:5,es:6},lang:{1:{code_1:"验证成功",code_2:"验证失败，请重新验证",code_3:"操作过于频繁，请稍后再试",code_4:"服务异常，请重新验证",code_jsd:"拖动滑块填充拼图",code_jsd_err:"没有对齐，请再来一次",code_jsd_drag:"滑动验证中",code_5:"请按照图中轨迹滑动手指",code_6:"拖动滑块使图片角度为正",code_7:"请拖动滑块将图像还原",code_8:"拖动交换2个图块复原图片"}}}; 
 			}); 
		define("util/request.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.getDeviceInfo=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",t={capfp:e};return JSON.stringify(t)},exports.wxAjax=function(t){var a=t.url,o=t.method,r=void 0===o?"POST":o,c=t.data,i=void 0===c?{}:c,n=t.reportData,s=void 0===n?{}:n,d=t.header,p=t.callback,u=(new Date).getTime();wx.request({url:a,data:i,method:r,header:d||{"content-type":"application/x-www-form-urlencoded"},success:function(t){t=t.data||{},e(a.split("/jcap")[0],s,t,u),p(t)},fail:function(t){t=t.data||{},e(a.split("/jcap")[0],s,t,u),p({code:"30002",msg:"服务异常，请稍后再试"})}})};require("./util.js").getStorageSync;function e(e,t,a,o){try{wx.getNetworkType({success:function(r){var c=r.networkType,i={appID:"",uid:"",sid:t.sid,interfaceId:t.interfaceId,fp:t.fp,os:"m",netType:c,status:a&&a.code,callTime:(new Date).getTime()-o};wx.request({url:e+"/jcapmonitor/web_jcap_report",data:i})}})}catch(e){console.log("接口上报失败")}} 
 			}); 
		define("util/rsa.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var r=require("../@babel/runtime/helpers/typeof");!function(e,n){if("object"==("undefined"==typeof exports?"undefined":r(exports))&&"object"==("undefined"==typeof module?"undefined":r(module)))module.exports=n();else if("function"==typeof define&&define.amd)define([],n);else{var t=n();for(var o in t)("object"==("undefined"==typeof exports?"undefined":r(exports))?exports:e)[o]=t[o]}}(window,(function(){return function(e){var n={};function t(r){if(n[r])return n[r].exports;var o=n[r]={i:r,l:!1,exports:{}};return e[r].call(o.exports,o,o.exports,t),o.l=!0,o.exports}return t.m=e,t.c=n,t.d=function(r,e,n){t.o(r,e)||Object.defineProperty(r,e,{enumerable:!0,get:n})},t.r=function(r){"undefined"!=typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(r,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(r,"__esModule",{value:!0})},t.t=function(e,n){if(1&n&&(e=t(e)),8&n)return e;if(4&n&&"object"==r(e)&&e&&e.__esModule)return e;var o=Object.create(null);if(t.r(o),Object.defineProperty(o,"default",{enumerable:!0,value:e}),2&n&&"string"!=typeof e)for(var u in e)t.d(o,u,function(r){return e[r]}.bind(null,u));return o},t.n=function(r){var e=r&&r.__esModule?function(){return r.default}:function(){return r};return t.d(e,"a",e),e},t.o=function(r,e){return Object.prototype.hasOwnProperty.call(r,e)},t.p="",t(t.s=1)}([function(r,e,n){function t(r,e){var n,t=r.length,o=t>>2;0!=(3&t)&&++o,e?(n=new Array(o+1))[o]=t:n=new Array(o);for(var u=0;u<t;++u)n[u>>2]|=r.charCodeAt(u)<<((3&u)<<3);return n}function o(r){return 4294967295&r}function u(r,e,n,t,o,u,i){var a=i-25700;if(1==a>>>16){var c=a>>>12&7,d=a>>>8&7,l=a>>>4&7,h=7&a;return f(r,e,n,t,o,u)^(e>>>c^n<<d)+(r>>>l&63^n+e>>>(7-h>>>1)&63)}return f(r,e,n,t,o,u)}function f(r,e,n,t,o,u){var f=function(r,e){return r^e},i=function(r,e){return r<<e};return f(function(r,e){return r+e}(f(n>>>5,i(e,2)),f(function(r,e){return r>>>e}(e,3),i(n,4))),(r^e)+(u[f(3&t,o)]^n))}function i(r){if(/^[\x00-\x7f]*$captcha/.test(r))return r;for(var e=[],n=r.length,t=0,o=0;t<n;++t,++o){var u=r.charCodeAt(t);if(u<128)e[o]=r.charAt(t);else if(u<2048)e[o]=String.fromCharCode(192|u>>6,128|63&u);else{if(!(u<55296||u>57343)){if(t+1<n){var f=r.charCodeAt(t+1);if(u<56320&&56320<=f&&f<=57343){var i=65536+((1023&u)<<10|1023&f);e[o]=String.fromCharCode(240|i>>18&63,128|i>>12&63,128|i>>6&63,128|63&i),++t;continue}}throw new Error("Malformed string")}e[o]=String.fromCharCode(224|u>>12,128|u>>6&63,128|63&u)}}return e.join("")}Object.defineProperty(e,"__esModule",{value:!0}),e.getEncryptData=function(r){return function(r,e,n){return function(r){var e,n,t,o,u,f,i,a="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_".split("");for(n=t=0,o=r.length,f=(o-=u=o%3)/3<<2,u>0&&(f+=4),e=new Array(f);n<o;)i=r.charCodeAt(n++)<<16|r.charCodeAt(n++)<<8|r.charCodeAt(n++),e[t++]=a[i>>18]+a[i>>12&63]+a[i>>6&63]+a[63&i];return 1==u?(i=r.charCodeAt(n++),e[t++]=a[i>>2]+a[(3&i)<<4]):2==u&&(i=r.charCodeAt(n++)<<8|r.charCodeAt(n++),e[t++]=a[i>>10]+a[i>>4&63]+a[(15&i)<<2]),e.join("")}(function(r,e,n){return null==r||0===r.length?r:(r=i(r),e=i(e),function(r,e){for(var n=r.length,t=0;t<n;t++)r[t]=String.fromCharCode(255&r[t],r[t]>>>8&255,r[t]>>>16&255,r[t]>>>24&255);var o=r.join("");return o}(function(r,e,n){var t,f,i,a,c,d,l=r.length,h=l-1;for(f=r[h],i=0,d=0|Math.floor(6+52/l);d>0;--d){for(i=o(i+(1111471640+parseInt(function(r){var e,n,t,o,u,f,i,a,c,d,l=[-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,62,-1,-1,-1,63,52,53,54,55,56,57,58,59,60,61,-1,-1,-1,-1,-1,-1,-1,0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,-1,-1,-1,-1,-1,-1,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,-1,-1,-1,-1,-1];if(i=r.length,r=(r+=Array(5-i%4).join("=")).replace(/\-/g,"+").replace(/\_/g,"/"),/[^ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789\+\/\=]/.test(r))return"";for(c=i,(a="="==r.charAt(i-2)?1:"="==r.charAt(i-1)?2:0)>0&&(c-=4),c=3*(c>>2)+a,d=new Array(c),u=f=0;u<i&&-1!=(e=l[r.charCodeAt(u++)])&&-1!=(n=l[r.charCodeAt(u++)])&&(d[f++]=String.fromCharCode(e<<2|(48&n)>>4),-1!=(t=l[r.charCodeAt(u++)]))&&(d[f++]=String.fromCharCode((15&n)<<4|(60&t)>>2),-1!=(o=l[r.charCodeAt(u++)]));)d[f++]=String.fromCharCode((3&t)<<6|o);return d.join("")}("MTU0Mjk2NDEyOQ")))),a=i>>>2&3,c=0;c<h;++c)t=r[c+1],f=r[c]=o(r[c]+u(i,t,f,c,a,e,99992));t=r[0],f=r[h]=o(r[h]+u(i,t,f,h,a,e,99992))}return r}(t(r,!0),((f=t(e,!1)).length<4&&(f.length=4),f))));var f}(r,"E736B80A35290F193C2034A8021CC63B"))}(r)},e.captchaRandom=function(r){for(var e=["0","1","2","3","4","5","6","7","8","9","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z"],n="",t=0;t<r;t++){n+=e[Math.floor(35*Math.random())]}return n},e.complement=function(r,e){for(var n=r.toString().length;n<e;)r="0"+r,n++;return r}},function(r,e,n){r.exports=n(0)}])})); 
 			}); 
		define("util/util.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.getStorageSync=function(t,e){var o;try{o=wx.getStorageSync(t)}catch(t){console.log("getStorageSync失败",t)}return e?parseStrToObj(o):o},exports.setStorageSync=function(t,e){if(!e)return;try{wx.setStorageSync(t,e)}catch(t){console.log("setStorageSync失败",t)}},exports.toFixedFloat=function(t){return parseFloat(t.toFixed(2))}; 
 			}); 
		global.__wxAppCurrentFile__ = 'plugin-private://wx8568bdcce6406770/components/_base/capHeader/capHeader.js';global.__wxRouteBegin = true; 	define("components/_base/capHeader/capHeader.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";Component({properties:{},methods:{refreshTap:function(){this.triggerEvent("refreshTap")}}}); 
 			}); 	require("components/_base/capHeader/capHeader.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx8568bdcce6406770/components/_base/infoMask/infoMask.js';global.__wxRouteBegin = true; 	define("components/_base/infoMask/infoMask.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";Component({properties:{display:{type:Boolean,value:!1},type:{type:String,value:"success"},msg:{type:String,value:"验证成功"}}}); 
 			}); 	require("components/_base/infoMask/infoMask.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx8568bdcce6406770/components/_base/loadingLayer/loadingLayer.js';global.__wxRouteBegin = true; 	define("components/_base/loadingLayer/loadingLayer.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";Component({properties:{display:{type:Boolean,value:!1},msg:{type:String,value:"加载中"}}}); 
 			}); 	require("components/_base/loadingLayer/loadingLayer.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx8568bdcce6406770/components/popClickPic/popClickPic.js';global.__wxRouteBegin = true; 	define("components/popClickPic/popClickPic.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var s=require("../../util/language.js").lang;Component({properties:{language:{type:Number,value:1},option:{type:Object,value:{}}},data:{showMsg:!1,msg_type:"success",msg_msg:"验证成功",img_main:"",img_foot:"",signDisplay:!1,sign_x:"0",sign_y:"0",isChecking:!1,isReloading:!1},attached:function(){this._initPop(this.properties.option)},methods:{refreshTap:function(){var t=this,e=this;if(e.data.showMsg&&"success"===e.data.msg_type)return console.log("JCAP内部提示：验证成功刷新接口阻止重复点击 "),!1;this.data.isChecking||this.data.isReloading||(this.setData({isReloading:!0}),this.triggerEvent("_getRefresh",(function(i){0===i.code?e._initPop(i):(e.setData({showMsg:!0,msg_type:"error",msg_msg:i.msg||s[e.properties.language].code_4}),setTimeout((function(){t.setData({signDisplay:!1,showMsg:!1,isReloading:!1})}),1500))})))},popPicTap:function(t){if(!this.data.isChecking&&!this.data.isReloading){var e=this;wx.createSelectorQuery().in(this).select("#pop-main-pic").boundingClientRect((function(i){var a=t.detail.x-i.left,g=t.detail.y-i.top,o={ht:i.height,wt:i.width,x:a,y:g};e.setData({signDisplay:!0,sign_x:a-11+"px",sign_y:g-20+"px",isChecking:!0}),e.triggerEvent("_doCheck",{data:o,callback:function(t){e.setData({isChecking:!1}),0===t.code?t.tp&&2===t.tp?e._initPop(t):e.setData({showMsg:!0,msg_type:"success",msg_msg:t.msg||s[e.properties.language].code_1}):16803===t.code||16808===t.code?e.setData({showMsg:!0,msg_type:"error",msg_msg:t.msg||s[e.properties.language].code_2}):(e.setData({showMsg:!0,msg_type:"error",msg_msg:t.msg||s[e.properties.language].code_2}),e.refreshTap())}})})).exec()}},_initPop:function(s){var t=this;t.setData({signDisplay:!1});try{var e=s.img,i=JSON.parse(e);t.setData({img_main:i.b1,img_foot:i.b2,isReloading:!1},(function(){setTimeout((function(){t.setData({showMsg:!1})}),1e3)}))}catch(s){console.log("JCAP内部提示：转图片失败")}}}}); 
 			}); 	require("components/popClickPic/popClickPic.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx8568bdcce6406770/components/popClickSmart/popClickSmart.js';global.__wxRouteBegin = true; 	define("components/popClickSmart/popClickSmart.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var t=require("../../util/language.js").lang;Component({properties:{language:{type:Number,value:1},option:{type:Object,value:{}}},data:{showMsg:!1,msg_type:"success",msg_msg:"验证成功",img_main:"",img_foot:"",pointArr:[],isChecking:!1,isReloading:!1},attached:function(){this._initPop(this.properties.option)},methods:{refreshTap:function(){var e=this,i=this;if(i.data.showMsg&&"success"===i.data.msg_type)return console.log("JCAP内部提示：验证成功刷新接口阻止重复点击 "),!1;this.data.isChecking||this.data.isReloading||(this.setData({pointArr:[],isReloading:!0}),this.triggerEvent("_getRefresh",(function(s){0===s.code?i._initPop(s):(i.setData({showMsg:!0,msg_type:"error",msg_msg:s.msg||t[i.properties.language].code_4}),setTimeout((function(){e.setData({showMsg:!1,isReloading:!1})}),1500))})))},popPicTap:function(t){if(!this.data.isChecking&&!this.data.isReloading){var e=this;wx.createSelectorQuery().in(this).select("#pop-main-pic").boundingClientRect((function(i){var s=t.detail.x-i.left,a=t.detail.y-i.top;e.data.pointArr.push({x:s,y:a,posTop:a-29,posLeft:s-13.5}),e.setData({pointArr:e.data.pointArr})})).exec()}},cancleTap:function(t){if(!this.data.isChecking&&!this.data.isReloading){var e=t.currentTarget.id,i=this.data.pointArr.length-e;this.data.pointArr.splice(e,i),this.setData({pointArr:this.data.pointArr})}},submit:function(){var e=this;wx.createSelectorQuery().in(this).select("#pop-main-pic").boundingClientRect((function(i){var s={ht:i.height,wt:i.width,list:e.data.pointArr.map((function(t){return{x:t.x,y:t.y}}))};e.setData({isChecking:!0}),e.triggerEvent("_doCheck",{data:s,callback:function(i){e.setData({isChecking:!1}),0===i.code?i.tp&&22===i.tp?e._initPop(i):e.setData({showMsg:!0,msg_type:"success",msg_msg:i.msg||t[e.properties.language].code_1}):16803===i.code||16808===i.code?e.setData({showMsg:!0,msg_type:"error",msg_msg:i.msg||t[e.properties.language].code_2}):(e.setData({showMsg:!0,msg_type:"error",msg_msg:i.msg||t[e.properties.language].code_2}),e.refreshTap())}})})).exec()},_initPop:function(t){var e=this;try{var i=t.img,s=JSON.parse(i);e.setData({img_main:s.b1,img_foot:s.tip,isReloading:!1,pointArr:[]},(function(){setTimeout((function(){e.setData({showMsg:!1})}),1e3)}))}catch(t){console.log("JCAP内部提示：转图片失败")}}}}); 
 			}); 	require("components/popClickSmart/popClickSmart.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx8568bdcce6406770/components/popJigsaw/popJigsaw.js';global.__wxRouteBegin = true; 	define("components/popJigsaw/popJigsaw.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var t,e=require("../../@babel/runtime/helpers/defineProperty"),s=require("../../util/util.js"),i=require("../../util/language.js").lang,a="../../img/right-black.png",o="../../img/touch-error.png";Component({properties:{language:{type:Number,value:1},option:{type:Object,value:{}}},data:(t={showMsg:!1,msg_type:"success",msg_msg:"验证成功",code_jsd:"",img_b1:"",img_b2:"",img_foot:"",posLeft:0,xyList:[]},e(t,"img_foot",a),e(t,"moveX",0),e(t,"moveY",0),e(t,"lastTime",0),e(t,"bgColor","#deeeff"),e(t,"isChecking",!1),e(t,"isReloading",!1),t),attached:function(){this._initPop(this.properties.option),this.setData({code_jsd:i[this.properties.language].code_jsd})},methods:{_initPop:function(){var t=this;try{var e=this.properties.option.img,s=JSON.parse(e);this.setData({img_b1:s.b1,img_b2:s.b2,isReloading:!1},(function(){setTimeout((function(){t.setData({showMsg:!1})}),1e3)}))}catch(t){console.log("JCAP内部提示：转图片失败")}},loadImg:function(){var t=this,e=wx.createSelectorQuery().in(this);e.select(".captcha-bg").boundingClientRect((function(e){t.data.wt=e.width,t.data.ht=e.height})).exec(),e.select(".pop-pic").boundingClientRect((function(e){t.data.mw=e.width})).exec(),e.select(".pop-foot-pic").boundingClientRect((function(e){t.data.bw=e.width})).exec(),e.select(".footer").boundingClientRect((function(e){t.data.sw=e.width})).exec(),this.setData({bili:(this.data.sw-this.data.bw)/(this.data.wt-this.data.mw),mw:this.data.mw})},dragMove:function(t){if(!this.data.isChecking&&!this.data.isReloading){var e=t.touches[0],i=Date.now(),a=this.data,o=a.moveX,g=a.moveY,n=a.lastTime,d=(0,s.toFixedFloat)(e.clientX-o),h=(0,s.toFixedFloat)(e.clientY-g);d>=0&&d<this.data.wt-this.data.bw?(this.data.xyList.push([d,h,i-n]),this.setData({posLeft:d/this.data.bili}),this.data.lastTime=i):d<0?this.setData({posLeft:0}):d>=this.data.wt-this.data.bw&&this.setData({posLeft:this.data.sw-this.data.mw})}},dragStart:function(t){this.data.isChecking||this.data.isReloading||(this.data.xyList.push([0,0,0]),this.data.moveX=t.touches[0].clientX,this.data.moveY=t.touches[0].clientY,this.data.lastTime=Date.now(),this.setData({img_foot:"../../img/right-white-move.png",code_jsd:i[this.properties.language].code_jsd_drag}))},dragend:function(t){this.data.isChecking||this.data.isReloading||this.submit()},refreshTap:function(){var t=this;if(this.data.showMsg&&"success"===this.data.msg_type)return console.log("JCAP内部提示：验证成功刷新接口阻止重复点击 "),!1;this.data.isChecking||this.data.isReloading||(this.setData({xyList:[],isReloading:!0}),this.triggerEvent("_getRefresh",(function(e){0===e.code?t._initPop(e):(t.setData({showMsg:!0,msg_type:"error",msg_msg:e.msg||i[t.properties.language].code_4}),setTimeout((function(){t.setData({showMsg:!1,isReloading:!1})}),1500))})))},submit:function(){var t=this;this.setData({isChecking:!0});var e={ht:this.data.ht,wt:this.data.wt,mw:this.data.mw,bw:this.data.bw,sw:this.data.sw,list:this.data.xyList};this.triggerEvent("_doCheck",{data:e,callback:function(e){t.setData({isChecking:!1}),0===e.code?e.tp&&4===e.tp?t._initPop(e):t.setData({showMsg:!0,msg_type:"success",msg_msg:e.msg||i[t.properties.language].code_1}):16803===e.code||16808===e.code?t.setData({img_foot:o,showMsg:!0,msg_type:"error",msg_msg:e.msg||i[t.properties.language].code_2}):(t.setData({img_foot:o,showMsg:!0,code_jsd:i[t.properties.language].code_jsd_err,msg_type:"error",bgColor:"#ffebeb",msg_msg:e.msg||i[t.properties.language].code_2}),t.refreshTap()),t.data.xyList=[],setTimeout((function(){t.setData({bgColor:"#deeeff",img_foot:a,posLeft:0,code_jsd:i[t.properties.language].code_jsd})}),800)}})}}}); 
 			}); 	require("components/popJigsaw/popJigsaw.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx8568bdcce6406770/components/popPuzzle/popPuzzle.js';global.__wxRouteBegin = true; 	define("components/popPuzzle/popPuzzle.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var t=require("../../util/util.js"),a=require("../../util/language.js").lang,i={originX:0,originY:0,originPX:0,originPY:0,touchX:0,touchY:0,typeArr:[],enableMoveX:0,enableMoveY:0};Component({properties:{language:{type:Number,value:1},option:{type:Object,value:{}}},data:{showMsg:!1,msg_type:"success",msg_msg:"验证成功",img_main:"",imgPoints:[],WIDTH:0,HEIGHT:0,width:0,height:0,status:!1,currentX:0,currentY:0,currentPX:0,currentPY:0,oldVal:{},newVal:{},lastTime:0,swapList:[],trackList:[],code_8:"拖动交换2个图块复原图片",isChecking:!1,isReloading:!1},attached:function(){this._initPop(this.properties.option),this._initPuzzle(),this._initTypeArr(),this.setData({code_8:a[this.properties.language].code_8})},methods:{_initPop:function(t){var a=this;try{var i=t.img,s=JSON.parse(i);a.setData({img_main:s.b1,isReloading:!1},(function(){setTimeout((function(){a.setData({showMsg:!1})}),1e3)}))}catch(t){console.log("JCAP内部提示：转图片失败")}},_initPuzzle:function(){var t=this;wx.createSelectorQuery().in(this).select(".body").boundingClientRect((function(a){t.setData({WIDTH:a.width,HEIGHT:a.width/2,width:a.width/4,height:a.width/4,bl:a.left,bt:a.top})})).exec()},_initTypeArr:function(){for(var t=[],a=0,s=0;s<2;s++){t[s]=[];for(var e=0;e<4;e++)t[s].push({x:e,y:s,px:e,py:s,count:a}),a++}i.typeArr=t,this.setData({imgPoints:t,trackList:[]})},onTouchStart:function(t){if(!this.data.isChecking&&!this.data.isReloading){var a=parseInt((t.touches[0].pageX-this.data.bl)/this.data.width),s=parseInt((t.touches[0].pageY-this.data.bt)/this.data.height);this.data.lastTime=Date.now(),this.data.oldVal=i.typeArr[s][a],this.setData({status:!0,currentX:this.data.oldVal.x*this.data.width,currentY:this.data.oldVal.y*this.data.height,currentPX:this.data.oldVal.px,currentPY:this.data.oldVal.py}),i.originX=this.data.currentX,i.originY=this.data.currentY,i.touchX=t.touches[0].pageX,i.touchY=t.touches[0].pageY,i.originPX=JSON.parse(JSON.stringify(this.data.oldVal.px)),i.originPY=JSON.parse(JSON.stringify(this.data.oldVal.py))}},onTouchMove:function(a){if(!this.data.isChecking&&!this.data.isReloading&&!(a.touches[0].pageX<this.data.bl||a.touches[0].pageX>this.data.bl+this.data.WIDTH||a.touches[0].pageY<this.data.bt||a.touches[0].pageY>this.data.bt+this.data.HEIGHT)){var s=parseInt((a.touches[0].pageX-this.data.bl)/this.data.width),e=parseInt((a.touches[0].pageY-this.data.bt)/this.data.height),n=a.touches[0].pageX,o=a.touches[0].pageY,h=n-i.touchX,r=o-i.touchY,d=Date.now()-this.data.lastTime;this.data.lastTime=Date.now(),this.data.trackList.push([(0,t.toFixedFloat)(a.touches[0].pageX),(0,t.toFixedFloat)(a.touches[0].pageY),d]),this.data.newVal=i.typeArr[e][s],this.data.oldVal.px=JSON.parse(JSON.stringify(this.data.newVal.px)),this.data.oldVal.py=JSON.parse(JSON.stringify(this.data.newVal.py)),JSON.stringify(this.data.oldVal)===JSON.stringify(this.data.newVal)&&(this.data.oldVal.px=JSON.parse(JSON.stringify(i.originPX)),this.data.oldVal.py=JSON.parse(JSON.stringify(i.originPY))),i.originX+h<3*this.data.width+1&&i.originX+h>-1&&(i.enableMoveX=i.originX+h),i.originX+h>=3*this.data.width+1&&(i.enableMoveX=3*this.data.width+1),i.originX+h<=-1&&(i.enableMoveX=-1),i.originY+r<this.data.height+1&&i.originY+r>-1&&(i.enableMoveY=i.originY+r),i.originY+r>=this.data.height+1&&(i.enableMoveY=this.data.height+1),i.originY+r<=-1&&(i.enableMoveY=-1),this.setData({imgPoints:i.typeArr,status:!0,currentX:i.enableMoveX,currentY:i.enableMoveY,oldVal:this.data.oldVal,newVal:this.data.newVal})}},onTouchEnd:function(t){this.data.isChecking||this.data.isReloading||("{}"!==JSON.stringify(this.data.newVal)?(this.data.newVal.px=JSON.parse(JSON.stringify(i.originPX)),this.data.newVal.py=JSON.parse(JSON.stringify(i.originPY)),this.setData({imgPoints:i.typeArr,status:!1,currentX:0,currentY:0}),JSON.stringify(this.data.oldVal)!==JSON.stringify(this.data.newVal)?(this.data.swapList=[this.data.oldVal.count+1,this.data.newVal.count+1],this.setData({isChecking:!0,oldVal:{},newVal:{}}),this.sendData()):this.setData({oldVal:{},newVal:{},trackList:[]})):this.setData({status:!1,oldVal:{},newVal:{},trackList:[]}))},refreshTap:function(){var t=this,i=this;if(i.data.showMsg&&"success"===i.data.msg_type)return console.log("JCAP内部提示：验证成功刷新接口阻止重复点击 "),!1;this.data.isChecking||this.data.isReloading||(this.setData({isReloading:!0}),this.triggerEvent("_getRefresh",(function(s){0===s.code?i._initPop(s):(i.setData({showMsg:!0,msg_type:"error",msg_msg:s.msg||a[i.properties.language].code_4}),setTimeout((function(){t.setData({showMsg:!1,isReloading:!1})}),1500))})))},sendData:function(){var t=this,i={ht:this.data.HEIGHT,wt:this.data.WIDTH,sw:this.data.swapList,track:this.data.trackList};this.triggerEvent("_doCheck",{data:i,callback:function(i){t.setData({isChecking:!1}),0===i.code?i.tp&&25===i.tp?t._initPop(i):t.setData({showMsg:!0,msg_type:"success",msg_msg:i.msg||a[t.properties.language].code_1}):16803===i.code||16808===i.code?t.setData({showMsg:!0,msg_type:"error",msg_msg:i.msg||a[t.properties.language].code_2}):(t.setData({showMsg:!0,msg_type:"error",msg_msg:i.msg||a[t.properties.language].code_2}),t.refreshTap()),t._initTypeArr()}})}}}); 
 			}); 	require("components/popPuzzle/popPuzzle.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx8568bdcce6406770/components/rotateImg/rotateImg.js';global.__wxRouteBegin = true; 	define("components/rotateImg/rotateImg.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var t,a=require("../../@babel/runtime/helpers/defineProperty"),s=require("../../util/util.js"),i=require("../../util/language.js").lang,e="../../img/right-black.png",o="../../img/touch-error.png";Component({properties:{language:{type:Number,value:1},option:{type:Object,value:{}}},data:(t={showMsg:!1,msg_type:"success",msg_msg:"验证成功",img_b1:"",img_foot:"",posLeft:0,trackList:[],xyList:[]},a(t,"img_foot",e),a(t,"moveX",0),a(t,"moveY",0),a(t,"lastTime",0),a(t,"angle",0),a(t,"code_6","拖动滑块使图片角度为正"),a(t,"isChecking",!1),a(t,"isReloading",!1),t),attached:function(){this._initPop(),this.setData({code_6:i[this.properties.language].code_6})},methods:{_initPop:function(){var t=this;try{var a=this.properties.option.img,s=JSON.parse(a);this.setData({img_b1:s.b1,isReloading:!1,img_foot:e,posLeft:0,angle:0,trackList:[],xyList:[]},(function(){setTimeout((function(){t.setData({showMsg:!1})}),1500)}))}catch(t){console.log("JCAP内部提示：转图片失败")}},loadImg:function(){var t=this,a=wx.createSelectorQuery().in(this);a.select(".pop-foot-pic").boundingClientRect((function(a){t.data.bw=a.width,t.data.bl=a.left,t.data.bt=a.top})).exec(),a.select(".footer").boundingClientRect((function(a){t.data.sw=a.width})).exec()},dragStart:function(t){this.data.isChecking||this.data.isReloading||(this.data.moveX=t.touches[0].clientX,this.data.moveY=t.touches[0].clientY,this.data.lastTime=Date.now(),this.setData({img_foot:"../../img/right-white-move.png"}),this.data.trackList.push([(0,s.toFixedFloat)(this.data.moveX),(0,s.toFixedFloat)(this.data.moveY),0]),this.data.xyList.push([(0,s.toFixedFloat)(this.data.bl),(0,s.toFixedFloat)(this.data.bt),0]))},dragMove:function(t){if(!this.data.isChecking&&!this.data.isReloading){var a=t.touches[0],i=Date.now()-this.data.lastTime,e=this.data,o=e.moveX,h=(e.moveY,e.lastTime,(0,s.toFixedFloat)(a.clientX-o));h>=0&&h<this.data.sw-this.data.bw?(this.data.trackList.push([(0,s.toFixedFloat)(a.clientX),(0,s.toFixedFloat)(a.clientY),i]),this.data.xyList.push([(0,s.toFixedFloat)(this.data.bl+h),(0,s.toFixedFloat)(this.data.bt),i]),this.setData({posLeft:h,angle:this.data.posLeft/(this.data.sw-this.data.bw)*360}),this.data.lastTime=Date.now()):h<0?this.setData({posLeft:0,angle:0}):h>=this.data.sw-this.data.bw&&this.setData({posLeft:this.data.sw-this.data.bw,angle:360})}},dragEnd:function(t){this.data.isChecking||this.data.isReloading||(this.data.trackList.length>=2?(this.setData({isChecking:!0}),this.submit()):(this.data.trackList=[],this.data.xyList=[],this.setData({img_foot:e})))},refreshTap:function(){var t=this;if(this.data.showMsg&&"success"===this.data.msg_type)return console.log("JCAP内部提示：验证成功刷新接口阻止重复点击 "),!1;this.data.isChecking||this.data.isReloading||(this.setData({trackList:[],xyList:[],angle:0,isReloading:!0}),this.triggerEvent("_getRefresh",(function(a){0===a.code?t._initPop():(t.setData({showMsg:!0,msg_type:"error",msg_msg:a.msg||i[that.properties.language].code_4}),setTimeout((function(){t.setData({showMsg:!1,img_foot:e,posLeft:0,isReloading:!1})}),1500))})))},submit:function(){var t=this,a={bw:this.data.bw,sw:this.data.sw,track:this.data.trackList,list:this.data.xyList};this.triggerEvent("_doCheck",{data:a,callback:function(a){t.setData({isChecking:!1}),0===a.code?a.tp&&26===a.tp?t._initPop():t.setData({showMsg:!0,msg_type:"success",msg_msg:a.msg||i[t.properties.language].code_1}):16803===a.code||16808===a.code?t.setData({img_foot:o,showMsg:!0,msg_type:"error",msg_msg:a.msg||i[t.properties.language].code_2}):(t.setData({img_foot:o,showMsg:!0,msg_type:"error",msg_msg:a.msg||i[t.properties.language].code_2}),t.refreshTap())}})}}}); 
 			}); 	require("components/rotateImg/rotateImg.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx8568bdcce6406770/components/rotateImgBack/rotateImgBack.js';global.__wxRouteBegin = true; 	define("components/rotateImgBack/rotateImgBack.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var t,i=require("../../@babel/runtime/helpers/defineProperty"),a=require("../../util/util.js"),e=require("../../util/language.js").lang,s="../../img/right-black.png",o="../../img/touch-error.png";Component({properties:{language:{type:Number,value:1},option:{type:Object,value:{}}},data:(t={showMsg:!1,msg_type:"success",msg_msg:"验证成功",img_b1:"",imgback_b2:"",imgWidth:0,imgHeight:0,imgBackWidth:0,img_foot:"",posLeft:0,trackList:[],xyList:[]},i(t,"img_foot",s),i(t,"moveX",0),i(t,"moveY",0),i(t,"lastTime",0),i(t,"angle",0),i(t,"code_7","请拖动滑块将图像还原"),i(t,"isChecking",!1),i(t,"isReloading",!1),t),attached:function(){this._initPop(),this.setData({code_7:e[this.properties.language].code_7})},methods:{_initPop:function(){var t=this;try{var i=this.properties.option.img,a=JSON.parse(i);this.setData({img_b1:a.b1,imgback_b2:a.b2,isReloading:!1,img_foot:s,posLeft:0,angle:0,trackList:[],xyList:[]},(function(){setTimeout((function(){t.setData({showMsg:!1})}),1500)}))}catch(t){console.log("JCAP内部提示：转图片失败")}},toFixedInt:function(t){return parseFloat(t.toFixed(0))},loadImg:function(){var t=this,i=wx.createSelectorQuery().in(this);i.select(".pop-foot-pic").boundingClientRect((function(i){t.data.bw=i.width,t.data.bl=i.left,t.data.bt=i.top})).exec(),i.select(".footer").boundingClientRect((function(i){t.data.sw=i.width})).exec()},getBackImgInfo:function(t){this.data.imgBackWidth=t.detail.width},resizeView:function(t){var i=this;wx.createSelectorQuery().in(this).select(".body-rotate-back").boundingClientRect((function(a){i.setData({imgWidth:i.toFixedInt(a.width*t.detail.width/i.data.imgBackWidth),imgHeight:i.toFixedInt(a.width*t.detail.height/i.data.imgBackWidth)})})).exec()},dragStart:function(t){this.data.isChecking||this.data.isReloading||(this.data.moveX=t.touches[0].clientX,this.data.moveY=t.touches[0].clientY,this.data.lastTime=Date.now(),this.setData({img_foot:"../../img/right-white-move.png"}),this.data.trackList.push([(0,a.toFixedFloat)(this.data.moveX),(0,a.toFixedFloat)(this.data.moveY),0]),this.data.xyList.push([(0,a.toFixedFloat)(this.data.bl),(0,a.toFixedFloat)(this.data.bt),0]))},dragMove:function(t){if(!this.data.isChecking&&!this.data.isReloading){var i=t.touches[0],e=Date.now()-this.data.lastTime,s=this.data,o=s.moveX,h=(s.moveY,s.lastTime,(0,a.toFixedFloat)(i.clientX-o));h>=0&&h<this.data.sw-this.data.bw?(this.data.trackList.push([(0,a.toFixedFloat)(i.clientX),(0,a.toFixedFloat)(i.clientY),e]),this.data.xyList.push([(0,a.toFixedFloat)(this.data.bl+h),(0,a.toFixedFloat)(this.data.bt),e]),this.setData({posLeft:h,angle:this.data.posLeft/(this.data.sw-this.data.bw)*360}),this.data.lastTime=Date.now()):h<0?this.setData({posLeft:0,angle:0}):h>=this.data.sw-this.data.bw&&this.setData({posLeft:this.data.sw-this.data.bw,angle:360})}},dragEnd:function(t){this.data.isChecking||this.data.isReloading||(this.data.trackList.length>=2?(this.setData({isChecking:!0}),this.submit()):(this.data.trackList=[],this.data.xyList=[],this.setData({img_foot:s})))},refreshTap:function(){var t=this;if(this.data.showMsg&&"success"===this.data.msg_type)return console.log("JCAP内部提示：验证成功刷新接口阻止重复点击 "),!1;this.data.isChecking||this.data.isReloading||(this.setData({trackList:[],xyList:[],angle:0,isReloading:!0}),this.triggerEvent("_getRefresh",(function(i){0===i.code?t._initPop():(t.setData({showMsg:!0,msg_type:"error",msg_msg:i.msg||e[t.properties.language].code_4}),setTimeout((function(){t.setData({showMsg:!1,img_foot:s,posLeft:0,isReloading:!1})}),1500))})))},submit:function(){var t=this,i={bw:this.data.bw,sw:this.data.sw,track:this.data.trackList,list:this.data.xyList};this.triggerEvent("_doCheck",{data:i,callback:function(i){t.setData({isChecking:!1}),0===i.code?i.tp&&27===i.tp?t._initPop():t.setData({showMsg:!0,msg_type:"success",msg_msg:i.msg||e[t.properties.language].code_1}):16803===i.code||16808===i.code?t.setData({img_foot:o,showMsg:!0,msg_type:"error",msg_msg:i.msg||e[t.properties.language].code_2}):(t.setData({img_foot:o,showMsg:!0,msg_type:"error",msg_msg:i.msg||e[t.properties.language].code_2}),t.refreshTap())}})}}}); 
 			}); 	require("components/rotateImgBack/rotateImgBack.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx8568bdcce6406770/components/simpleDefault/simpleDefault.js';global.__wxRouteBegin = true; 	define("components/simpleDefault/simpleDefault.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var t=require("../../util/language.js").lang;Component({properties:{language:{type:Number,value:1},option:{type:Object,value:{}}},data:{},attached:function(){this._initPop(this.properties.option)},methods:{refreshTap:function(){var t=this;this.triggerEvent("_getRefresh",(function(e){t._initPop(e)}))},_initPop:function(e){var i=this;i.triggerEvent("_doCheck",{data:"",callback:function(e){0===e.code?e.tp&&9===e.tp&&i._initPop(e):wx.showToast({title:e.msg||t[i.properties.language].code_2,icon:"none"})}})}}}); 
 			}); 	require("components/simpleDefault/simpleDefault.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx8568bdcce6406770/components/slidingTrack/slidingTrack.js';global.__wxRouteBegin = true; 	define("components/slidingTrack/slidingTrack.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var t=require("../../@babel/runtime/helpers/toConsumableArray"),a=require("../../util/util.js"),e=require("../../util/language.js").lang,s=null;Component({properties:{language:{type:Number,value:1},option:{type:Object,value:{}}},data:{showMsg:!1,msg_type:"success",msg_msg:"验证成功",img_main:"",canvasw:600,canvash:600,xyList:[],arrz:[],paintList:[],lastTime:0,isChecking:!1,isReloading:!1,code_5:"请按照图中轨迹滑动手指"},attached:function(){this.createCanvas(),this._initPop(this.properties.option),this.setData({code_5:e[this.properties.language].code_5})},methods:{createCanvas:function(){s=wx.createCanvasContext("canvas",this)},imageLoad:function(){var t=this;wx.createSelectorQuery().in(this).select("#pop-main-pic").boundingClientRect((function(a){t.setData({canvasw:a.width-0,canvash:a.height})})).exec()},canvasStart:function(t){this.data.showMsg||this.data.isChecking||this.data.isReloading||(this.data.arrz.push(0),this.data.lastTime=(new Date).getTime(),this.drawLine(t),this.paint(t))},canvasMove:function(t){this.data.showMsg||this.data.isChecking||this.data.isReloading||(this.data.paintList.length>400?this.canvasEnd(t):(this.data.arrz.push(1),this.drawLine(t),this.paint(t)))},canvasEnd:function(a){if(!(this.data.showMsg||this.data.isChecking||this.data.isReloading)){this.setData({isChecking:!0});var i=this;wx.createSelectorQuery().in(this).select("#pop-main-pic").boundingClientRect((function(n){var o=a.changedTouches[0].x-n.left,h=a.changedTouches[0].y-n.top,c={ht:n.height,wt:n.width,x:o,y:h,list:t(i.data.xyList)};i.data.xyList=[],i.data.arrz=[],i.data.paintList=[],s.clearRect(0,0,i.data.canvasw,i.data.canvash),s.draw(!0),i.triggerEvent("_doCheck",{data:c,callback:function(t){i.setData({isChecking:!1}),0===t.code?t.tp&&3===t.tp?i._initPop(t):i.setData({showMsg:!0,msg_type:"success",msg_msg:t.msg||e[i.properties.language].code_1}):16803===t.code||16808===t.code?i.setData({showMsg:!0,msg_type:"error",msg_msg:t.msg||e[i.properties.language].code_2}):(i.setData({showMsg:!0,msg_type:"error",msg_msg:t.msg||e[i.properties.language].code_2}),i.refreshTap())}})})).exec()}},drawLine:function(t){var e=(0,a.toFixedFloat)(t.changedTouches[0].x),s=(0,a.toFixedFloat)(t.changedTouches[0].y);this.data.xyList.push([e,s,(new Date).getTime()-this.data.lastTime]),this.data.lastTime=(new Date).getTime()},paint:function(t){var e=(0,a.toFixedFloat)(t.changedTouches[0].x),i=(0,a.toFixedFloat)(t.changedTouches[0].y);this.data.paintList.push({x:e,y:i});for(var n=0;n<this.data.paintList.length;n++)0==this.data.arrz[n]?s.moveTo(this.data.paintList[n].x,this.data.paintList[n].y):s.lineTo(this.data.paintList[n].x,this.data.paintList[n].y);s.clearRect(0,0,this.data.canvasw,this.data.canvash),s.setStrokeStyle("#8cd941"),s.setLineWidth(6),s.setLineCap("round"),s.setLineJoin("round"),s.stroke(),s.draw(!1)},refreshTap:function(){var t=this,a=this;if(a.data.showMsg&&"success"===a.data.msg_type)return console.log("JCAP内部提示：验证成功刷新接口阻止重复点击 "),!1;this.data.isChecking||this.data.isReloading||(this.setData({isReloading:!0}),this.triggerEvent("_getRefresh",(function(s){0===s.code?a._initPop(s):(a.setData({showMsg:!0,msg_type:"error",msg_msg:s.msg||e[a.properties.language].code_4}),setTimeout((function(){t.setData({showMsg:!1,isReloading:!1})}),1500))})))},_initPop:function(t){var a=this;try{var e=t.img,s=JSON.parse(e);a.setData({img_main:s.b1,isReloading:!1},(function(){setTimeout((function(){a.setData({showMsg:!1})}),1e3)}))}catch(t){console.log("JCAP内部提示：转图片失败")}}}}); 
 			}); 	require("components/slidingTrack/slidingTrack.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx8568bdcce6406770/page/index.js';global.__wxRouteBegin = true; 	define("page/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var t=require("../util/request.js"),a=t.wxAjax,e=t.getDeviceInfo,i=require("../util/config.js").api,n=(require("../util/cipher_wx.js").cipher,require("../util/rsa.js")),s=n.getEncryptData,r=n.captchaRandom,o=n.complement;Component({behaviors:["wx://component-export"],export:function(){var t=this;return{init:function(){!function n(){var c=t.data.sessionId,p=t.data.language,d=Date.parse(new Date),l={sid:c,interfaceId:268435458,interfaceName:"fp"},g={client:"wxapp",si:c,ct:s(r(d%19)+o(c.length,4)+c+e(t.data.fp)+d),version:1,lang:p};a({url:i(t.data.nev).fp,data:g,reportData:l,callback:function(a){t.triggerEvent(t.data.istaro?"onjcapload":"onJcapLoad",a),a.st&&""!=a.st&&t.setData({st:a.st}),0===a.code?t.setData({need_jd_captcha:!0,popDisplay:!0,ifAgain:!0,fp:a.fp,firstTP:a.tp,cur_tp:a.tp,fp_data:a}):16802!==a.code&&502!==a.code||!t.data.ifAgain?t.setData({ifAgain:!1},(function(){wx.showToast({title:a.msg||lang[t.data.language].code_2,icon:"none"}),t.triggerEvent(t.data.istaro?"onfailure":"onFailure",a),console.log("JCAP内部提示：获取验证码信息错误")})):t.setData({ifAgain:!1},(function(){n()}))}})}()},test:function(){console.log(this,"test")}}},properties:{nev:{type:String,value:"master"},istaro:{type:Boolean,value:!1},sessionId:{type:String,value:""},language:{type:Number,value:1},display:{type:String,value:"embed"}},data:{need_jd_captcha:!1,st:"",fp:"",firstTP:9,cur_tp:9,isLoading:!1,ifAgain:!0,popDisplay:!1,fp_data:{}},methods:{_hideCaptchaClick:function(){this.triggerEvent(this.properties.istaro?"onjcapcancel":"onJcapCancel"),this.setData({popDisplay:!1})},_getRefresh:function(t){var e=this;if(e.data.isLoading)return console.log("JCAP内部提示：刷新接口阻止重复点击 "),!1;e.setData({isLoading:!0});var n=t.detail,o=e.properties.sessionId,c=e.properties.language,p={sid:o,interfaceId:268435459,interfaceName:"refresh"},d={client:"wxapp",si:o,se:s(JSON.stringify({nonce:r(16),token:e.data.st,sid:o})),version:1,lang:c};a({url:i(e.properties.nev).refresh,data:d,reportData:p,callback:function(a){e.setData({isLoading:!1}),a.st&&""!=a.st&&e.setData({st:a.st}),0===a.code?e.setData({ifAgain:!0,fp_data:a,cur_tp:a.tp},(function(){n(a)})):16802!==a.code&&502!==a.code||!e.data.ifAgain?e.setData({ifAgain:!1},(function(){n(a),e.triggerEvent(e.properties.istaro?"onfailure":"onFailure",a),console.log("JCAP内部提示：刷新时错误")})):e.setData({ifAgain:!1},(function(){e._getRefresh(t)}))}})},_doCheck:function(t){var n=this;if(n.data.isLoading)return console.log("JCAP内部提示：校验接口阻止重复点击 "),!1;n.setData({isLoading:!0});var c=t.detail.data;"string"!=typeof c&&(c=JSON.stringify(c)),c=encodeURI(c);var p=t.detail.callback,d=n.properties.sessionId,l=n.properties.language,g=Date.parse(new Date),f={sid:d,interfaceId:268435460,interfaceName:"check"},u={client:"wxapp",si:d,tk:s(g+o(d.length,4)+d+o(n.data.st.length,4)+n.data.st+o(c.length,6)+c+JSON.stringify({})+r(g%41)),ct:s(r(g%19)+o(d.length,4)+d+e(n.data.fp)+g),version:1,lang:l};a({url:i(n.properties.nev).check,data:u,reportData:f,callback:function(t){if(n.setData({isLoading:!1}),t.st&&""!=t.st&&n.setData({st:t.st}),0===t.code)if(t.tp)n.setData({popDisplay:!0,cur_tp:t.tp,fp_data:t},(function(){p(t)}));else{p(t);var a=9===n.data.cur_tp?0:1500;setTimeout((function(){n.setData({need_jd_captcha:!1},(function(){n.triggerEvent(n.properties.istaro?"onsuccess":"onSuccess",t)}))}),a)}else p(t),9===n.data.cur_tp&&n.setData({need_jd_captcha:!1}),n.triggerEvent(n.properties.istaro?"onfailure":"onFailure",t),console.log("JCAP内部提示：验证时错误")}})}}}); 
 			}); 	require("page/index.js");
 	
			;global.publishDomainComponents({"plugin://wx8568bdcce6406770/jcap":"plugin-private://wx8568bdcce6406770/page/index",});
				module.exports = function() {
		return require('index.js')
	}
			});
	requirePlugin("plugin://wx8568bdcce6406770");
	var __wxAppConsole__ = console;definePlugin("plugin://wxf3f436ba9bd4be7b", function(define, require, module, exports, global, wx, App, Page, Component, Behavior, getApp, getCurrentPages, console, requireMiniProgram) {            var __vd_version_info__=__vd_version_info__||{};            if (typeof console === 'undefined') {console=__wxAppConsole__; };			
			/*v0.5vv_20200413_syb_scopedata*/global.__wcc_version__='v0.5vv_20200413_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx_wxf3f436ba9bd4be7b=function(path,global){
if(typeof global === 'undefined') global={};if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
function _(a,b){if(typeof(b)!='undefined')a.children.push(b);}
function _v(k){if(typeof(k)!='undefined')return {tag:'virtual','wxKey':k,children:[]};return {tag:'virtual',children:[]};}
function _n(tag){$gwxc++;if($gwxc>=16000){throw 'Dom limit exceeded, please check if there\'s any mistake you\'ve made.'};return {tag:'wx-'+tag,attr:{},children:[],n:[],raw:{},generics:{}}}
function _p(a,b){b&&a.properities.push(b);}
function _s(scope,env,key){return typeof(scope[key])!='undefined'?scope[key]:env[key]}
function _wp(m){console.warn("WXMLRT_$gwx_wxf3f436ba9bd4be7b:"+m)}
function _wl(tname,prefix){_wp(prefix+':-1:-1:-1: Template `' + tname + '` is being called recursively, will be stop.')}
$gwn=console.warn;
$gwl=console.log;
function $gwh()
{
function x()
{
}
x.prototype = 
{
hn: function( obj, all )
{
if( typeof(obj) == 'object' )
{
var cnt=0;
var any1=false,any2=false;
for(var x in obj)
{
any1=any1|x==='__value__';
any2=any2|x==='__wxspec__';
cnt++;
if(cnt>2)break;
}
return cnt == 2 && any1 && any2 && ( all || obj.__wxspec__ !== 'm' || this.hn(obj.__value__) === 'h' ) ? "h" : "n";
}
return "n";
},
nh: function( obj, special )
{
return { __value__: obj, __wxspec__: special ? special : true }
},
rv: function( obj )
{
return this.hn(obj,true)==='n'?obj:this.rv(obj.__value__);
},
hm: function( obj )
{
if( typeof(obj) == 'object' )
{
var cnt=0;
var any1=false,any2=false;
for(var x in obj)
{
any1=any1|x==='__value__';
any2=any2|x==='__wxspec__';
cnt++;
if(cnt>2)break;
}
return cnt == 2 && any1 && any2 && (obj.__wxspec__ === 'm' || this.hm(obj.__value__) );
}
return false;
}
}
return new x;
}
wh=$gwh();
function $gstack(s){
var tmp=s.split('\n '+' '+' '+' ');
for(var i=0;i<tmp.length;++i){
if(0==i) continue;
if(")"===tmp[i][tmp[i].length-1])
tmp[i]=tmp[i].replace(/\s\(.*\)$/,"");
else
tmp[i]="at anonymous function";
}
return tmp.join('\n '+' '+' '+' ');
}
function $gwrt( should_pass_type_info )
{
function ArithmeticEv( ops, e, s, g, o )
{
var _f = false;
var rop = ops[0][1];
var _a,_b,_c,_d, _aa, _bb;
switch( rop )
{
case '?:':
_a = rev( ops[1], e, s, g, o, _f );
_c = should_pass_type_info && ( wh.hn(_a) === 'h' );
_d = wh.rv( _a ) ? rev( ops[2], e, s, g, o, _f ) : rev( ops[3], e, s, g, o, _f );
_d = _c && wh.hn( _d ) === 'n' ? wh.nh( _d, 'c' ) : _d;
return _d;
break;
case '&&':
_a = rev( ops[1], e, s, g, o, _f );
_c = should_pass_type_info && ( wh.hn(_a) === 'h' );
_d = wh.rv( _a ) ? rev( ops[2], e, s, g, o, _f ) : wh.rv( _a );
_d = _c && wh.hn( _d ) === 'n' ? wh.nh( _d, 'c' ) : _d;
return _d;
break;
case '||':
_a = rev( ops[1], e, s, g, o, _f );
_c = should_pass_type_info && ( wh.hn(_a) === 'h' );
_d = wh.rv( _a ) ? wh.rv(_a) : rev( ops[2], e, s, g, o, _f );
_d = _c && wh.hn( _d ) === 'n' ? wh.nh( _d, 'c' ) : _d;
return _d;
break;
case '+':
case '*':
case '/':
case '%':
case '|':
case '^':
case '&':
case '===':
case '==':
case '!=':
case '!==':
case '>=':
case '<=':
case '>':
case '<':
case '<<':
case '>>':
_a = rev( ops[1], e, s, g, o, _f );
_b = rev( ops[2], e, s, g, o, _f );
_c = should_pass_type_info && (wh.hn( _a ) === 'h' || wh.hn( _b ) === 'h');
switch( rop )
{
case '+':
_d = wh.rv( _a ) + wh.rv( _b );
break;
case '*':
_d = wh.rv( _a ) * wh.rv( _b );
break;
case '/':
_d = wh.rv( _a ) / wh.rv( _b );
break;
case '%':
_d = wh.rv( _a ) % wh.rv( _b );
break;
case '|':
_d = wh.rv( _a ) | wh.rv( _b );
break;
case '^':
_d = wh.rv( _a ) ^ wh.rv( _b );
break;
case '&':
_d = wh.rv( _a ) & wh.rv( _b );
break;
case '===':
_d = wh.rv( _a ) === wh.rv( _b );
break;
case '==':
_d = wh.rv( _a ) == wh.rv( _b );
break;
case '!=':
_d = wh.rv( _a ) != wh.rv( _b );
break;
case '!==':
_d = wh.rv( _a ) !== wh.rv( _b );
break;
case '>=':
_d = wh.rv( _a ) >= wh.rv( _b );
break;
case '<=':
_d = wh.rv( _a ) <= wh.rv( _b );
break;
case '>':
_d = wh.rv( _a ) > wh.rv( _b );
break;
case '<':
_d = wh.rv( _a ) < wh.rv( _b );
break;
case '<<':
_d = wh.rv( _a ) << wh.rv( _b );
break;
case '>>':
_d = wh.rv( _a ) >> wh.rv( _b );
break;
default:
break;
}
return _c ? wh.nh( _d, "c" ) : _d;
break;
case '-':
_a = ops.length === 3 ? rev( ops[1], e, s, g, o, _f ) : 0;
_b = ops.length === 3 ? rev( ops[2], e, s, g, o, _f ) : rev( ops[1], e, s, g, o, _f );
_c = should_pass_type_info && (wh.hn( _a ) === 'h' || wh.hn( _b ) === 'h');
_d = _c ? wh.rv( _a ) - wh.rv( _b ) : _a - _b;
return _c ? wh.nh( _d, "c" ) : _d;
break;
case '!':
_a = rev( ops[1], e, s, g, o, _f );
_c = should_pass_type_info && (wh.hn( _a ) == 'h');
_d = !wh.rv(_a);
return _c ? wh.nh( _d, "c" ) : _d;
case '~':
_a = rev( ops[1], e, s, g, o, _f );
_c = should_pass_type_info && (wh.hn( _a ) == 'h');
_d = ~wh.rv(_a);
return _c ? wh.nh( _d, "c" ) : _d;
default:
$gwn('unrecognized op' + rop );
}
}
function rev( ops, e, s, g, o, newap )
{
var op = ops[0];
var _f = false;
if ( typeof newap !== "undefined" ) o.ap = newap;
if( typeof(op)==='object' )
{
var vop=op[0];
var _a, _aa, _b, _bb, _c, _d, _s, _e, _ta, _tb, _td;
switch(vop)
{
case 2:
return ArithmeticEv(ops,e,s,g,o);
break;
case 4: 
return rev( ops[1], e, s, g, o, _f );
break;
case 5: 
switch( ops.length )
{
case 2: 
_a = rev( ops[1],e,s,g,o,_f );
return should_pass_type_info?[_a]:[wh.rv(_a)];
return [_a];
break;
case 1: 
return [];
break;
default:
_a = rev( ops[1],e,s,g,o,_f );
_b = rev( ops[2],e,s,g,o,_f );
_a.push( 
should_pass_type_info ?
_b :
wh.rv( _b )
);
return _a;
break;
}
break;
case 6:
_a = rev(ops[1],e,s,g,o);
var ap = o.ap;
_ta = wh.hn(_a)==='h';
_aa = _ta ? wh.rv(_a) : _a;
o.is_affected |= _ta;
if( should_pass_type_info )
{
if( _aa===null || typeof(_aa) === 'undefined' )
{
return _ta ? wh.nh(undefined, 'e') : undefined;
}
_b = rev(ops[2],e,s,g,o,_f);
_tb = wh.hn(_b) === 'h';
_bb = _tb ? wh.rv(_b) : _b;
o.ap = ap;
o.is_affected |= _tb;
if( _bb===null || typeof(_bb) === 'undefined' || 
_bb === "__proto__" || _bb === "prototype" || _bb === "caller" ) 
{
return (_ta || _tb) ? wh.nh(undefined, 'e') : undefined;
}
_d = _aa[_bb];
if ( typeof _d === 'function' && !ap ) _d = undefined;
_td = wh.hn(_d)==='h';
o.is_affected |= _td;
return (_ta || _tb) ? (_td ? _d : wh.nh(_d, 'e')) : _d;
}
else
{
if( _aa===null || typeof(_aa) === 'undefined' )
{
return undefined;
}
_b = rev(ops[2],e,s,g,o,_f);
_tb = wh.hn(_b) === 'h';
_bb = _tb ? wh.rv(_b) : _b;
o.ap = ap;
o.is_affected |= _tb;
if( _bb===null || typeof(_bb) === 'undefined' || 
_bb === "__proto__" || _bb === "prototype" || _bb === "caller" ) 
{
return undefined;
}
_d = _aa[_bb];
if ( typeof _d === 'function' && !ap ) _d = undefined;
_td = wh.hn(_d)==='h';
o.is_affected |= _td;
return _td ? wh.rv(_d) : _d;
}
case 7: 
switch(ops[1][0])
{
case 11:
o.is_affected |= wh.hn(g)==='h';
return g;
case 3:
_s = wh.rv( s );
_e = wh.rv( e );
_b = ops[1][1];
if (g && g.f && g.f.hasOwnProperty(_b) )
{
_a = g.f;
o.ap = true;
}
else
{
_a = _s && _s.hasOwnProperty(_b) ? 
s : (_e && _e.hasOwnProperty(_b) ? e : undefined );
}
if( should_pass_type_info )
{
if( _a )
{
_ta = wh.hn(_a) === 'h';
_aa = _ta ? wh.rv( _a ) : _a;
_d = _aa[_b];
_td = wh.hn(_d) === 'h';
o.is_affected |= _ta || _td;
_d = _ta && !_td ? wh.nh(_d,'e') : _d;
return _d;
}
}
else
{
if( _a )
{
_ta = wh.hn(_a) === 'h';
_aa = _ta ? wh.rv( _a ) : _a;
_d = _aa[_b];
_td = wh.hn(_d) === 'h';
o.is_affected |= _ta || _td;
return wh.rv(_d);
}
}
return undefined;
}
break;
case 8: 
_a = {};
_a[ops[1]] = rev(ops[2],e,s,g,o,_f);
return _a;
break;
case 9: 
_a = rev(ops[1],e,s,g,o,_f);
_b = rev(ops[2],e,s,g,o,_f);
function merge( _a, _b, _ow )
{
var ka, _bbk;
_ta = wh.hn(_a)==='h';
_tb = wh.hn(_b)==='h';
_aa = wh.rv(_a);
_bb = wh.rv(_b);
for(var k in _bb)
{
if ( _ow || !_aa.hasOwnProperty(k) )
{
_aa[k] = should_pass_type_info ? (_tb ? wh.nh(_bb[k],'e') : _bb[k]) : wh.rv(_bb[k]);
}
}
return _a;
}
var _c = _a
var _ow = true
if ( typeof(ops[1][0]) === "object" && ops[1][0][0] === 10 ) {
_a = _b
_b = _c
_ow = false
}
if ( typeof(ops[1][0]) === "object" && ops[1][0][0] === 10 ) {
var _r = {}
return merge( merge( _r, _a, _ow ), _b, _ow );
}
else
return merge( _a, _b, _ow );
break;
case 10:
_a = rev(ops[1],e,s,g,o,_f);
_a = should_pass_type_info ? _a : wh.rv( _a );
return _a ;
break;
case 12:
var _r;
_a = rev(ops[1],e,s,g,o);
if ( !o.ap )
{
return should_pass_type_info && wh.hn(_a)==='h' ? wh.nh( _r, 'f' ) : _r;
}
var ap = o.ap;
_b = rev(ops[2],e,s,g,o,_f);
o.ap = ap;
_ta = wh.hn(_a)==='h';
_tb = _ca(_b);
_aa = wh.rv(_a);	
_bb = wh.rv(_b); snap_bb=$gdc(_bb,"nv_");
try{
_r = typeof _aa === "function" ? $gdc(_aa.apply(null, snap_bb)) : undefined;
} catch (e){
e.message = e.message.replace(/nv_/g,"");
e.stack = e.stack.substring(0,e.stack.indexOf("\n", e.stack.lastIndexOf("at nv_")));
e.stack = e.stack.replace(/\snv_/g," "); 
e.stack = $gstack(e.stack);	
if(g.debugInfo)
{
e.stack += "\n "+" "+" "+" at "+g.debugInfo[0]+":"+g.debugInfo[1]+":"+g.debugInfo[2];
console.error(e);
}
_r = undefined;
}
return should_pass_type_info && (_tb || _ta) ? wh.nh( _r, 'f' ) : _r;
}
}
else
{
if( op === 3 || op === 1) return ops[1];
else if( op === 11 ) 
{
var _a='';
for( var i = 1 ; i < ops.length ; i++ )
{
var xp = wh.rv(rev(ops[i],e,s,g,o,_f));
_a += typeof(xp) === 'undefined' ? '' : xp;
}
return _a;
}
}
}
function wrapper( ops, e, s, g, o, newap )
{
if( ops[0] == '11182016' )
{
g.debugInfo = ops[2];
return rev( ops[1], e, s, g, o, newap );
}
else
{
g.debugInfo = null;
return rev( ops, e, s, g, o, newap );
}
}
return wrapper;
}
gra=$gwrt(true); 
grb=$gwrt(false); 
function TestTest( expr, ops, e,s,g, expect_a, expect_b, expect_affected )
{
{
var o = {is_affected:false};
var a = gra( ops, e,s,g, o );
if( JSON.stringify(a) != JSON.stringify( expect_a )
|| o.is_affected != expect_affected )
{
console.warn( "A. " + expr + " get result " + JSON.stringify(a) + ", " + o.is_affected + ", but " + JSON.stringify( expect_a ) + ", " + expect_affected + " is expected" );
}
}
{
var o = {is_affected:false};
var a = grb( ops, e,s,g, o );
if( JSON.stringify(a) != JSON.stringify( expect_b )
|| o.is_affected != expect_affected )
{
console.warn( "B. " + expr + " get result " + JSON.stringify(a) + ", " + o.is_affected + ", but " + JSON.stringify( expect_b ) + ", " + expect_affected + " is expected" );
}
}
}

function wfor( to_iter, func, env, _s, global, father, itemname, indexname, keyname )
{
var _n = wh.hn( to_iter ) === 'n'; 
var scope = wh.rv( _s ); 
var has_old_item = scope.hasOwnProperty(itemname);
var has_old_index = scope.hasOwnProperty(indexname);
var old_item = scope[itemname];
var old_index = scope[indexname];
var full = Object.prototype.toString.call(wh.rv(to_iter));
var type = full[8]; 
if( type === 'N' && full[10] === 'l' ) type = 'X'; 
var _y;
if( _n )
{
if( type === 'A' ) 
{
var r_iter_item;
for( var i = 0 ; i < to_iter.length ; i++ )
{
scope[itemname] = to_iter[i];
scope[indexname] = _n ? i : wh.nh(i, 'h');
r_iter_item = wh.rv(to_iter[i]);
var key = keyname && r_iter_item ? (keyname==="*this" ? r_iter_item : wh.rv(r_iter_item[keyname])) : undefined;
_y = _v(key);
_(father,_y);
func( env, scope, _y, global );
}
}
else if( type === 'O' ) 
{
var i = 0;
var r_iter_item;
for( var k in to_iter )
{
scope[itemname] = to_iter[k];
scope[indexname] = _n ? k : wh.nh(k, 'h');
r_iter_item = wh.rv(to_iter[k]);
var key = keyname && r_iter_item ? (keyname==="*this" ? r_iter_item : wh.rv(r_iter_item[keyname])) : undefined;
_y = _v(key);
_(father,_y);
func( env,scope,_y,global );
i++;
}
}
else if( type === 'S' ) 
{
for( var i = 0 ; i < to_iter.length ; i++ )
{
scope[itemname] = to_iter[i];
scope[indexname] = _n ? i : wh.nh(i, 'h');
_y = _v( to_iter[i] + i );
_(father,_y);
func( env,scope,_y,global );
}
}
else if( type === 'N' ) 
{
for( var i = 0 ; i < to_iter ; i++ )
{
scope[itemname] = i;
scope[indexname] = _n ? i : wh.nh(i, 'h');
_y = _v( i );
_(father,_y);
func(env,scope,_y,global);
}
}
else
{
}
}
else
{
var r_to_iter = wh.rv(to_iter);
var r_iter_item, iter_item;
if( type === 'A' ) 
{
for( var i = 0 ; i < r_to_iter.length ; i++ )
{
iter_item = r_to_iter[i];
iter_item = wh.hn(iter_item)==='n' ? wh.nh(iter_item,'h') : iter_item;
r_iter_item = wh.rv( iter_item );
scope[itemname] = iter_item
scope[indexname] = _n ? i : wh.nh(i, 'h');
var key = keyname && r_iter_item ? (keyname==="*this" ? r_iter_item : wh.rv(r_iter_item[keyname])) : undefined;
_y = _v(key);
_(father,_y);
func( env, scope, _y, global );
}
}
else if( type === 'O' ) 
{
var i=0;
for( var k in r_to_iter )
{
iter_item = r_to_iter[k];
iter_item = wh.hn(iter_item)==='n'? wh.nh(iter_item,'h') : iter_item;
r_iter_item = wh.rv( iter_item );
scope[itemname] = iter_item;
scope[indexname] = _n ? k : wh.nh(k, 'h');
var key = keyname && r_iter_item ? (keyname==="*this" ? r_iter_item : wh.rv(r_iter_item[keyname])) : undefined;
_y=_v(key);
_(father,_y);
func( env, scope, _y, global );
i++
}
}
else if( type === 'S' ) 
{
for( var i = 0 ; i < r_to_iter.length ; i++ )
{
iter_item = wh.nh(r_to_iter[i],'h');
scope[itemname] = iter_item;
scope[indexname] = _n ? i : wh.nh(i, 'h');
_y = _v( to_iter[i] + i );
_(father,_y);
func( env, scope, _y, global );
}
}
else if( type === 'N' ) 
{
for( var i = 0 ; i < r_to_iter ; i++ )
{
iter_item = wh.nh(i,'h');
scope[itemname] = iter_item;
scope[indexname]= _n ? i : wh.nh(i,'h');
_y = _v( i );
_(father,_y);
func(env,scope,_y,global);
}
}
else
{
}
}
if(has_old_item)
{
scope[itemname]=old_item;
}
else
{
delete scope[itemname];
}
if(has_old_index)
{
scope[indexname]=old_index;
}
else
{
delete scope[indexname];
}
}

function _ca(o)
{ 
if ( wh.hn(o) == 'h' ) return true;
if ( typeof o !== "object" ) return false;
for(var i in o){ 
if ( o.hasOwnProperty(i) ){
if (_ca(o[i])) return true;
}
}
return false;
}
function _da( node, attrname, opindex, raw, o )
{
var isaffected = false;
var value = $gdc( raw, "", 2 );
if ( o.ap && value && value.constructor===Function ) 
{
attrname = "$wxs:" + attrname; 
node.attr["$gdc"] = $gdc;
}
if ( o.is_affected || _ca(raw) ) 
{
node.n.push( attrname );
node.raw[attrname] = raw;
}
node.attr[attrname] = value;
}
function _r( node, attrname, opindex, env, scope, global ) 
{
global.opindex=opindex;
var o = {}, _env;
var a = grb( z[opindex], env, scope, global, o );
_da( node, attrname, opindex, a, o );
}
function _rz( z, node, attrname, opindex, env, scope, global ) 
{
global.opindex=opindex;
var o = {}, _env;
var a = grb( z[opindex], env, scope, global, o );
_da( node, attrname, opindex, a, o );
}
function _o( opindex, env, scope, global )
{
global.opindex=opindex;
var nothing = {};
var r = grb( z[opindex], env, scope, global, nothing );
return (r&&r.constructor===Function) ? undefined : r;
}
function _oz( z, opindex, env, scope, global )
{
global.opindex=opindex;
var nothing = {};
var r = grb( z[opindex], env, scope, global, nothing );
return (r&&r.constructor===Function) ? undefined : r;
}
function _1( opindex, env, scope, global, o )
{
var o = o || {};
global.opindex=opindex;
return gra( z[opindex], env, scope, global, o );
}
function _1z( z, opindex, env, scope, global, o )
{
var o = o || {};
global.opindex=opindex;
return gra( z[opindex], env, scope, global, o );
}
function _2( opindex, func, env, scope, global, father, itemname, indexname, keyname )
{
var o = {};
var to_iter = _1( opindex, env, scope, global );
wfor( to_iter, func, env, scope, global, father, itemname, indexname, keyname );
}
function _2z( z, opindex, func, env, scope, global, father, itemname, indexname, keyname )
{
var o = {};
var to_iter = _1z( z, opindex, env, scope, global );
wfor( to_iter, func, env, scope, global, father, itemname, indexname, keyname );
}


function _m(tag,attrs,generics,env,scope,global)
{
var tmp=_n(tag);
var base=0;
for(var i = 0 ; i < attrs.length ; i+=2 )
{
if(base+attrs[i+1]<0)
{
tmp.attr[attrs[i]]=true;
}
else
{
_r(tmp,attrs[i],base+attrs[i+1],env,scope,global);
if(base===0)base=attrs[i+1];
}
}
for(var i=0;i<generics.length;i+=2)
{
if(base+generics[i+1]<0)
{
tmp.generics[generics[i]]="";
}
else
{
var $t=grb(z[base+generics[i+1]],env,scope,global);
if ($t!="") $t="wx-"+$t;
tmp.generics[generics[i]]=$t;
if(base===0)base=generics[i+1];
}
}
return tmp;
}
function _mz(z,tag,attrs,generics,env,scope,global)
{
var tmp=_n(tag);
var base=0;
for(var i = 0 ; i < attrs.length ; i+=2 )
{
if(base+attrs[i+1]<0)
{
tmp.attr[attrs[i]]=true;
}
else
{
_rz(z, tmp,attrs[i],base+attrs[i+1],env,scope,global);
if(base===0)base=attrs[i+1];
}
}
for(var i=0;i<generics.length;i+=2)
{
if(base+generics[i+1]<0)
{
tmp.generics[generics[i]]="";
}
else
{
var $t=grb(z[base+generics[i+1]],env,scope,global);
if ($t!="") $t="wx-"+$t;
tmp.generics[generics[i]]=$t;
if(base===0)base=generics[i+1];
}
}
return tmp;
}

var nf_init=function(){
if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){
nf_init_Object();nf_init_Function();nf_init_Array();nf_init_String();nf_init_Boolean();nf_init_Number();nf_init_Math();nf_init_Date();nf_init_RegExp();
}
if(typeof __WXML_GLOBAL__!=="undefined") __WXML_GLOBAL__.wxs_nf_init=true;
};
var nf_init_Object=function(){
Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"})
Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return "[object Object]"}})
}
var nf_init_Function=function(){
Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"})
Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length;},set:function(){}});
Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return "[function Function]"}})
}
var nf_init_Array=function(){
Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join();}})
Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(s){
s=undefined==s?',':s;
var r="";
for(var i=0;i<this.length;++i){
if(0!=i) r+=s;
if(null==this[i]||undefined==this[i]) r+='';	
else if(typeof this[i]=='function') r+=this[i].nv_toString();
else if(typeof this[i]=='object'&&this[i].nv_constructor==="Array") r+=this[i].nv_join();
else r+=this[i].toString();
}
return r;
}})
Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"})
Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat})
Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop})
Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push})
Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse})
Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift})
Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice})
Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort})
Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice})
Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift})
Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf})
Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf})
Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every})
Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some})
Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach})
Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map})
Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter})
Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce})
Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight})
Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length;},set:function(value){this.length=value;}});
}
var nf_init_String=function(){
Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"})
Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString})
Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf})
Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt})
Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt})
Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat})
Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf})
Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf})
Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare})
Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match})
Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace})
Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search})
Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice})
Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split})
Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring})
Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase})
Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase})
Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase})
Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase})
Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim})
Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length;},set:function(value){this.length=value;}});
}
var nf_init_Boolean=function(){
Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"})
Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString})
Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})
}
var nf_init_Number=function(){
Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE})
Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE})
Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY})
Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY})
Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"})
Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString})
Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString})
Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf})
Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed})
Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential})
Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})
}
var nf_init_Math=function(){
Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E})
Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10})
Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2})
Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E})
Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E})
Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI})
Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2})
Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2})
Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs})
Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos})
Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin})
Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan})
Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2})
Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil})
Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos})
Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp})
Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor})
Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log})
Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max})
Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min})
Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow})
Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random})
Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round})
Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin})
Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt})
Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})
}
var nf_init_Date=function(){
Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"})
Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse})
Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC})
Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now})
Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString})
Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString})
Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString})
Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString})
Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString})
Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString})
Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf})
Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime})
Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear})
Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear})
Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth})
Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth})
Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate})
Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate})
Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay})
Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay})
Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours})
Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours})
Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes})
Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes})
Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds})
Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds})
Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds})
Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds})
Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset})
Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime})
Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds})
Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds})
Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds})
Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds})
Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes})
Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes})
Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours})
Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours})
Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate})
Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate})
Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth})
Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth})
Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear})
Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear})
Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString})
Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString})
Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})
}
var nf_init_RegExp=function(){
Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"})
Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec})
Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test})
Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString})
Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source;},set:function(){}});
Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global;},set:function(){}});
Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase;},set:function(){}});
Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline;},set:function(){}});
Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex;},set:function(v){this.lastIndex=v;}});
}
nf_init();
var nv_getDate=function(){var args=Array.prototype.slice.call(arguments);args.unshift(Date);return new(Function.prototype.bind.apply(Date, args));}
var nv_getRegExp=function(){var args=Array.prototype.slice.call(arguments);args.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp, args));}
var nv_console={}
nv_console.nv_log=function(){var res="WXSRT:";for(var i=0;i<arguments.length;++i)res+=arguments[i]+" ";console.log(res);}
var nv_parseInt = parseInt, nv_parseFloat = parseFloat, nv_isNaN = isNaN, nv_isFinite = isFinite, nv_decodeURI = decodeURI, nv_decodeURIComponent = decodeURIComponent, nv_encodeURI = encodeURI, nv_encodeURIComponent = encodeURIComponent;
function $gdc(o,p,r) {
o=wh.rv(o);
if(o===null||o===undefined) return o;
if(o.constructor===String||o.constructor===Boolean||o.constructor===Number) return o;
if(o.constructor===Object){
var copy={};
for(var k in o)
if(o.hasOwnProperty(k))
if(undefined===p) copy[k.substring(3)]=$gdc(o[k],p,r);
else copy[p+k]=$gdc(o[k],p,r);
return copy;
}
if(o.constructor===Array){
var copy=[];
for(var i=0;i<o.length;i++) copy.push($gdc(o[i],p,r));
return copy;
}
if(o.constructor===Date){
var copy=new Date();
copy.setTime(o.getTime());
return copy;
}
if(o.constructor===RegExp){
var f="";
if(o.global) f+="g";
if(o.ignoreCase) f+="i";
if(o.multiline) f+="m";
return (new RegExp(o.source,f));
}
if(r&&o.constructor===Function){
if ( r == 1 ) return $gdc(o(),undefined, 2);
if ( r == 2 ) return o;
}
return null;
}
var nv_JSON={}
nv_JSON.nv_stringify=function(o){
JSON.stringify(o);
return JSON.stringify($gdc(o));
}
nv_JSON.nv_parse=function(o){
if(o===undefined) return undefined;
var t=JSON.parse(o);
return $gdc(t,'nv_');
}

function _af(p, a, r, c){
p.extraAttr = {"t_action": a, "t_rawid": r };
if ( typeof(c) != 'undefined' ) p.extraAttr.t_cid = c;
}

function _ai(i,p,e,me,r,c){var x=_grp(p,e,me);if(x)i.push(x);else{i.push('');_wp(me+':import:'+r+':'+c+': Path `'+p+'` not found from `'+me+'`.')}}
function _grp(p,e,me){if(p[0]!='/'){var mepart=me.split('/');mepart.pop();var ppart=p.split('/');for(var i=0;i<ppart.length;i++){if( ppart[i]=='..')mepart.pop();else if(!ppart[i]||ppart[i]=='.')continue;else mepart.push(ppart[i]);}p=mepart.join('/');}if(me[0]=='.'&&p[0]=='/')p='.'+p;if(e[p])return p;if(e[p+'.wxml'])return p+'.wxml';}
function _gd(p,c,e,d){if(!c)return;if(d[p][c])return d[p][c];for(var x=e[p].i.length-1;x>=0;x--){if(e[p].i[x]&&d[e[p].i[x]][c])return d[e[p].i[x]][c]};for(var x=e[p].ti.length-1;x>=0;x--){var q=_grp(e[p].ti[x],e,p);if(q&&d[q][c])return d[q][c]}var ii=_gapi(e,p);for(var x=0;x<ii.length;x++){if(ii[x]&&d[ii[x]][c])return d[ii[x]][c]}for(var k=e[p].j.length-1;k>=0;k--)if(e[p].j[k]){for(var q=e[e[p].j[k]].ti.length-1;q>=0;q--){var pp=_grp(e[e[p].j[k]].ti[q],e,p);if(pp&&d[pp][c]){return d[pp][c]}}}}
function _gapi(e,p){if(!p)return [];if($gaic[p]){return $gaic[p]};var ret=[],q=[],h=0,t=0,put={},visited={};q.push(p);visited[p]=true;t++;while(h<t){var a=q[h++];for(var i=0;i<e[a].ic.length;i++){var nd=e[a].ic[i];var np=_grp(nd,e,a);if(np&&!visited[np]){visited[np]=true;q.push(np);t++;}}for(var i=0;a!=p&&i<e[a].ti.length;i++){var ni=e[a].ti[i];var nm=_grp(ni,e,a);if(nm&&!put[nm]){put[nm]=true;ret.push(nm);}}}$gaic[p]=ret;return ret;}
var $ixc={};function _ic(p,ent,me,e,s,r,gg){var x=_grp(p,ent,me);ent[me].j.push(x);if(x){if($ixc[x]){_wp('-1:include:-1:-1: `'+p+'` is being included in a loop, will be stop.');return;}$ixc[x]=true;try{ent[x].f(e,s,r,gg)}catch(e){}$ixc[x]=false;}else{_wp(me+':include:-1:-1: Included path `'+p+'` not found from `'+me+'`.')}}
function _w(tn,f,line,c){_wp(f+':template:'+line+':'+c+': Template `'+tn+'` not found.');}function _ev(dom){var changed=false;delete dom.properities;delete dom.n;if(dom.children){do{changed=false;var newch = [];for(var i=0;i<dom.children.length;i++){var ch=dom.children[i];if( ch.tag=='virtual'){changed=true;for(var j=0;ch.children&&j<ch.children.length;j++){newch.push(ch.children[j]);}}else { newch.push(ch); } } dom.children = newch; }while(changed);for(var i=0;i<dom.children.length;i++){_ev(dom.children[i]);}} return dom; }
function _tsd( root )
{
if( root.tag == "wx-wx-scope" ) 
{
root.tag = "virtual";
root.wxCkey = "11";
root['wxScopeData'] = root.attr['wx:scope-data'];
delete root.n;
delete root.raw;
delete root.generics;
delete root.attr;
}
for( var i = 0 ; root.children && i < root.children.length ; i++ )
{
_tsd( root.children[i] );
}
return root;
}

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
var z=__WXML_GLOBAL__.ops_set.$gwx_wxf3f436ba9bd4be7b || [];
function gz$gwx_wxf3f436ba9bd4be7b_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wxf3f436ba9bd4be7b_1)return __WXML_GLOBAL__.ops_cached.$gwx_wxf3f436ba9bd4be7b_1
__WXML_GLOBAL__.ops_cached.$gwx_wxf3f436ba9bd4be7b_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'getcoupon'])
})(__WXML_GLOBAL__.ops_cached.$gwx_wxf3f436ba9bd4be7b_1);return __WXML_GLOBAL__.ops_cached.$gwx_wxf3f436ba9bd4be7b_1
}
__WXML_GLOBAL__.ops_set.$gwx_wxf3f436ba9bd4be7b=z;
__WXML_GLOBAL__.ops_init.$gwx_wxf3f436ba9bd4be7b=true;
var nv_require=function(){var nnm={};var nom={};return function(n){return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=['./components/send-coupon/send-coupon.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_wxf3f436ba9bd4be7b_1()
var oB=_n('view')
_rz(z,oB,'bindtap',0,e,s,gg)
var xC=_n('slot')
_(oB,xC)
_(r,oB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
return root;
}
}
}

				global.__wxAppCode__['plugin-private://wxf3f436ba9bd4be7b/components/send-coupon/send-coupon.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wxf3f436ba9bd4be7b/components/send-coupon/send-coupon.wxml'] = [$gwx_wxf3f436ba9bd4be7b, './components/send-coupon/send-coupon.wxml' ];else global.__wxAppCode__['plugin-private://wxf3f436ba9bd4be7b/components/send-coupon/send-coupon.wxml'] = $gwx_wxf3f436ba9bd4be7b( './components/send-coupon/send-coupon.wxml' );
		global.__wxAppCode__['plugin-private://wxf3f436ba9bd4be7b/plugin.json'] = {"publicComponents":{"send-coupon":"components/send-coupon/send-coupon"},"main":"index.js"};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wxf3f436ba9bd4be7b/plugin.wxml'] = [$gwx_wxf3f436ba9bd4be7b, './plugin.wxml' ];else global.__wxAppCode__['plugin-private://wxf3f436ba9bd4be7b/plugin.wxml'] = $gwx_wxf3f436ba9bd4be7b( './plugin.wxml' );
	
				define("@babel/runtime/helpers/classCallCheck.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
function _classCallCheck(instance, Constructor) {
  if (!(instance instanceof Constructor)) {
    throw new TypeError("Cannot call a class as a function");
  }
}

module.exports = _classCallCheck; 
 			}); 
		define("@babel/runtime/helpers/interopRequireDefault.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
function _interopRequireDefault(obj) {
  return obj && obj.__esModule ? obj : {
    default: obj
  };
}

module.exports = _interopRequireDefault; 
 			}); 
		define("index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			

"use strict"; 
 			}); 
		define("util/config.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			

"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.version=exports.errcodeMap=void 0;exports.errcodeMap={272758294:"PARAM_ERROR",272758283:"PARAM_ERROR",272758292:"USER_NOT_EXISTS",272758293:"SIGN_ERROR",272758295:"SYSTEMERROR",0:"OK","-1":"USER_GET_FAILED",268435461:"PARAM_ERROR",268435472:"FREQUENCY_LIMITED"};exports.version="1.1.4"; 
 			}); 
		define("util/log.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			

"use strict";var e=arguments,t=wx.getRealtimeLogManager?wx.getRealtimeLogManager():null;module.exports={debug:function(){t&&t.debug.apply(t,e)},info:function(){t&&t.info.apply(t,e)},warn:function(){t&&t.warn.apply(t,e)},error:function(){t&&t.error.apply(t,e)},setFilterMsg:function(e){t&&t.setFilterMsg&&"string"==typeof e&&t.setFilterMsg(e)},addFilterMsg:function(e){t&&t.addFilterMsg&&"string"==typeof e&&t.addFilterMsg(e)}}; 
 			}); 
		define("util/tool.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			

"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.changeVersion=exports.promisify=void 0;exports.promisify=function(r){if(r)return function(e){for(var n=arguments.length,t=new Array(n>1?n-1:0),o=1;o<n;o++)t[o-1]=arguments[o];return new Promise(function(n,o){r.apply(void 0,[Object.assign({},e,{success:n,fail:o})].concat(t))})}};exports.changeVersion=function(e){console.log(e);try{for(var n=e.split("."),t="0x",o=0;o<n.length;o++){var i=n[o].toString(16);t+=r(i,2,0)}return parseInt(t,16)}catch(r){return 0}};var r=function(){var r=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",e=arguments.length>1?arguments[1]:void 0,n=arguments.length>2&&void 0!==arguments[2]?arguments[2]:" ";if(!e)throw new Error("请输入需要填充到的长度");var t=r.length;if(t>=e)return r;for(var o=e-t,i=0;i<o;i++){for(var a=0;a<n.length&&r.length!==e;a++)r="".concat(n[a]).concat(r);if(r.length===e)break}return r}; 
 			}); 
		global.__wxAppCurrentFile__ = 'plugin-private://wxf3f436ba9bd4be7b/components/send-coupon/send-coupon.js';global.__wxRouteBegin = true; 	define("components/send-coupon/send-coupon.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			

"use strict";var e=require("../../@babel/runtime/helpers/interopRequireDefault")(require("../../@babel/runtime/helpers/classCallCheck")),t=require("../../util/tool"),n=require("../../util/config"),s=function e(t,n){return new Promise(function(s,o){return t().then(s).catch(function(a){return n-1>0?e(t,n-1).then(s).catch(o):o(a)})})},o=function t(s){var o=s.errcode,a=void 0===o?"SYSTEMERROR":o,r=s.msg,i=void 0===r?"系统繁忙，请稍后重试":r,c=s.send_coupon_result,u=void 0===c?[]:c;(0,e.default)(this,t),this.errcode=n.errcodeMap[a]||"SYSTEMERROR",this.msg=i,this.send_coupon_result=u};Component({options:{multipleSlots:!0},properties:{voucher:String,send_coupon_params:Array,sign:String,send_coupon_merchant:String},data:{pass_ticket:"",version:"",isLoading:!1},methods:{getPasskey:function(){var e=this;return new Promise(function(t,n){e.data.pass_ticket?t(e.data.pass_ticket):wx.operateWXData({apiName:"getGetPasskey",success:function(e){console.log(e);try{var s=JSON.parse(!!e&&(e.rawData?e.rawData:!!e.respData&&e.respData.data));if(s&&s.pass_ticket){var o=encodeURIComponent(s.pass_ticket);wx.reportAnalytics&&wx.reportAnalytics("get_passkey_suc",{}),t&&t(o)}else n({errcode:-1,msg:"解析登录态失败",realMsg:"pass_ticket为空"})}catch(e){n({errcode:-1,msg:"解析登录态失败",realMsg:e})}},fail:function(e){n({errcode:-1,msg:"解析登录态失败",realMsg:e})}})})},getCouponRequest:function(e,t){return new Promise(function(n,s){wx.request({url:"https://action.weixin.qq.com/busifavor/sendcoupon?pass_ticket="+e,method:"POST",data:t,success:function(e){e&&e.data&&0===e.data.errcode?(console.log("getCouponRequestsucc",e),n(e)):(console.log("getCouponRequestfail",e),s(e.data))},fail:function(e){console.error("requestError",err),s(e.data)}})})},getcoupon:function(){var e=this;if(!this.data.isLoading){console.log(this.data.isLoading),this.data.isLoading=!0;var n=this.checkParam();if("OK"!==n.errcode)return void this.triggerEvent("customevent",n);var a=this.data.version||this.getVersion(),r={voucher:this.data.voucher,send_coupon_params:this.data.send_coupon_params,sign:this.data.sign,send_coupon_merchant:this.data.send_coupon_merchant,version:(0,t.changeVersion)(a)};s(this.getPasskey.bind(this),3).then(function(t){e.data.pass_ticket=t,s(e.getCouponRequest.bind(e,t,r),3).then(function(t){console.log("getCouponRequest",t),e.triggerEvent("customevent",new o({errcode:0,msg:"发券请求发送成功，具体发券结果请查看send_coupon_result参数",send_coupon_result:t.data.data.send_coupon_result}));var n=!0;if(t.data.data.send_coupon_result)for(var s=0;s<t.data.data.send_coupon_result.length;s++){"SUCCESS"!=t.data.data.send_coupon_result[s].code&&(n=!1)}n&&wx.showToast({title:"已加入卡包",icon:"success",duration:1e3,mask:!0,success:function(e){}}),e.data.isLoading=!1})}).catch(function(t){console.log("getCouponRequest",t),wx.reportAnalytics&&wx.reportAnalytics("get_passkey_fail",{fail_msg:JSON.stringify(t.realMsg),merchant:e.data.send_coupon_merchant}),e.triggerEvent("customevent",new o(t)),e.data.isLoading=!1})}},getVersion:function(){var e=wx.getAccountInfoSync();return e&&e.plugin?(this.data.version=e.plugin.version||n.version,e.plugin.version||n.version):(this.data.version=n.version,n.version)},checkParam:function(){var e=this.data,t=(e.voucher,e.send_coupon_params),n=void 0===t?[]:t,s=e.sign,a=void 0===s?"":s,r=e.send_coupon_merchant,i=void 0===r?"":r;return n&&0!==n.length?new o(a?i?{errcode:0,msg:""}:{errcode:"272758294",msg:"缺少必传参数send-coupon-merchant"}:{errcode:"272758294",msg:"缺少必传参数sign"}):new o({errcode:"272758294",msg:"缺少必传参数send-coupon-params"})}}}); 
 			}); 	require("components/send-coupon/send-coupon.js");
 	
				global.publishDomainComponents({
			"plugin://wxf3f436ba9bd4be7b/send-coupon":"plugin-private://wxf3f436ba9bd4be7b/components/send-coupon/send-coupon"
	})
				module.exports = function() {
		return require('index.js')
	}
			});
	requirePlugin("plugin://wxf3f436ba9bd4be7b");
/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx18=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx18 || [];
function gz$gwx18_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx18_1)return __WXML_GLOBAL__.ops_cached.$gwx18_1
__WXML_GLOBAL__.ops_cached.$gwx18_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'tpl_coupon'])
Z([a,[3,'xcoupon type_'],[[6],[[7],[3,'coupon']],[3,'coupontypeStr']],[3,' '],[[2,'?:'],[[2,'=='],[[6],[[7],[3,'coupon']],[3,'disabled']],[1,true]],[1,'disabled'],[1,'']]])
Z([3,'xcoupon_main'])
Z([3,'xcoupon_price'])
Z([[2,'||'],[[2,'||'],[[2,'=='],[[6],[[7],[3,'coupon']],[3,'couponTypeNum']],[1,2]],[[2,'=='],[[6],[[7],[3,'coupon']],[3,'couponTypeNum']],[1,10]]],[[6],[[7],[3,'coupon']],[3,'isPinGouDiscount']]])
Z([[2,'=='],[[6],[[6],[[6],[[7],[3,'coupon']],[3,'discountInfo']],[3,'info']],[3,'length']],[1,1]])
Z([[2,'*'],[[6],[[12],[[6],[[7],[3,'utils']],[3,'fixedDecimal']],[[5],[[2,'*'],[[6],[[6],[[6],[[6],[[7],[3,'coupon']],[3,'discountInfo']],[3,'info']],[1,0]],[3,'discountRate']],[1,10]]]],[3,'decimal']],[1,1]])
Z([[2,'>'],[[6],[[6],[[6],[[7],[3,'coupon']],[3,'discountInfo']],[3,'info']],[3,'length']],[1,1]])
Z([[6],[[6],[[7],[3,'coupon']],[3,'discountInfo']],[3,'info']])
Z([[7],[3,'index']])
Z([[2,'*'],[[6],[[12],[[6],[[7],[3,'utils']],[3,'fixedDecimal']],[[5],[[2,'*'],[[6],[[7],[3,'item']],[3,'discountRate']],[1,10]]]],[3,'decimal']],[1,1]])
Z([[2,'=='],[[6],[[7],[3,'coupon']],[3,'couponTypeNum']],[1,7]])
Z([[6],[[7],[3,'coupon']],[3,'showQuotaArea']])
Z([[2,'=='],[[6],[[7],[3,'coupon']],[3,'couponTypeNum']],[1,8]])
Z(z[5])
Z([[6],[[12],[[6],[[7],[3,'utils']],[3,'fixedDecimal']],[[5],[[5],[[2,'*'],[[6],[[6],[[6],[[6],[[7],[3,'coupon']],[3,'discountInfo']],[3,'info']],[1,0]],[3,'discountRate']],[1,100]]],[1,3]]],[3,'decimal']])
Z(z[7])
Z(z[8])
Z(z[9])
Z([[6],[[12],[[6],[[7],[3,'utils']],[3,'fixedDecimal']],[[5],[[5],[[2,'*'],[[6],[[7],[3,'item']],[3,'discountRate']],[1,100]]],[1,3]]],[3,'decimal']])
Z(z[12])
Z([[6],[[7],[3,'coupon']],[3,'isFunCoupon']])
Z([[2,'&&'],[[2,'&&'],[[2,'=='],[[7],[3,'mode']],[1,1]],[[6],[[7],[3,'coupon']],[3,'isShowGoods']]],[[2,'=='],[[6],[[7],[3,'coupon']],[3,'useableCouponStatus']],[1,2]]])
Z([[6],[[6],[[7],[3,'coupon']],[3,'ticketPurchase']],[3,'isGoodsLoaded']])
Z([[2,'!'],[[6],[[6],[[7],[3,'coupon']],[3,'ticketPurchase']],[3,'isGoodsError']]])
Z([[2,'&&'],[[2,'>'],[[6],[[6],[[6],[[7],[3,'coupon']],[3,'ticketPurchase']],[3,'goodsNoWrap']],[3,'length']],[1,0]],[[2,'!'],[[7],[3,'isPinGou']]]])
Z([3,'navigateToTicketPurchase'])
Z([3,'true'])
Z(z[23])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'getCDkey']],[[6],[[7],[3,'coupon']],[3,'canBeShare']]],[[2,'!='],[[6],[[7],[3,'shareBtnInfo']],[3,'state']],[1,3]]])
Z(z[29])
Z(z[29])
Z(z[29])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'=='],[[7],[3,'mode']],[1,1]],[[2,'||'],[[2,'=='],[[6],[[7],[3,'coupon']],[3,'tabIndex']],[1,0]],[[2,'&&'],[[2,'=='],[[6],[[7],[3,'coupon']],[3,'tabIndex']],[1,1]],[[6],[[7],[3,'coupon']],[3,'canBeShare']]]]],[[2,'!='],[[6],[[7],[3,'coupon']],[3,'couponTypeNum']],[1,4]]],[[2,'!='],[[6],[[7],[3,'coupon']],[3,'couponTypeNum']],[1,5]]],[[2,'!='],[[6],[[7],[3,'coupon']],[3,'couponTypeNum']],[1,9]]],[[2,'!='],[[6],[[7],[3,'coupon']],[3,'couponTypeNum']],[1,10]]],[[2,'!'],[[6],[[7],[3,'coupon']],[3,'isNewPingou']]]],[[2,'!'],[[2,'&&'],[[2,'=='],[[6],[[7],[3,'coupon']],[3,'coupontype']],[1,2]],[[2,'=='],[[6],[[7],[3,'coupon']],[3,'couponStyle']],[1,2]]]]],[[2,'!'],[[2,'&&'],[[2,'=='],[[6],[[7],[3,'coupon']],[3,'couponTypeNum']],[1,6]],[[2,'!'],[[7],[3,'isPinGou']]]]]],[[6],[[7],[3,'coupon']],[3,'isShowUseBtn']]])
Z([[2,'=='],[[6],[[7],[3,'coupon']],[3,'couponKind']],[1,0]])
Z([3,'xcoupon_opera'])
Z(z[29])
Z([3,'navigateToGoodsCategory'])
Z([3,'xcoupon_opera_item'])
Z(z[27])
Z([[2,'&&'],[[2,'&&'],[[2,'!='],[[6],[[7],[3,'coupon']],[3,'couponTypeNum']],[1,4]],[[2,'!='],[[6],[[7],[3,'coupon']],[3,'couponTypeNum']],[1,5]]],[[2,'!'],[[6],[[7],[3,'coupon']],[3,'isNewPingou']]]])
Z([[2,'!='],[[6],[[7],[3,'coupon']],[3,'useableCouponStatus']],[1,2]])
Z(z[35])
Z(z[29])
Z(z[26])
Z(z[38])
Z(z[27])
Z([[2,'&&'],[[6],[[7],[3,'coupon']],[3,'isShowUseBtn']],[[2,'!'],[[6],[[7],[3,'coupon']],[3,'isNewPingou']]]])
Z([[2,'&&'],[[2,'=='],[[7],[3,'mode']],[1,1]],[[2,'=='],[[6],[[7],[3,'coupon']],[3,'state']],[1,10]]])
Z([[2,'=='],[[7],[3,'mode']],[1,2]])
Z([3,'xcoupon_explain'])
Z([[2,'||'],[[2,'||'],[[2,'=='],[[6],[[7],[3,'coupon']],[3,'couponTypeNum']],[1,2]],[[2,'=='],[[6],[[7],[3,'coupon']],[3,'couponTypeNum']],[1,8]]],[[2,'=='],[[6],[[7],[3,'coupon']],[3,'couponTypeNum']],[1,10]]])
Z([3,'xcoupon_explain_r'])
Z([[2,'||'],[[2,'||'],[[2,'=='],[[6],[[7],[3,'coupon']],[3,'couponTypeNum']],[1,2]],[[2,'=='],[[6],[[7],[3,'coupon']],[3,'couponTypeNum']],[1,10]]],[[6],[[7],[3,'couponn']],[3,'isPinGouDiscount']]])
Z(z[8])
Z(z[9])
Z(z[19])
Z([[2,'=='],[[6],[[7],[3,'coupon']],[3,'isOverlay']],[1,2]])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'coupon']],[3,'isFullPlayform']]],[[6],[[7],[3,'coupon']],[3,'platFormInfo']]])
Z([[2,'&&'],[[2,'=='],[[6],[[7],[3,'coupon']],[3,'areaType']],[1,2]],[[6],[[7],[3,'coupon']],[3,'areaDesc']]])
Z([[2,'!'],[[2,'!'],[[6],[[7],[3,'coupon']],[3,'conerStyle']]]])
Z([[6],[[7],[3,'coupon']],[3,'isFamilyCoupon']])
})(__WXML_GLOBAL__.ops_cached.$gwx18_1);return __WXML_GLOBAL__.ops_cached.$gwx18_1
}
function gz$gwx18_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx18_2)return __WXML_GLOBAL__.ops_cached.$gwx18_2
__WXML_GLOBAL__.ops_cached.$gwx18_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'modal_alert'])
Z([3,'closeModalAlert'])
Z([a,[3,'modal_alert_container '],[[2,'?:'],[[6],[[7],[3,'modal']],[3,'showMask']],[1,'modal_alert_mask'],[1,'']]])
Z([[2,'!'],[[7],[3,'modalToggle']]])
Z([a,[3,'margin-top: '],[[7],[3,'navHeight']],[3,'px;']])
Z([3,'tapModalAlert'])
Z(z[0])
Z([[6],[[7],[3,'modal']],[3,'showClose']])
Z([[6],[[7],[3,'modal']],[3,'title']])
Z([[6],[[7],[3,'modal']],[3,'icon']])
Z([[2,'&&'],[[6],[[7],[3,'modal']],[3,'tip']],[[2,'!='],[[6],[[6],[[7],[3,'modal']],[3,'tip']],[3,'length']],[1,0]]])
Z([[2,'&&'],[[6],[[7],[3,'modal']],[3,'content']],[[2,'!='],[[6],[[6],[[7],[3,'modal']],[3,'content']],[3,'length']],[1,0]]])
Z([[6],[[7],[3,'modal']],[3,'sub']])
Z([[2,'&&'],[[6],[[7],[3,'modal']],[3,'btns']],[[2,'!='],[[6],[[6],[[7],[3,'modal']],[3,'btns']],[3,'length']],[1,0]]])
})(__WXML_GLOBAL__.ops_cached.$gwx18_2);return __WXML_GLOBAL__.ops_cached.$gwx18_2
}
function gz$gwx18_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx18_3)return __WXML_GLOBAL__.ops_cached.$gwx18_3
__WXML_GLOBAL__.ops_cached.$gwx18_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'card_expired_tpl'])
})(__WXML_GLOBAL__.ops_cached.$gwx18_3);return __WXML_GLOBAL__.ops_cached.$gwx18_3
}
function gz$gwx18_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx18_4)return __WXML_GLOBAL__.ops_cached.$gwx18_4
__WXML_GLOBAL__.ops_cached.$gwx18_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'card_zero'])
})(__WXML_GLOBAL__.ops_cached.$gwx18_4);return __WXML_GLOBAL__.ops_cached.$gwx18_4
}
function gz$gwx18_5(){
if( __WXML_GLOBAL__.ops_cached.$gwx18_5)return __WXML_GLOBAL__.ops_cached.$gwx18_5
__WXML_GLOBAL__.ops_cached.$gwx18_5=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'ecard_useable_tpl'])
})(__WXML_GLOBAL__.ops_cached.$gwx18_5);return __WXML_GLOBAL__.ops_cached.$gwx18_5
}
function gz$gwx18_6(){
if( __WXML_GLOBAL__.ops_cached.$gwx18_6)return __WXML_GLOBAL__.ops_cached.$gwx18_6
__WXML_GLOBAL__.ops_cached.$gwx18_6=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'jpcard_useable_tpl'])
})(__WXML_GLOBAL__.ops_cached.$gwx18_6);return __WXML_GLOBAL__.ops_cached.$gwx18_6
}
__WXML_GLOBAL__.ops_set.$gwx18=z;
__WXML_GLOBAL__.ops_init.$gwx18=true;
var nv_require=function(){var nnm={"p_./pages/my_pages/coupon_share/utils.wxs":np_0,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./pages/my_pages/coupon_share/coupon/coupon.wxml']={};
f_['./pages/my_pages/coupon_share/coupon/coupon.wxml']['utils'] =f_['./pages/my_pages/coupon_share/utils.wxs'] || nv_require("p_./pages/my_pages/coupon_share/utils.wxs");
f_['./pages/my_pages/coupon_share/coupon/coupon.wxml']['utils']();

f_['./pages/my_pages/coupon_share/coupon_share.wxml']={};
f_['./pages/my_pages/coupon_share/coupon_share.wxml']['utils'] =f_['./pages/my_pages/coupon_share/utils.wxs'] || nv_require("p_./pages/my_pages/coupon_share/utils.wxs");
f_['./pages/my_pages/coupon_share/coupon_share.wxml']['utils']();

f_['./pages/my_pages/coupon_share/utils.wxs'] = nv_require("p_./pages/my_pages/coupon_share/utils.wxs");
function np_0(){var nv_module={nv_exports:{}};function nv_calcCouponsAmount(nv_coupons,nv_page){nv_coupons = nv_coupons || [];nv_page = nv_page || 0;var nv_length = 0;if (nv_page == 0){nv_coupons.nv_forEach((function (nv_item,nv_index){if (nv_item.nv_isFilterShow){nv_length++}}))} else {nv_length = nv_coupons.nv_length};return(nv_length)};function nv_fixedDecimal(nv_price,nv_decimalPlaces){var nv_fPrice = nv_parseFloat(nv_price);if (nv_isNaN(nv_fPrice)){return(({nv_whole:nv_price,nv_int:nv_price,nv_decimal:'',}))};if (typeof nv_decimalPlaces == 'undefined'){nv_decimalPlaces = 2};nv_fPrice = nv_parseFloat(nv_fPrice.nv_toFixed(nv_decimalPlaces));var nv_priceArr = nv_fPrice.nv_toString().nv_split('.');return(({nv_int:nv_priceArr[(0)],nv_decimal:nv_priceArr[(1)] || '',}))};nv_module.nv_exports = ({nv_calcCouponsAmount:nv_calcCouponsAmount,nv_fixedDecimal:nv_fixedDecimal,});return nv_module.nv_exports;}

var x=['./pages/my_pages/coupon_share/coupon/coupon.wxml','./pages/my_pages/coupon_share/modal/modal.wxml','./pages/my_pages/ecard/index/templates/card_unusable_tpl.wxml','./pages/my_pages/ecard/index/templates/card_zero.wxml','./pages/my_pages/ecard/index/templates/ecard_useable_tpl.wxml','./pages/my_pages/ecard/index/templates/jpcard_useable_tpl.wxml'];d_[x[0]]={}
d_[x[0]]["tpl_coupon"]=function(e,s,r,gg){
var z=gz$gwx18_1()
var b=x[0]+':tpl_coupon'
r.wxVkey=b
gg.f=$gdc(f_["./pages/my_pages/coupon_share/coupon/coupon.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',1,e,s,gg)
var cI=_n('view')
_rz(z,cI,'class',2,e,s,gg)
var lK=_n('view')
_rz(z,lK,'class',3,e,s,gg)
var aL=_v()
_(lK,aL)
if(_oz(z,4,e,s,gg)){aL.wxVkey=1
var tM=_v()
_(aL,tM)
if(_oz(z,5,e,s,gg)){tM.wxVkey=1
var bO=_v()
_(tM,bO)
if(_oz(z,6,e,s,gg)){bO.wxVkey=1
}
bO.wxXCkey=1
}
var eN=_v()
_(aL,eN)
if(_oz(z,7,e,s,gg)){eN.wxVkey=1
var oP=_v()
_(eN,oP)
var xQ=function(fS,oR,cT,gg){
var oV=_v()
_(cT,oV)
if(_oz(z,10,fS,oR,gg)){oV.wxVkey=1
}
oV.wxXCkey=1
return cT
}
oP.wxXCkey=2
_2z(z,8,xQ,e,s,gg,oP,'item','index','{{index}}')
}
tM.wxXCkey=1
eN.wxXCkey=1
}
else if(_oz(z,11,e,s,gg)){aL.wxVkey=2
var cW=_v()
_(aL,cW)
if(_oz(z,12,e,s,gg)){cW.wxVkey=1
}
cW.wxXCkey=1
}
else if(_oz(z,13,e,s,gg)){aL.wxVkey=3
var oX=_v()
_(aL,oX)
if(_oz(z,14,e,s,gg)){oX.wxVkey=1
var aZ=_v()
_(oX,aZ)
if(_oz(z,15,e,s,gg)){aZ.wxVkey=1
}
aZ.wxXCkey=1
}
var lY=_v()
_(aL,lY)
if(_oz(z,16,e,s,gg)){lY.wxVkey=1
var t1=_v()
_(lY,t1)
var e2=function(o4,b3,x5,gg){
var f7=_v()
_(x5,f7)
if(_oz(z,19,o4,b3,gg)){f7.wxVkey=1
}
f7.wxXCkey=1
return x5
}
t1.wxXCkey=2
_2z(z,17,e2,e,s,gg,t1,'item','index','{{index}}')
}
oX.wxXCkey=1
lY.wxXCkey=1
}
else{aL.wxVkey=4
var c8=_v()
_(aL,c8)
if(_oz(z,20,e,s,gg)){c8.wxVkey=1
}
c8.wxXCkey=1
}
aL.wxXCkey=1
_(cI,lK)
var oJ=_v()
_(cI,oJ)
if(_oz(z,21,e,s,gg)){oJ.wxVkey=1
}
oJ.wxXCkey=1
_(oB,cI)
var xC=_v()
_(oB,xC)
if(_oz(z,22,e,s,gg)){xC.wxVkey=1
var h9=_v()
_(xC,h9)
if(_oz(z,23,e,s,gg)){h9.wxVkey=1
var o0=_v()
_(h9,o0)
if(_oz(z,24,e,s,gg)){o0.wxVkey=1
var cAB=_v()
_(o0,cAB)
if(_oz(z,25,e,s,gg)){cAB.wxVkey=1
var lCB=_mz(z,'form',['bindsubmit',26,'reportSubmit',1],[],e,s,gg)
var aDB=_v()
_(lCB,aDB)
if(_oz(z,28,e,s,gg)){aDB.wxVkey=1
}
aDB.wxXCkey=1
_(cAB,lCB)
var oBB=_v()
_(cAB,oBB)
if(_oz(z,29,e,s,gg)){oBB.wxVkey=1
var tEB=_v()
_(oBB,tEB)
if(_oz(z,30,e,s,gg)){tEB.wxVkey=1
}
tEB.wxXCkey=1
}
oBB.wxXCkey=1
}
else{cAB.wxVkey=2
var eFB=_v()
_(cAB,eFB)
if(_oz(z,31,e,s,gg)){eFB.wxVkey=1
}
eFB.wxXCkey=1
}
cAB.wxXCkey=1
}
else{o0.wxVkey=2
var bGB=_v()
_(o0,bGB)
if(_oz(z,32,e,s,gg)){bGB.wxVkey=1
}
bGB.wxXCkey=1
}
o0.wxXCkey=1
}
h9.wxXCkey=1
}
var oD=_v()
_(oB,oD)
if(_oz(z,33,e,s,gg)){oD.wxVkey=1
var oHB=_v()
_(oD,oHB)
if(_oz(z,34,e,s,gg)){oHB.wxVkey=1
var xIB=_n('view')
_rz(z,xIB,'class',35,e,s,gg)
var oJB=_v()
_(xIB,oJB)
if(_oz(z,36,e,s,gg)){oJB.wxVkey=1
}
var fKB=_mz(z,'form',['bindsubmit',37,'class',1,'reportSubmit',2],[],e,s,gg)
var cLB=_v()
_(fKB,cLB)
if(_oz(z,40,e,s,gg)){cLB.wxVkey=1
}
cLB.wxXCkey=1
_(xIB,fKB)
oJB.wxXCkey=1
_(oHB,xIB)
}
else{oHB.wxVkey=2
var hMB=_v()
_(oHB,hMB)
if(_oz(z,41,e,s,gg)){hMB.wxVkey=1
var oNB=_n('view')
_rz(z,oNB,'class',42,e,s,gg)
var cOB=_v()
_(oNB,cOB)
if(_oz(z,43,e,s,gg)){cOB.wxVkey=1
}
var oPB=_mz(z,'form',['bindsubmit',44,'class',1,'reportSubmit',2],[],e,s,gg)
var lQB=_v()
_(oPB,lQB)
if(_oz(z,47,e,s,gg)){lQB.wxVkey=1
}
lQB.wxXCkey=1
_(oNB,oPB)
cOB.wxXCkey=1
_(hMB,oNB)
}
hMB.wxXCkey=1
}
oHB.wxXCkey=1
}
var fE=_v()
_(oB,fE)
if(_oz(z,48,e,s,gg)){fE.wxVkey=1
}
var cF=_v()
_(oB,cF)
if(_oz(z,49,e,s,gg)){cF.wxVkey=1
var aRB=_n('view')
_rz(z,aRB,'class',50,e,s,gg)
var tSB=_v()
_(aRB,tSB)
if(_oz(z,51,e,s,gg)){tSB.wxVkey=1
var xWB=_n('view')
_rz(z,xWB,'class',52,e,s,gg)
var oXB=_v()
_(xWB,oXB)
if(_oz(z,53,e,s,gg)){oXB.wxVkey=1
}
else{oXB.wxVkey=2
var fYB=_v()
_(oXB,fYB)
var cZB=function(o2B,h1B,c3B,gg){
var l5B=_v()
_(c3B,l5B)
if(_oz(z,56,o2B,h1B,gg)){l5B.wxVkey=1
}
l5B.wxXCkey=1
return c3B
}
fYB.wxXCkey=2
_2z(z,54,cZB,e,s,gg,fYB,'item','index','{{index}}')
}
oXB.wxXCkey=1
_(tSB,xWB)
}
var eTB=_v()
_(aRB,eTB)
if(_oz(z,57,e,s,gg)){eTB.wxVkey=1
}
var bUB=_v()
_(aRB,bUB)
if(_oz(z,58,e,s,gg)){bUB.wxVkey=1
}
var oVB=_v()
_(aRB,oVB)
if(_oz(z,59,e,s,gg)){oVB.wxVkey=1
}
tSB.wxXCkey=1
eTB.wxXCkey=1
bUB.wxXCkey=1
oVB.wxXCkey=1
_(cF,aRB)
}
var hG=_v()
_(oB,hG)
if(_oz(z,60,e,s,gg)){hG.wxVkey=1
}
var oH=_v()
_(oB,oH)
if(_oz(z,61,e,s,gg)){oH.wxVkey=1
}
xC.wxXCkey=1
oD.wxXCkey=1
fE.wxXCkey=1
cF.wxXCkey=1
hG.wxXCkey=1
oH.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx18_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
d_[x[1]]["modal_alert"]=function(e,s,r,gg){
var z=gz$gwx18_2()
var b=x[1]+':modal_alert'
r.wxVkey=b
gg.f=$gdc(f_["./pages/my_pages/coupon_share/modal/modal.wxml"],"",1)
if(p_[b]){_wl(b,x[1]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['catchtap',1,'class',1,'hidden',2,'style',3],[],e,s,gg)
var xC=_mz(z,'view',['catchtap',5,'class',1],[],e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,7,e,s,gg)){oD.wxVkey=1
}
var fE=_v()
_(xC,fE)
if(_oz(z,8,e,s,gg)){fE.wxVkey=1
}
var cF=_v()
_(xC,cF)
if(_oz(z,9,e,s,gg)){cF.wxVkey=1
}
var hG=_v()
_(xC,hG)
if(_oz(z,10,e,s,gg)){hG.wxVkey=1
}
var oH=_v()
_(xC,oH)
if(_oz(z,11,e,s,gg)){oH.wxVkey=1
var oJ=_v()
_(oH,oJ)
if(_oz(z,12,e,s,gg)){oJ.wxVkey=1
}
oJ.wxXCkey=1
}
var cI=_v()
_(xC,cI)
if(_oz(z,13,e,s,gg)){cI.wxVkey=1
}
oD.wxXCkey=1
fE.wxXCkey=1
cF.wxXCkey=1
hG.wxXCkey=1
oH.wxXCkey=1
cI.wxXCkey=1
_(oB,xC)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m1=function(e,s,r,gg){
var z=gz$gwx18_2()
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
d_[x[2]]["card_expired_tpl"]=function(e,s,r,gg){
var z=gz$gwx18_3()
var b=x[2]+':card_expired_tpl'
r.wxVkey=b
gg.f=$gdc(f_["./pages/my_pages/ecard/index/templates/card_unusable_tpl.wxml"],"",1)
if(p_[b]){_wl(b,x[2]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m2=function(e,s,r,gg){
var z=gz$gwx18_3()
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[3]]={}
d_[x[3]]["card_zero"]=function(e,s,r,gg){
var z=gz$gwx18_4()
var b=x[3]+':card_zero'
r.wxVkey=b
gg.f=$gdc(f_["./pages/my_pages/ecard/index/templates/card_zero.wxml"],"",1)
if(p_[b]){_wl(b,x[3]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m3=function(e,s,r,gg){
var z=gz$gwx18_4()
return r
}
e_[x[3]]={f:m3,j:[],i:[],ti:[],ic:[]}
d_[x[4]]={}
d_[x[4]]["ecard_useable_tpl"]=function(e,s,r,gg){
var z=gz$gwx18_5()
var b=x[4]+':ecard_useable_tpl'
r.wxVkey=b
gg.f=$gdc(f_["./pages/my_pages/ecard/index/templates/ecard_useable_tpl.wxml"],"",1)
if(p_[b]){_wl(b,x[4]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m4=function(e,s,r,gg){
var z=gz$gwx18_5()
return r
}
e_[x[4]]={f:m4,j:[],i:[],ti:[],ic:[]}
d_[x[5]]={}
d_[x[5]]["jpcard_useable_tpl"]=function(e,s,r,gg){
var z=gz$gwx18_6()
var b=x[5]+':jpcard_useable_tpl'
r.wxVkey=b
gg.f=$gdc(f_["./pages/my_pages/ecard/index/templates/jpcard_useable_tpl.wxml"],"",1)
if(p_[b]){_wl(b,x[5]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m5=function(e,s,r,gg){
var z=gz$gwx18_6()
return r
}
e_[x[5]]={f:m5,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx18";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx18();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/my_pages/coupon_share/coupon/coupon.wxml'] = [$gwx18, './pages/my_pages/coupon_share/coupon/coupon.wxml'];else __wxAppCode__['pages/my_pages/coupon_share/coupon/coupon.wxml'] = $gwx18( './pages/my_pages/coupon_share/coupon/coupon.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/my_pages/coupon_share/modal/modal.wxml'] = [$gwx18, './pages/my_pages/coupon_share/modal/modal.wxml'];else __wxAppCode__['pages/my_pages/coupon_share/modal/modal.wxml'] = $gwx18( './pages/my_pages/coupon_share/modal/modal.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/my_pages/ecard/index/templates/card_unusable_tpl.wxml'] = [$gwx18, './pages/my_pages/ecard/index/templates/card_unusable_tpl.wxml'];else __wxAppCode__['pages/my_pages/ecard/index/templates/card_unusable_tpl.wxml'] = $gwx18( './pages/my_pages/ecard/index/templates/card_unusable_tpl.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/my_pages/ecard/index/templates/card_zero.wxml'] = [$gwx18, './pages/my_pages/ecard/index/templates/card_zero.wxml'];else __wxAppCode__['pages/my_pages/ecard/index/templates/card_zero.wxml'] = $gwx18( './pages/my_pages/ecard/index/templates/card_zero.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/my_pages/ecard/index/templates/ecard_useable_tpl.wxml'] = [$gwx18, './pages/my_pages/ecard/index/templates/ecard_useable_tpl.wxml'];else __wxAppCode__['pages/my_pages/ecard/index/templates/ecard_useable_tpl.wxml'] = $gwx18( './pages/my_pages/ecard/index/templates/ecard_useable_tpl.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/my_pages/ecard/index/templates/jpcard_useable_tpl.wxml'] = [$gwx18, './pages/my_pages/ecard/index/templates/jpcard_useable_tpl.wxml'];else __wxAppCode__['pages/my_pages/ecard/index/templates/jpcard_useable_tpl.wxml'] = $gwx18( './pages/my_pages/ecard/index/templates/jpcard_useable_tpl.wxml' );
	;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/my_pages/accountv2/clickPtag.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function a(a){return a&&a.__esModule?a:{default:a}}function e(a,e){if(!(a instanceof e))throw new TypeError("Cannot call a class as a function")}Object.defineProperty(exports,"__esModule",{value:!0});var t=function(){function a(a,e){for(var t=0;t<e.length;t++){var d=e[t];d.enumerable=d.enumerable||!1,d.configurable=!0,"value"in d&&(d.writable=!0),Object.defineProperty(a,d.key,d)}}return function(e,t,d){return t&&a(e.prototype,t),d&&a(e,d),e}}(),d=a(require("../../../common/wxcontext")),u=a(require("../../../api/Ptag/report_manager_wqvue")),n=function(){function a(){e(this,a)}return t(a,[{key:"sendMobileCode",value:function(){d.default.isXCX?u.default.addPtag("7597.5.12"):u.default.addPtag("7597.4.12")}},{key:"accountLogin",value:function(){d.default.isXCX?u.default.addPtag("7597.5.3"):u.default.addPtag("7597.4.3")}},{key:"mobileLogin",value:function(){d.default.isXCX?u.default.addPtag("7597.5.4"):u.default.addPtag("7597.4.4")}},{key:"mobileLoginButton",value:function(){d.default.isXCX?u.default.addPtag("7597.5.31"):u.default.addPtag("7597.4.32")}},{key:"findPassword",value:function(){d.default.isXCX?u.default.addPtag("7597.5.8"):u.default.addPtag("7597.4.8")}},{key:"policyPageInMessage",value:function(){d.default.isXCX?u.default.addPtag("7597.5.6"):u.default.addPtag("7597.4.6")}},{key:"policyPageInAccount",value:function(){d.default.isXCX?u.default.addPtag("7597.5.10"):u.default.addPtag("7597.4.10")}},{key:"registerPage",value:function(){u.default.addPtag("7597.5.6")}},{key:"captchaLoadAt16807",value:function(){u.default.addPtag("7597.2.50")}},{key:"accountLoginButton",value:function(){d.default.isXCX?u.default.addPtag("7597.5.30"):u.default.addPtag("7597.4.31")}},{key:"jcapFailureAt16807",value:function(){d.default.isXCX?u.default.addPtag("7597.5.54"):u.default.addPtag("7597.4.52")}},{key:"jcapFaileAt16807InMobile",value:function(){d.default.isXCX?u.default.addPtag("7597.5.54"):u.default.addPtag("7597.4.52")}},{key:"jcapFaileAt16807InVerifyCode",value:function(){d.default.isXCX?u.default.addPtag("7597.5.54"):u.default.addPtag("7597.4.52")}},{key:"helpClick",value:function(){d.default.isXCX?u.default.addPtag("7597.5.23"):u.default.addPtag("7597.4.23")}},{key:"jdLoginAssociateFail",value:function(){u.default.addPtag("7597.4.15")}},{key:"jdappLoginAlert",value:function(){u.default.addPtag("7597.4.14")}},{key:"jdLoginEntry",value:function(){u.default.addPtag("7597.4.2")}},{key:"setPasswordButton",value:function(){d.default.isXCX?u.default.addPtag("7597.5.59"):u.default.addPtag("7597.4.56")}},{key:"ignoreSetPasswordButton",value:function(){d.default.isXCX?u.default.addPtag("7597.5.60"):u.default.addPtag("7597.4.57")}},{key:"verifyCodeCancelAtSetPsd",value:function(){u.default.addPtag("7597.5.26")}},{key:"verifyCodeConfirmAtSetPsd",value:function(){u.default.addPtag("7597.5.25")}},{key:"switchAccLaterBtn",value:function(){d.default.isXCX?u.default.addPtag("7597.5.68"):u.default.addPtag("7597.4.65")}},{key:"switchAccNowBtn",value:function(){d.default.isXCX?u.default.addPtag("7597.5.67"):u.default.addPtag("7597.4.64")}},{key:"verifycodeConfirm",value:function(){d.default.isXCX?u.default.addPtag("7597.5.64"):u.default.addPtag("7597.4.61")}},{key:"verifycodeConcel",value:function(){d.default.isXCX?u.default.addPtag("7597.5.65"):u.default.addPtag("7597.4.62")}},{key:"verifyCodeInWxLogin",value:function(){d.default.isXCX&&u.default.addPtag("7597.5.15")}},{key:"verifyCodeInSetPsd",value:function(){d.default.isXCX&&u.default.addPtag("7597.5.63")}},{key:"wechatLoginGetPhoneNumber",value:function(){d.default.isXCX&&u.default.addPtag("7597.5.33")}},{key:"wechatLoginRefuseGetPhone",value:function(){d.default.isXCX&&u.default.addPtag("7597.5.34")}},{key:"wechatLoginBtn",value:function(){d.default.isXCX&&u.default.addPtag("7597.5.2")}},{key:"verifyCodeCancelAtWechatLogin",value:function(){d.default.isXCX&&u.default.addPtag("7597.5.26")}},{key:"verifyCodeConfirmAtWechatLogin",value:function(){d.default.isXCX&&u.default.addPtag("7597.5.25")}}],[{key:"getInstance",value:function(){return a.instance||(a.instance=new a),a.instance}}]),a}();exports.default=n;
},{isPage:false,isComponent:false,currentFile:'pages/my_pages/accountv2/clickPtag.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/my_pages/accountv2/components/account-login/page.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function t(t){return t&&t.__esModule?t:{default:t}}Object.defineProperty(exports,"__esModule",{value:!0});var e=t(require("./store")),n=function(t){if(t&&t.__esModule)return t;var e={};if(null!=t)for(var n in t)Object.prototype.hasOwnProperty.call(t,n)&&(e[n]=t[n]);return e.default=t,e}(require("../../../../../common/toast/toast")),s=t(require("../../../../../common/wxcontext")),i=t(require("../../utils")),o=require("../../ptag"),a=require("@base/function"),c=require("../../zwx"),h=o.SetPtag.getInstance(),u={properties:{env:{type:Object,default:function(){return{}}}},data:{appid:1000125,passwordTimer:null,jcapPlugin:null,isAccDone:!1,isAccPassDone:!1},store:e.default,attached:function(){this.jcapPlugin=this.selectComponent("#myJcapPlugin"),c.pasLogIns.pv()},methods:{findPassword:function(t){c.pasLogIns.click({eid:"W_jdgwxcx_PassLogin_ForgetPass"}),this.$root.findPassword(t)},handleAccFocus:function(t){var e=(t.xcxEvent||t).target.dataset.type;this.handleCommonFocus(!1,e),this.handleCommonFocus(!1,1),this.handleInputFocus(!0,e)},handlePassFocus:function(t){var e=(t.xcxEvent||t).target.dataset.type;this.handleCommonFocus(!1,e),this.handleCommonFocus(!1,0),this.handleInputFocus(!0,e)},handleAccountIn:function(t){var e=t.xcxEvent||t,n=e.detail.value.trim(),s=e.target.dataset.type;this.changeAllCloseBtnTips(t),this.setInputValue(n,s),this.showErrBgFn(!1,1),this.showErrTipsFn(!1,1),n.length?(this.isAccDone=!0,this.isAccPassDone&&this.showAccSubmitBgFn(!0)):(this.isAccDone=!1,this.showAccSubmitBgFn(!1))},handlePasswordIn:(0,a.throttle)(function(t){var e=t.xcxEvent||t,n=e.detail.value.trim(),s=e.target.dataset.type;this.changeAllCloseBtnTips(t),this.setInputValue(n,s),this.showErrBgFn(!1,0),this.showErrTipsFn(!1,0),n.length?(this.isAccPassDone=!0,this.isAccDone&&this.showAccSubmitBgFn(!0)):(this.isAccPassDone=!1,this.showAccSubmitBgFn(!1),this.showSeeStatus(!0))},50),handleAccountNum:function(t){this.isAccDone=!1,this.handleAllCloseBtn(t)},handlePasswordNum:function(t){this.isAccPassDone=!1,this.handleAllCloseBtn(t)},handleAllCloseBtn:function(t){var e=this,n=(t.xcxEvent||t).target.dataset.type;this.showErrTipsFn(!1,n),this.showErrBgFn(!1,n),this.showCloseBtnFn(!1,n),this.$setTimeout(function(){e.changeInputApp(n)},50)},showAlertTips:function(t){this.$root.setBindAlert("relatedAccount",!0)},handlePasswordSeen:function(t){this.showSee?this.showSeeStatus(!1):this.showSeeStatus(!0),this.pasInputType?this.modifyPasInputType(!1):this.modifyPasInputType(!0)},handleAccLogin:(0,a.throttle)(function(t){var e=this,i="",o="";c.pasLogIns.click({eid:"W_jdgwxcx_PassLogin_Login"}),this.$setTimeout(function(){if(s.default.isXCX?(i=e.inputVal0,o=e.inputVal1):(i=document.querySelector("#acLoginAccount").value,o=document.querySelector("#acLoginPassword").value,e.inputVal0=i,e.inputVal1=o),i.length&&o.length)e.$root.isSelectProtocal?e.checkAccLoginRule(t):(h.exposure("protocalTipShow"),e.$root.isShowProtocalTip=!0);else{n.show({icon:n.ICON.INFO,content:"请输入账户、密码后再提交",page:e.$root})}},50)},500),checkAccLoginRule:(0,a.throttle)(function(t){function e(){var t={passwd:c,channel:i.default.getEnv(),username:a,veriToken:w,codeSession:f,veritype:10,authtype:10,codeApp:p,fp:g.fp,eid:g.eid,index:l.keyIndex,sceneid:r.sceneid};this.$root.judgeLogin(t,"account",this)}var o=this,a=this.inputVal0,c=this.inputVal1,u=this.$root,r=u.bindObj,l=u.rsaObj,d=u.downgrade;"account"===r.mode&&h.exposure("accountLogin");var p=1000126,g=i.default.getJdEid(),f="",w="";h.click("accountLoginButton"),s.default.isXCX?d.isUseTwiceVerify&&s.default.isWXXCX?this.$root.initCodeSession(this.appid,this).catch(function(t){n.show({icon:n.ICON.INFO,content:"登录失败，请稍后再试",page:o.$root})}):this.handleLoginParam():d.isUseTwiceVerify?this.$root.initH5CodeSession(p,function(t,s){f=s&&s.sessionId,w=s&&s.vt,f&&w?e.call(o):n.show({icon:n.ICON.INFO,content:"验证码发送失败，请重新发送",page:o.$root})}):e.call(this)},1500),sendErrShow:function(t){arguments.length>1&&void 0!==arguments[1]&&arguments[1];var e=arguments[2];this.dealVerifyErrTips(!0,t,e),this.showErrBgFn(!0,e)},changeAllCloseBtnTips:function(t){var e=t.xcxEvent||t,n=e.detail.value.trim(),s=e.target.dataset.type;n.length?this.showCloseBtnFn(!0,s):this.showCloseBtnFn(!1,s)},handleInputBlur:function(t){var e=t.xcxEvent||t,n=e.target.dataset.type,s=e.detail.value.trim();this.setInputValue(s,n),this.handleInputFocus(!1,n)},handleCommonFocus:function(t,e){this.showErrTipsFn(!1,e),this.showErrBgFn(!1,e)},handleAutoFill:function(t){var e=this,n=null;n=t+"Timer",n=this.$setTimeout(function s(){var i=e.inputVal0,o=e.inputVal1;i&&i.length&&o&&o.length?(e.showCloseBtnFn(!0,0),e.showCloseBtnFn(!0,1),e.isAccDone=!0,e.isAccPassDone=!0,e.showAccSubmitBgFn(!0),this.$clearTimeout(n)):(e.isAccDone=!1,e.isAccPassDone=!1,n=this.$setTimeout(s,250),"account"===t?e.accountTimer=n:e.passwordTimer=n)},1e3)},onSuccess:function(t){var e=t.detail;0==e.code&&this.handleLoginParam(e)},onJcapLoad:function(t){h.exposure("jcapLoad")},onJcapCancel:function(t){},onFailure:function(t){var e=this;switch(+t.detail.code){case 16807:h.click("jcapFailureAt16807");break;case 16808:this.$root.initCodeSession(this.appid,this).catch(function(t){n.show({icon:n.ICON.INFO,content:"登录失败，请稍后试试",page:e.$root})});break;case 16801:case 16802:default:h.exposure("jcapFailure"),n.show({icon:n.ICON.INFO,content:"登录失败，请稍后再试～",page:this.$root})}},changeMode:function(){this.$root.showLogin="mobile"},handleLoginParam:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},e=this.inputVal0,n=this.inputVal1,s=this.$root,o=s.bindObj,a=s.rsaObj,c={channel:i.default.getEnv({shorthand:!1}),authtype:10,veritype:10,sceneid:o.sceneid,index:a.keyIndex,username:e,passwd:n,codeSession:this.sessionId,veriToken:t.vt||"",codeApp:this.appid};this.$root.judgeLogin(c,"account",this)}}};exports.default=u;
},{isPage:false,isComponent:false,currentFile:'pages/my_pages/accountv2/components/account-login/page.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/my_pages/accountv2/components/account-login/store.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var s=function(s){return s&&s.__esModule?s:{default:s}}(require("../../../../../common/wxcontext"));exports.default=function(){return{state:{showSucTips1:!1,wrongPsdMax:!1,wrongPsdMin:!1,wrongText:"",wrongNumText:"",showRelTips:!1,pasInputType:!0,showSee:!1,showAccSubmitBg:!1,inputFocus0:!1,inputFocus1:!1,showCloseBtn0:!1,showCloseBtn1:!1,inputVal0:"",inputVal1:"",showErrBg0:!1,showErrBg1:!1,showErrTips0:!1,showErrTips1:!1,sessionId:""},actions:{showErrTipsFn:function(s,t){this["showErrTips"+t]=s},showErrBgFn:function(s,t){this["showErrBg"+t]=s},showCloseBtnFn:function(s,t){this["showCloseBtn"+t]=s},handleInputFocus:function(s,t){this["inputFocus"+t]=s},setInputValue:function(s,t){this["inputVal"+t]=s},showAccSubmitBgFn:function(s){this.showAccSubmitBg=s},changeInputApp:function(t){var n=this;if(this["inputVal"+t]="",s.default.isXCX)this.$setTimeout(function(){n["inputFocus"+t]=!0},500);else switch(+t){case 0:document.querySelector("#acLoginAccount").focus();break;case 1:document.querySelector("#acLoginPassword").focus()}},showSeeStatus:function(s){this.showSee=s},modifyPasInputType:function(s){this.pasInputType=s},setLoginErrTips:function(s,t,n){switch("DOM"===s?this.showRelTips=!0:(this.setWrongText(s),this.showRelTips=!1),n){case"Max":this.wrongPsdMax=!0,this.wrongPsdMin=!1;break;case"Min":this.wrongPsdMax=!1,this.wrongPsdMin=!0;break;default:this.wrongPsdMax=!1,this.wrongPsdMin=!1}this.showErrBgFn(!0,t),this.showErrTipsFn(!0,t)},setWrongText:function(s){this.wrongText=s},dealVerifyErrTips:function(s,t,n){this.setWrongText(t),this.showSucTips1=!1,this.showErrTipsFn(s,n)}}}};
},{isPage:false,isComponent:false,currentFile:'pages/my_pages/accountv2/components/account-login/store.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/my_pages/accountv2/components/bind-alert/page.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function t(t){return t&&t.__esModule?t:{default:t}}Object.defineProperty(exports,"__esModule",{value:!0});var e=t(require("./store")),l=t(require("../../../../../common/wxcontext")),i={store:e.default,properties:{showAlert:{type:Boolean,default:!1},type:{type:String,default:""}},watch:{showAlert:function(t,e){t&&this.handleAlert()}},methods:{handleAlert:function(){var t=this.showAlert,e=this.type,l={relatedAccount:{title:"京东账户已绑定其他微信或QQ号",subtitleLCls:!0,subtitleL:"一个京东账户只能绑定一个微信或QQ号。您的京东账户已绑定了其他微信或QQ号。您可以登录京东APP或电脑端京东",subtitleRemind:"( www.jd.com )",subtitleR:"或拨打京东客服电话解除绑定，解除后再尝试绑定当前微信或QQ号。",customService:!0,showAlert:t},invalidAccount:{title:"京东账户被锁定",subtitleL:"您的账户因为安全原因被暂时锁定。请将账户和联系方式发送至",subtitleRemind:"shensu@jd.com",subtitleR:"，客服将尽快联系您处理问题",showAlert:t},invalidAccountWe:{title:"京东账户被锁定",subtitleL:"您的手机号码关联的京东账户因为安全原因被暂时锁定。请将账户和联系方式发送至",subtitleRemind:"shensu@jd.com",subtitleR:"，客服将尽快联系您处理问题",showAlert:t},lockAccount:{title:"该账户已申请注销",subtitleL:"注销申请正在审核中，如需取消，请到电脑端京东",subtitleRemind:"( www.jd.com )",subtitleR:"登录账户按照提示操作。您也可更换其他账户登录",showAlert:t},logoutAccErr:{title:"该账户注销申请未通过",subtitleL:"如需继续使用京东或重新发起注销申请，请到电脑端京东",subtitleRemind:"( www.jd.com )",subtitleR:"登录账户按照提示操作。您也可更换其他账户登录",showAlert:t},specialAccountType:{title:"登录提醒",subtitleL:"您的账号为特殊类型（企业、商家账号等），无法在本页面登录，请使用您的个人账号进行登录",showAlert:t},lockoffAccount:{title:"京东账户已注销",subtitleL:"该账户已经注销了，请更换账户登录或重新注册",showAlert:t},ipBlacklist:{title:"温馨提示",subtitleL:"您的IP服务受到限制，请联系客服处理",customService:!0,showAlert:t},frozenAccount:{title:"京东账户被冻结",subtitleL:"您的账户因安全原因被暂时锁定，请到电脑端京东",subtitleRemind:"( www.jd.com )",subtitleR:"登录账户按照提示操作。您也可更换其他账户登录",showAlert:t},frozenAccountWe:{title:"京东账户被冻结",subtitleL:"该手机号关联的京东账户因安全原因被暂时锁定，请到电脑端京东",subtitleRemind:"( www.jd.com )",subtitleR:"登录账户按照提示操作。您也可更换其他手机号登录",showAlert:t},noVerifyWay:{title:"账户存在异常",subtitleL:"为了您的账户安全，请联系客服处理",customService:!0,showAlert:t},businessAccount:{title:"账户存在异常",subtitleL:"您登录的账号不是个人账号，请注册或登录个人账号",customService:!0,showAlert:t},indepentLogout:{title:"账户存在异常",subtitleL:"该账号在当前应用已注销，如需继续使用请至App端重新注册，并在解除原账号与微信绑定关系后，使用账号密码登录",customService:!0,showAlert:t},userMsgLeakage:{title:"账户存在异常",subtitleL:"您的账户存在安全风险，请使用常用手机或电脑登录，或联系客服处理",customService:!0,showAlert:t}};this.serviceNum="userMsgLeakage"===e?"4006520229":"950618";for(var i in l)e===i&&this.setBindAlert(l[i])},closeAlertTips:function(){this.$root.showAlert=!1},makePhoneCall:function(t){var e=t.xcxEvent||t,i=(e.currentTarget?e.currentTarget.dataset:e.target.dataset).tel;l.default.isXCX?wx.makePhoneCall({phoneNumber:i}):window.location.href="tel:"+this.serviceNum}}};exports.default=i;
},{isPage:false,isComponent:false,currentFile:'pages/my_pages/accountv2/components/bind-alert/page.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/my_pages/accountv2/components/bind-alert/store.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});exports.default=function(){return{state:{title:"",subtitleLCls:!1,subtitleL:"",subtitleRemind:"",subtitleR:"",serviceNum:"950618",customService:!1},actions:{setBindAlert:function(t){var e=t.title,s=t.subtitleLCls,i=t.subtitleL,l=t.subtitleRemind,u=t.customService,r=t.subtitleR,b=t.showAlert;this.title=e,this.subtitleLCls=s||!1,this.subtitleL=i,this.subtitleRemind=l||"",this.subtitleR=r||"",this.customService=u||!1,this.showAlert=b}}}};
},{isPage:false,isComponent:false,currentFile:'pages/my_pages/accountv2/components/bind-alert/store.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/my_pages/accountv2/components/bind-coupon/model.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){return e&&e.__esModule?e:{default:e}}Object.defineProperty(exports,"__esModule",{value:!0});var t=function(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var r in e)Object.prototype.hasOwnProperty.call(e,r)&&(t[r]=e[r]);return t.default=e,t}(require("../../../../../common/login/loginv1")),r=e(require("../../../../../common/wxcontext")),o=require("../../../../../common/request/request"),n=e(require("../../../../../libs/promise.min")),i=require("../../utils"),a={getPrizesByMarket:function(e){var t={wxapp:13,qqapp:105,wx:107,sq:109},a={wxapp:14,qqapp:106,wx:108,sq:110};return new n.default(function(n,d){(0,o.get)({url:"https://wq.jd.com/active/queryprizedetails",data:{actives:e.join(",")},ump:(0,i.handleUmpReport)({key:"wq.webmonitor.xcx.bind.queryprizedetails",bizId:"1043",opId:"13",errBizId:"1043",errOpId:"14",reportHook:function(e){return 0==e.retcode?{code:0}:{code:e.retcode,message:e.errmsg}}},t,a),dataType:r.default.isXCX?"":"jsonp"}).then(function(e){var t=e.body;t&&0==t.retcode?n(t.result):d(t.retcode)}).catch(function(e){d(e)})})},drawPrize:function(){var e=this,a=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},d=a.bindactiveid,c=a.bindlevel,u=decodeURIComponent(d),p=decodeURIComponent(c),s={wxapp:15,qqapp:111,wx:113,sq:115},l={wxapp:16,qqapp:112,wx:114,sq:116};return new n.default(function(n,d){(0,o.get)({url:"https://wq.jd.com/active/active_draw",data:{ext:"hj:w",active:u,level:p},ump:(0,i.handleUmpReport)({key:"wq.webmonitor.xcx.bind.active_draw",bizId:"1043",opId:"15",errBizId:"1043",errOpId:"16",reportHook:function(e){return 13==e.ret||0==e.ret||5==e.ret||2==e.ret||147==e.ret||164==e.ret||16==e.ret||3==e.ret||179==e.ret?{code:0}:{code:e.ret,message:e.msg}}},s,l),dataType:r.default.isXCX?"":"jsonp"}).then(function(r){var o=r.body;o&&2==o.ret&&t.doLogin().then(function(){n(e.drawPrize(a))}).catch(function(e){d(e)}),n(o)}).catch(function(e){d(e)})})}};exports.default=a;
},{isPage:false,isComponent:false,currentFile:'pages/my_pages/accountv2/components/bind-coupon/model.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/my_pages/accountv2/components/bind-coupon/page.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var e={store:function(e){return e&&e.__esModule?e:{default:e}}(require("./store")).default,props:{couponObj:{type:Object,default:function(){return{}}}},computed:{showCouponText:function(){var e=this.coupon,t=e.type,o=e.subtitle;return 1===t&&""!==o}},watch:{"couponObj.sucStatus":{immediate:!0,handler:function(e){e&&this.showLoginCoupon()}}},methods:{showLoginCoupon:function(){var e=this.couponObj,t=e.isLogin,o=e.activeLevel,u=e.activeid,s=e.errText,i=e.successSubtitle;t?this.setCoupon({type:1,subtitle:s}):this.getInspireCoupon({activeid:u,activeLevel:o,successSubtitle:i,errText:s})}}};exports.default=e;
},{isPage:false,isComponent:false,currentFile:'pages/my_pages/accountv2/components/bind-coupon/page.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/my_pages/accountv2/components/bind-coupon/store.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){return e&&e.__esModule?e:{default:e}}Object.defineProperty(exports,"__esModule",{value:!0});var r=e(require("./model")),t=require("../../../../../common/logger"),i=e(require("../../../../../libs/promise.min")),n=new t.Logger("bindpopupv2/bind_coupon/store");exports.default=function(){return{state:{coupon:{}},actions:{setCoupon:function(e){this.coupon=e},getInspireCoupon:function(e){var r=this;return new i.default(function(t,i){var o=e.activeid,u=e.activeLevel;o&&u?r.getPrizeInfo({bindactiveid:o,bindlevel:u}).then(function(t){var o=[];if(t&&t.DiscountQuota){var u=t.DiscountQuota;(u=u.split(";")).forEach(function(e){var r=e.split(",");o.length<6&&o.push({price:r[0],total:r[1]})}),r.drawPrize(e,o)}else n.error(t),i({tips:"获取优惠券信息失败"})}).catch(function(e){n.error(e),i(e.tips)}):n.error("activeid或者activeLevel为空")})},getPrizeInfo:function(e){var t=e.bindactiveid,o=e.bindlevel,u={};return new i.default(function(e,i){r.default.getPrizesByMarket([t]).then(function(r){Array.isArray(r)?r.forEach(function(r,t){if(r&&0==r.status){var c=r.prizes;if(Array.isArray(c))for(var a=0;a<c.length;a++)if(a+1==o){u=c[a];break}e(u)}else n.error(r),i({tips:"查询奖池信息失败"})}):(n.error(r),i({tips:"查询奖池信息失败"}))}).catch(function(e){n.error(e),i({tips:"查询奖池信息失败"})})})},drawPrize:function(){var e=this,t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},i=arguments[1],o=t.activeid,u=t.activeLevel,c=t.successSubtitle,a=t.errText,s=function(){e.coupon={type:1,subtitle:a||"领取失败，优惠券已被抢光了"}};r.default.drawPrize({bindlevel:u,bindactiveid:o}).then(function(r){if(r&&r.bingo){var t=r.ret,o=r.bingo,u=o.bingoret,a=o.bingolevel;0==t&&0==u&&0!=a?e.coupon={type:0,coupons:i,subtitle:c||"优惠券领取成功，将在几分钟内发放到您的账户"}:(n.error("抽奖失败ret:"+t),s())}else n.error(r),s()}).catch(function(e){n.error(e),s()})}}}};
},{isPage:false,isComponent:false,currentFile:'pages/my_pages/accountv2/components/bind-coupon/store.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/my_pages/accountv2/components/bind-loading/page.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var e={properties:{show:{type:Boolean,default:!1}}};exports.default=e;
},{isPage:false,isComponent:false,currentFile:'pages/my_pages/accountv2/components/bind-loading/page.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/my_pages/accountv2/components/bind-scene/model.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var e=require("../../../../../common/logger"),t=require("../../../../../common/request/request"),n=function(e){return e&&e.__esModule?e:{default:e}}(require("../../../../../libs/promise.min")),r=new e.Logger("bindpopupv2/bind_scene/model"),o={getInspireCoupon:function(){return new n.default(function(e,n){(0,t.get)({url:"https://wq.360buyimg.com/data/ppms/js/ppms.pagev34842.jsonp"}).then(function(t){var r=t.body;t.header;if(r&&r.data){var o=r.data||[];e(o)}else n(r)}).catch(function(e){r.error(e),n(e)})})},getForceCoupon:function(){return new n.default(function(e,n){(0,t.get)({url:"https://wq.360buyimg.com/data/ppms/js/ppms.pagev34826.jsonp"}).then(function(t){var r=t.body;t.header;if(r&&r.data){var o=r.data||[];e(o)}else n(r)}).catch(function(e){r.error(e),n(e)})})},getCouponPPMS:function(){var e=this;return new n.default(function(t,o){var u=[e.getInspireCoupon(),e.getForceCoupon()];n.default.all(u).then(function(e){Array.isArray(e)?t(e):o(e)}).catch(function(e){r.error(e),o(e)})})}};exports.default=o;
},{isPage:false,isComponent:false,currentFile:'pages/my_pages/accountv2/components/bind-scene/model.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/my_pages/accountv2/components/bind-scene/page.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var e={store:function(e){return e&&e.__esModule?e:{default:e}}(require("./store")).default,properties:{scene:{type:Object,default:function(){return{}}},showScene:{type:Boolean,default:!1}}};exports.default=e;
},{isPage:false,isComponent:false,currentFile:'pages/my_pages/accountv2/components/bind-scene/page.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/my_pages/accountv2/components/bind-scene/store.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){return e&&e.__esModule?e:{default:e}}Object.defineProperty(exports,"__esModule",{value:!0});var n=e(require("./model")),t=e(require("../../../../../libs/promise.min")),r=new(require("../../../../../common/logger").Logger)("bindpopupv2/bind_scene/store");exports.default=function(){return{actions:{getCouponPPMS:function(){return new t.default(function(e,t){n.default.getCouponPPMS().then(function(n){e(n)}).catch(function(e){r.error(e),t({tips:"查询PPMS数据失败"})})})},renderScene:function(e){var n=this.scene;this.showScene=!0,this.scene=Object.assign({},n,e)}}}};
},{isPage:false,isComponent:false,currentFile:'pages/my_pages/accountv2/components/bind-scene/store.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/my_pages/accountv2/components/blocknumber-selector/page.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){return e&&e.__esModule?e:{default:e}}Object.defineProperty(exports,"__esModule",{value:!0});var t=e(require("./store")),r=e(require("../../../../../common/wxcontext")),o={store:t.default,properties:{blockNumber:{type:String,default:"0086"},blockNumberGroups:{type:Array,default:function(){return[]}}},computed:{filteredGroups:function(){var e=this;if(this.searchText){for(var t=[],r=1;r<this.blockNumberGroups.length;++r){var o=this.blockNumberGroups[r],n=o.blocks.filter(function(t){return 0==t.abbr.indexOf(e.searchText.toUpperCase())||t.blockName.indexOf(e.searchText)>-1});n&&n.length>0&&t.push({ppms_itemName:o.ppms_itemName,blocks:n})}return t}return this.blockNumberGroups},firstLetters:function(){return this.searchText?[]:this.firstLettersGenByRawData},firstLettersGenByRawData:function(){return this.blockNumberGroups.filter(function(e){return/\w/.test(e.ppms_itemName)&&e.blocks.length>0}).map(function(e){return e.ppms_itemName})}},methods:{closeSelector:function(){this.$emit("close")},handleSearch:function(e){this.searchText=e.detail.value},clearSearch:function(){this.searchText=""},chooseBlockNumber:function(e){var t=e.xcxEvent||e,r=(t.currentTarget?t.currentTarget.dataset:t.target.dataset).blocknumber;this.$emit("choose",r)},gotoAnchor:function(e){this.currentAnchorPos=e,this.lastScrollPos=e,r.default.isXCX||document.querySelector("#"+e).scrollIntoView()},setAnchor:function(e){this.currentAnchorPos!=e&&(this.currentAnchorPos=e)},handleScroll:function(e){var t=this;if(r.default.isXCX)this.createSelectorQuery().selectAll(".mod_blockgroup").boundingClientRect().exec(function(e){var r=e[0].map(function(e){return{id:e.id,top:e.top-t.boxTop}}),o=r.findIndex(function(e){return e.top>0});-1===o&&(o=r.length),t.setAnchor(r[Math.max(o-1,0)].id)});else{var o=Array.from(document.querySelectorAll(".mod_blockgroup")).map(function(e){return{id:e.id,top:e.getBoundingClientRect().top-t.boxTop}}),n=o.findIndex(function(e){return e.top>0});-1===n&&(n=o.length),this.setAnchor(o[Math.max(n-1,0)].id)}}},created:function(){var e=this;this.$setTimeout(function(){r.default.isXCX?e.createSelectorQuery().select(".mod-bind__blocknumber_area").boundingClientRect().exec(function(t){e.boxTop=t[0].top}):e.boxTop=document.querySelector(".mod-bind__blocknumber_area").getBoundingClientRect().top},0)}};exports.default=o;
},{isPage:false,isComponent:false,currentFile:'pages/my_pages/accountv2/components/blocknumber-selector/page.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/my_pages/accountv2/components/blocknumber-selector/store.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});exports.default=function(){return{state:{searchText:"",currentAnchorPos:"common",lastScrollPos:"common"},actions:{}}};
},{isPage:false,isComponent:false,currentFile:'pages/my_pages/accountv2/components/blocknumber-selector/store.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/my_pages/accountv2/components/help-alert/page.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){return e&&e.__esModule?e:{default:e}}Object.defineProperty(exports,"__esModule",{value:!0});var t=e(require("./store")),o=e(require("../../../../../common/wxcontext")),n=require("../../ptag").SetPtag.getInstance(),a={props:{isSetPsd:{type:Boolean,default:!1},sucStatus:{type:Boolean,default:!1},env:{type:Object,default:function(){return{}}}},store:t.default,methods:{handleLoginHelp:function(e){"open"===(e.xcxEvent||e).target.dataset.type?(this.isHelpShow=!0,n.click("helpClick")):this.isHelpShow=!1},makePhoneCall:function(e){var t=(e.xcxEvent||e).target.dataset.tel;o.default.isXCX?wx.makePhoneCall({phoneNumber:t}):window.location.href="tel:950618"},findPassword:function(e){this.$root.findPassword(e)}}};exports.default=a;
},{isPage:false,isComponent:false,currentFile:'pages/my_pages/accountv2/components/help-alert/page.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/my_pages/accountv2/components/help-alert/store.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var e=function(e){return e&&e.__esModule?e:{default:e}}(require("../../../../../common/wxcontext"));exports.default=function(){return{state:{isHelpShow:!1,xcxType:2==e.default.JD.cookie.get("wxapp_type")||location&&location.host.includes("jingxi")?"jx":"jd"},actions:{}}};
},{isPage:false,isComponent:false,currentFile:'pages/my_pages/accountv2/components/help-alert/store.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/my_pages/accountv2/components/horizontal-tips/page.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var e={properties:{isHorizontal:{type:Boolean,default:!1}}};exports.default=e;
},{isPage:false,isComponent:false,currentFile:'pages/my_pages/accountv2/components/horizontal-tips/page.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/my_pages/accountv2/components/log-status/page.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function t(t){return t&&t.__esModule?t:{default:t}}Object.defineProperty(exports,"__esModule",{value:!0});var e=t(require("./store")),u=t(require("../../../../../common/wxcontext")),s=function(t){if(t&&t.__esModule)return t;var e={};if(null!=t)for(var u in t)Object.prototype.hasOwnProperty.call(t,u)&&(e[u]=t[u]);return e.default=t,e}(require("../../../../../common/localStorage.js")),i={store:e.default,properties:{logStatus:{type:Object,default:function(){return{}}},sucStatus:{type:Boolean,default:!1},isIgnorePsdSet:{type:Boolean,default:!1},env:{type:Object,default:function(){return{}}},cgiswicher:{type:Array,default:function(){return[]}}},watch:{sucStatus:function(t){t&&this.setLogStatus()}},methods:{setLogStatus:function(){var t="weixin"===u.default.JD.device.scene||"wxapp"===u.default.JD.device.scene?"微信":"QQ",e=this.logStatus,s=e.returnText,i=e.beforePin,o=this.$root.bindObj.title,a=this.$root.originMobile.replace(/(\d{3})\d{4}(\d{4})/g,"$1****$2"),c=u.default.JD.cookie.get("pin")||"",n={noAssetsNoRegister:{sucStatusTitle:"completeAccount"===o?"完善成功，手机号"+(a?"（"+a+"）":"")+"已注册为京东账户并绑定此"+t+"号":"京东账户注册成功，账户已绑定此"+t+"号",sucStatusTitleV2:"注册成功",sucStatusSubText:"后续可在",sucStatusSubReL:u.default.isXCX?"[我的]":"个人中心",sucStatusSubReR:"进行账户管理",loginType:"regist",btnText:s},noAssetsRegistered:{sucStatusTitle:"completeAccount"===o?"完善成功，已为您登录该手机号"+(a?"（"+a+"）":"")+"绑定的京东账户":"登录成功，账户已绑定此"+t+"号",sucStatusTitleV2:"登录成功",sucStatusSubText:"后续可在",sucStatusSubReL:u.default.isXCX?"[我的]":"个人中心",sucStatusSubReR:"进行账户管理",loginType:"login",btnText:s},assetsNoRegister:{sucStatusTitle:"completeAccount"===o?"完善成功，已为您登录京东账户"+c:"临时账户已完善为京东账户，并已绑定此"+t+"号",sucStatusTitleV2:"注册成功",sucStatusSubText:"后续可在",sucStatusSubReL:u.default.isXCX?"[我的]":"个人中心",sucStatusSubReR:"进行账户管理",loginType:"regist",btnText:s},assetsGetJDAccount:{sucStatusTitle:"completeAccount"===o?"完善成功，已为您登录京东账户"+c:"登录成功，账户已绑定此"+t+"号",sucStatusTitleV2:"登录成功",sucStatusSubText:"已为您保留"+t+"分配的临时账户，您可在",sucStatusSubReL:"["+(u.default.isXCX?"我的":"个人中心")+"-账户管理]",sucStatusSubReR:"切换账户查看订单、资产信息",loginType:"loginTwoAcc",btnText:s},twoAccDefaultPin:{sucStatusTitle:"温馨提示",sucStatusSubText:"您当前登录的是"+t+"为您分配的临时账户，您可前往",sucStatusSubReL:"["+(u.default.isXCX?"我的":"个人中心")+"-账户管理]",sucStatusSubReR:"切换为京东账户享受更多购物权益",loginType:"loginTwoAcc",isShowErrIcon:!0,btnText:s},getFormalPin:{sucStatusTitle:"您已登录京东账户",beforePin:i,beforePinText:"，并以绑定当前"+t+"号",loginType:"login",btnText:s},getFormalPinFail:{sucStatusTitle:"您已经登录过啦，快去逛逛发现好货吧",loginType:"login",btnText:s},alreadyBind:{sucStatusTitle:"登录成功，账户已绑定此"+t+"号",sucStatusTitleV2:"登录成功",sucStatusSubText:"后续可在",sucStatusSubReL:"["+(u.default.isXCX?"我的":"个人中心")+"-账户管理]",sucStatusSubReR:"进行账户管理",loginType:"login",btnText:s}},l=this.logStatus,r=l.sucLogType,S=l.activeid,g=l.activeLevel,d=l.isLogin,T=l.errText,b=l.successSubtitle;for(var f in n)r===f&&this.setLogStatusFn(n[f]);this.couponObj={activeid:S,activeLevel:g,isLogin:d,errText:T,sucStatus:this.sucStatus,successSubtitle:b}},setPsd:function(){this.$root.sucStatus=!1,this.$root.isSetPsd=!0},gotoScenePage:function(){var t=this,e=this.logStatus.returnUrl,i=this.$root.bindObj.navBackType;window&&"miniprogram"===window.__wxjs_environment?u.default.JD.wxapp.goto(e,i):(u.default.isXCX&&s.setSync("_LAST_LOGIN_SUCCESS_TIME_",Date.now(),{expire:"365d"}),/^(\/\/|(?:https?:)?\/\/)/g.test(e)?window.location.replace(e):"navigateBack"===i?wx.navigateBack({delta:1,fail:function(){return t.$xgoto([e,e],i)}}):this.$xgoto([e,e],i))}}};exports.default=i;
},{isPage:false,isComponent:false,currentFile:'pages/my_pages/accountv2/components/log-status/page.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/my_pages/accountv2/components/log-status/store.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var t=function(t){return t&&t.__esModule?t:{default:t}}(require("../../../../../common/wxcontext"));exports.default=function(){return{state:{couponObj:{},sucStatusTitle:"",sucStatusTitleV2:"",sucStatusSubText:"",sucStatusSubReL:"",sucStatusSubReR:"",beforePinText:"",beforePin:"",loginType:"",btnText:"",mobile:"",isShowErrIcon:!1,wxAvatar:t.default.JD.cookie.get("wxAvatarUrl")||"https://img11.360buyimg.com/jdphoto/s80x80_jfs/t1/43259/13/9781/3911/5d36b42fE3d7e0854/c93a66675fede706.png",wxName:t.default.JD.cookie.get("wxNickName")||t.default.JD.cookie.get("nickName")||"京东用户"},actions:{setLogStatusFn:function(t){var e=t.sucStatusTitle,u=t.sucStatusTitleV2,s=t.sucStatusSubText,i=t.sucStatusSubReL,o=t.loginType,a=t.sucStatusSubReR,c=t.btnText,n=t.beforePin,r=t.beforePinText,S=t.isShowErrIcon;this.sucStatusTitle=e,this.sucStatusTitleV2=u||"",this.sucStatusSubText=s||"",this.sucStatusSubReL=i||"",this.sucStatusSubReR=a||"",this.beforePin=n||"",this.beforePinText=r||"",this.loginType=o||"",this.isShowErrIcon=S||!1,this.btnText=c}}}};
},{isPage:false,isComponent:false,currentFile:'pages/my_pages/accountv2/components/log-status/store.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/my_pages/accountv2/components/mobile-login/page.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){if(e&&e.__esModule)return e;var i={};if(null!=e)for(var t in e)Object.prototype.hasOwnProperty.call(e,t)&&(i[t]=e[t]);return i.default=e,i}function i(e){return e&&e.__esModule?e:{default:e}}Object.defineProperty(exports,"__esModule",{value:!0});var t=i(require("./store")),o=e(require("../../../../../common/toast/toast")),n=e(require("../../../../../common/modal/modal")),s=require("@base/storage"),r=i(require("../../../../../common/wxcontext")),h=i(require("../../utils")),c=e(require("@base/base64")),u=require("../../ptag"),l=require("@base/function"),d=require("../../zwx"),a=u.SetPtag.getInstance(),p={store:t.default,properties:{blockNumberLocked:{type:Boolean,default:!0},blockNumber:{type:String,default:"0086"},env:{type:Object,default:function(){return{}}},mode:{type:String,default:""}},data:{appid:1000059,uuid:"",veritype:"",mobile:"",isNumLoginPhoneDone:!1,jcapPlugin:null,isNumLoginVerDone:!1},computed:{isVerifyNumber:function(){return"verify-mobile"===this.$root.bindObj.mode},countDownText:function(){return this.count?this.count+"秒后重发":this.isGetVerify?"重新发送":"发送验证码"},simplifyBlockNumber:function(){return this.blockNumber&&this.blockNumber.replace(/^0+/,"")},fullBlockNumber:function(){return("0000"+this.blockNumber).substr(this.blockNumber.length)},jcapNumber:function(){return this.originMobile&&this.isVerifyNumber?""+this.originMobile:(""+(this.inputVal0||"")).trim()},jcapCode:function(){return this.countryCode&&this.isVerifyNumber?""+this.countryCode:(""+(this.blockNumber||"")).replace(/^0+/,"")},fullPhoneNumber:function(){return this.verifyMobile?this.verifyMobile:"0086"===this.fullBlockNumber?this.inputVal0.trim():"+"+this.fullBlockNumber+this.inputVal0.trim()},mobileMaxLength:function(){return["86"].indexOf(this.simplifyBlockNumber)>-1?11:["852","853","886"].indexOf(this.simplifyBlockNumber)>-1?10:13}},watch:{blockNumber:function(){this.checkIsValidatePhone()}},attached:function(){this.jcapPlugin=this.selectComponent("#myJcapPlugin"),"verify-mobile"===this.$root.bindObj.mode&&this.handleVerifyMobile(),d.mobLogIns.pv()},methods:{handleVerifyMobile:function(){r.default.JD.report.umpBiz({bizid:1043,source:0,operation:149,result:1,message:"verifyMobile数量监控"});var e=(0,s.getItemSync)("BIND_MOBILE"),i=e.mobile,t=e.originMobile,n=e.countryCode;i&&t&&n?(this.originMobile=c.decode(decodeURIComponent(t)),this.countryCode=n,this.verifyMobile=c.decode(decodeURIComponent(i)),this.$root.isSelectProtocal=!0):(o.show({icon:o.ICON.INFO,content:"登录超时啦，请重新登录试试～",page:this.$root}),r.default.JD.report.umpBiz({bizid:1043,source:0,operation:148,result:1,message:"mobile:"+i+";originMobile:"+t+";countryCode:"+n+";"}),this.$setTimeout(function(){return wx.navigateBack({delta:1})},1500))},handleNumLogin:(0,l.throttle)(function(e){var i=this;d.mobLogIns.click({eid:"W_jdgwxcx_MsgLogin_Login"}),this.$setTimeout(function(){/^\d{6}$/g.test(i.inputVal1)&&i.isValidPhone()?i.checkLoginRule(e):o.show({icon:o.ICON.INFO,content:"verify-mobile"===i.$root.bindObj.mode?"请输入完整验证码后再提交":"请输入完整手机号及验证码后再提交",page:i.$root})},100)},300),handlePhoneFocus:function(e){d.mobLogIns.click({eid:"W_jdgwxcx_MsgLogin_PhoneInput"});var i=(e.xcxEvent||e).target.dataset.type;this.handleCommonFocus(!1,i),this.handleCommonFocus(!1,1),this.handleInputFocus(!0,i)},handleVeriFocus:function(e){d.mobLogIns.click({eid:"W_jdgwxcx_MsgLogin_VerificationInput"});var i=(e.xcxEvent||e).target.dataset.type;this.handleCommonFocus(!1,i)},handlePhoneBlur:function(e){var i=(e.xcxEvent||e).target.dataset.type;this.handleInputFocus(!1,i)},checkIsValidatePhone:function(){this.showErrBgFn(!1,1),this.showErrTipsFn(!1,1),this.isValidPhone()?(this.isNumLoginPhoneDone=!0,this.showSendCodeBgFn(!0),this.isNumLoginVerDone&&this.showSubmitBgFn(!0)):(this.isNumLoginPhoneDone=!1,this.showSubmitBgFn(!1),this.showSendCodeBgFn(!1))},listenPhoneInput:(0,l.throttle)(function(e){var i=e.xcxEvent||e,t=i.detail.value.trim(),o=i.target.dataset.type;this.changeAllCloseBtnTips(e),this.setInputValue(t,o),this.checkIsValidatePhone()},50),listenVerifyInput:(0,l.throttle)(function(e,i){var t=e.xcxEvent||e,o=t.detail.value.trim();if("manual"===i)return o;var n=t.target.dataset.type;this.changeAllCloseBtnTips(e),this.setInputValue(o,n),/^\d{6}$/g.test(o)?(this.isNumLoginVerDone=!0,this.isNumLoginPhoneDone&&this.showSubmitBgFn(!0)):(this.isNumLoginVerDone=!1,this.showSubmitBgFn(!1))},50),handlePhoneNum:function(e){this.isNumLoginPhoneDone=!1,this.showSendCodeBgFn(!1),this.handleAllCloseBtn(e)},handleNumLoginVerNum:function(e){this.isNumLoginVerDone=!1,this.handleAllCloseBtn(e)},handleAllCloseBtn:function(e){var i=(e.xcxEvent||e).target.dataset.type;this.showErrTipsFn(!1,1),this.showErrBgFn(!1,1),this.showCloseBtnFn(!1,i),this.changeInputApp(i)},handleVeriBlur:function(e){var i=e.xcxEvent||e,t=i.target.dataset.type,o=i.detail.value.trim();this.setInputValue(o,t),this.handleInputFocus(!1,t)},showAlertTips:function(e){this.$root.setBindAlert("relatedAccount",!0)},checkToSendVerifyCode:(0,l.throttle)(function(){var e=this;d.mobLogIns.click({eid:"W_jdgwxcx_MsgLogin_SendMsg"}),a.click("sendMobileCode");var i=this.count,t=this.showSendCodeBg;if(0!==i&&!t)return!1;var o=this.fullPhoneNumber;if(this.mobile=o,"verify-mobile"===this.$root.bindObj.mode)this.sendVerifyCode();else{if(!this.isValidPhone())return this.showErrBgFn(!0,0),this.showErrTipsFn(!0,0),this.showRelTips=!1,this.wrongNumText="请输入正确的手机号",!1;"0086"!==this.fullBlockNumber&&/^[08]/.test(this.inputVal0)?n.show({title:"提示",content:"请您不要输入手机号首位的0或8等长途区号，以防无法收到验证码。",confirmText:"继续提交",cancelText:"我再想想",confirmColor:"#E93B3D",showCancel:!0,page:this.$root,success:function(){e.sendVerifyCode()}}):this.sendVerifyCode()}},500),sendVerifyCode:function(){function e(){this.dealVerifyCodeSend({mobile:t,veriToken:u,codeSession:c,codeApp:n,eid:s.eid,fp:s.fp})}var i=this,t=this.fullPhoneNumber,n=1000123,s=h.default.getJdEid(),c="",u="";if(r.default.isXCX)if(this.$root.downgrade&&this.$root.downgrade.isUseTwiceVerify&&r.default.isWXXCX){var l={ccode:this.jcapCode||"",account:this.jcapNumber||""};this.$root.initCodeSession(this.appid,this,l).catch(function(e){i.sendErrShow("验证码发送失败，请稍后发送。",!1,1)})}else this.dealVerifyCodeSend({mobile:this.mobile,codeSession:this.sessionId,codeApp:this.appid});else this.$root.downgrade&&this.$root.downgrade.isUseTwiceVerify?this.$root.initH5CodeSession(n,function(t,n){c=n&&n.sessionId,u=n&&n.vt,c&&u?e.call(i):o.show({icon:o.ICON.INFO,content:"验证码发送失败，请重新发送",page:i.$root})}):e.call(this)},dealVerifyCodeSend:function(e){var i=this;this.showLoading=!0;var t={channel:h.default.getEnv(),authtype:20,mobile:e.mobile,fp:e.fp||"",eid:e.eid||"",codeApp:e.codeApp||"",veriToken:e.veriToken||"",codeSession:e.codeSession||"",index:this.$root.rsaObj.keyIndex};console.log("[发送的验证码]:"+e.mobile),this.$root.originMobile=this.inputVal0.trim(),this.$root.getCodeNew(t).then(function(e){i.showLoading=!1;var t=e.errcode,s=e.data,h=s.veritype,c=s.uuid;switch(i.uuid=c,i.isGetVerify=!0,+t){case 0:switch("mobile"===i.$root.bindObj.mode&&a.exposure("sendMobileCodeSuc"),+h){case 2:i.veritype=h,i.sendSucShow("短信验证码已发送至手机",i.mobile),i.showErrTipsFn(!1,1),r.default.isXCX&&i.handleInputFocus(!0,1);break;case 3:i.veritype=h,"0086"!==i.fullBlockNumber?i.sendSucShow("短信验证码已发送至手机",i.mobile):i.sendSucShow("验证码将以0575/025/95/0592/010等开头的电话告知",i.mobile),i.showErrTipsFn(!1,1),r.default.isXCX&&i.handleInputFocus(!0,1);break;case 101:a.exposure("sendMobileCodeFail"),i.sendErrShow("网络繁忙，请稍后再试",!1,1);break;default:a.exposure("sendMobileCodeFail"),i.sendErrShow("验证码发送失败，请重新发送。",!1,1)}break;case 10001:o.show({icon:o.ICON.INFO,content:"验证码发送失败，请重新发送~",page:i.$root});break;case 10002:n.show({title:"提示",content:"手机号短期内注册频繁，请更换手机号重试",confirmText:"知道了",confirmColor:"#E93B3D",page:i.$root});break;case 11604:a.exposure("sendMobileCodeFail"),i.sendErrShow("验证码发送失败，请2分钟后重试",!0,1);break;case 11605:case 11606:case 11701:o.show({icon:o.ICON.INFO,content:"您的操作太频繁，请稍后再试",page:i.$root});break;case 11999:case 99999:default:a.exposure("sendMobileCodeFail"),i.sendErrShow("验证码发送失败，请稍后发送",!1,1)}}).catch(function(){i.showLoading=!1,a.exposure("sendMobileCodeFail"),i.sendErrShow("验证码发送失败，请稍后发送～",!1,1)})},changeAllCloseBtnTips:function(e){var i=e.xcxEvent||e,t=i.detail.value.trim(),o=i.target.dataset.type;t.length?this.showCloseBtnFn(!0,o):this.showCloseBtnFn(!1,o)},handleCommonFocus:function(e,i){this.showErrTipsFn(!1,i),this.showErrBgFn(!1,i)},countDown:function(){var e=this;return new Promise(function(i,t){var o=120,n=null,s=e;n=e.$setTimeout(function e(){o--,s.count=o,s.showSendCodeBgFn(!1),s.isGetVerify=!0,o<1?(s.showSendCodeBgFn(!0),s.isGetVerify=!1,s.$clearTimeout(n),i()):n=s.$setTimeout(e,1e3)},0)})},sendErrShow:function(e){var i=this,t=arguments.length>1&&void 0!==arguments[1]&&arguments[1],o=arguments[2];this.dealVerifyErrTips(!0,e,o),this.showErrBgFn(!0,o),t?this.countDown().then(function(){i.dealVerifyErrTips(!1,"",o),i.showErrBgFn(!1,o)}):this.showSendCodeBgFn(!0)},sendSucShow:function(e,i){var t=this;this.countDown().then(function(){t.showErrTipsFn(!1,1),t.isValidPhone()||(t.showSendCodeBgFn(!0),t.setSucVeriTips(!1))}),this.showErrBgFn(!1,1),/^(\+\d{4})(\d+)/.test(i)&&(i=i.replace(/^(\+\d{4})(\d+)/,"$1-$2").replace(/^\+0*/,"")),this.setSucVeriTips(!0,e,i),this.showSendCodeBgFn(!0)},setSucVeriTips:function(e,i,t){e&&(this.sucVeriTipsType=i,this.sucVeriMobile=t),this.showSucTips1=e},checkLoginRule:(0,l.throttle)(function(){if(this.uuid&&this.veritype)if(this.$root.isSelectProtocal){var e=this.fullPhoneNumber,i=this.inputVal1,t=this.uuid,o=this.veritype,n=this.$root,s=n.bindObj,c=n.rsaObj,u=h.default.getJdEid(),l={channel:h.default.getEnv(),authtype:20,sceneid:s.sceneid,index:c.keyIndex,mobile:e,code:i,uuid:t,veritype:o,eid:r.default.isXCX?"":u.eid,fp:r.default.isXCX?"":u.fp};a.click("mobileLoginButton"),"mobile"===this.$root.bindObj.mode&&a.exposure("mobileLoginClickShow");var d="verify-mobile"===s.mode?s.mode:"mobile";this.$root.judgeLogin(l,d,this)}else a.exposure("protocalTipShow"),this.$root.isShowProtocalTip=!0;else a.exposure("sendMobileCodeFail"),this.sendErrShow("验证码发送失败，请重新发送～",!1,1),this.setSucVeriTips(!1)},1500),onSuccess:function(e){var i=e.detail;this.showLoading=!0,0==i.code&&(this.showLoading=!1,this.dealVerifyCodeSend({mobile:this.mobile,codeSession:this.sessionId,veriToken:i.vt,codeApp:this.appid}))},onJcapLoad:function(e){a.exposure("jcapLoadInMobile")},onFailure:function(e){var i=this,t=e.detail.code;switch(this.showLoading=!1,+t){case 16807:a.click("jcapFaileAt16807InMobile");break;case 16808:var n={ccode:this.jcapCode||"",account:this.jcapNumber||""};this.$root.initCodeSession(this.appid,this,n).catch(function(e){i.sendErrShow("验证码发送失败，请稍后发送~",!1,1)});break;case 16801:case 16802:default:a.exposure("jcapFaileInMobile"),o.show({icon:o.ICON.INFO,content:"登录失败，请稍后试试～",page:this.$root})}},changeMode:function(){this.$root.showLogin="account"},showBlockNumberSelector:function(){this.blockNumberLocked||this.$emit("showblocknumberselector"),d.mobLogIns.click({eid:"W_jdgwxcx_MsgLogin_CountryCode"})},isValidPhone:function(){var e=this.inputVal0;e="verify-mobile"===this.$root.bindObj.mode?this.originMobile.trim():e.trim();var i=this.simplifyBlockNumber;return["86"].indexOf(i)>-1&&/^1\d{10}$/g.test(e)||["852","853","886"].indexOf(i)>-1&&/^\d{6,10}$/g.test(e)||["86","852","853","886"].indexOf(i)<0&&/^\d{6,13}$/g.test(e)}}};exports.default=p;
},{isPage:false,isComponent:false,currentFile:'pages/my_pages/accountv2/components/mobile-login/page.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/my_pages/accountv2/components/mobile-login/store.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function s(s,t,i){return t in s?Object.defineProperty(s,t,{value:i,enumerable:!0,configurable:!0,writable:!0}):s[t]=i,s}Object.defineProperty(exports,"__esModule",{value:!0});var t=function(s){return s&&s.__esModule?s:{default:s}}(require("../../../../../common/wxcontext"));exports.default=function(){return{state:{inputFocus0:!1,inputFocus1:!1,showSucTips1:!1,sucVeriMobile:"",sucVeriTipsType:"验证码已发送",isGetVerify:!1,showLoading:!1,wrongText:"",wrongNumText:"",showRelTips:!1,showSendCodeBg:!1,showCloseBtn0:!1,showCloseBtn1:!1,count:0,inputVal0:"",inputVal1:"",showErrBg0:!1,showErrBg1:!1,showErrTips0:!1,showErrTips1:!1,showSubmitBg:!1,sessionId:"",originMobile:"",countryCode:"",verifyMobile:""},actions:{showErrTipsFn:function(s,t){this["showErrTips"+t]=s},showErrBgFn:function(s,t){this["showErrBg"+t]=s},showCloseBtnFn:function(s,t){this["showCloseBtn"+t]=s},showSubmitBgFn:function(s){this.showSubmitBg=s},setInputValue:function(s,t){this["inputVal"+t]=s},showSendCodeBgFn:function(s){this.showSendCodeBg=s},dealVerifyErrTips:function(s,t,i){this.wrongText=t,this.showSucTips1=!1,this.showErrTipsFn(s,i)},changeInputApp:function(i){var o=this;if(t.default.isXCX)this.setData(s({},"inputVal"+i,"")),this.$setTimeout(function(){o["inputFocus"+i]=!0},500);else switch(this["inputVal"+i]="",+i){case 0:document.querySelector("#numLoginInput").focus();break;case 1:document.querySelector("#numLoginVerifyInput").focus()}},handleInputFocus:function(s,t){this["inputFocus"+t]=s},setLoginErrTips:function(s,t){"DOM"===s?this.showRelTips=!0:(0===t?this.wrongNumText=s:this.wrongText=s,this.showRelTips=!1),this.showErrBgFn(!0,t),this.showErrTipsFn(!0,t)}}}};
},{isPage:false,isComponent:false,currentFile:'pages/my_pages/accountv2/components/mobile-login/store.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/my_pages/accountv2/components/set-password/model.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var e=function(e){if(e&&e.__esModule)return e;var r={};if(null!=e)for(var o in e)Object.prototype.hasOwnProperty.call(e,o)&&(r[o]=e[o]);return r.default=e,r}(require("../../../../../common/login/loginv1")),r=require("../../../../../common/request/request"),o=function(e){return e&&e.__esModule?e:{default:e}}(require("../../../../../libs/promise.min")),t=require("../../utils"),n={dealUserPassword:function(n){var i=this,u={wxapp:26,qqapp:99,wx:101,sq:103},d={wxapp:27,qqapp:100,wx:102,sq:104};return new o.default(function(o,a){(0,r.post)({url:"https://wq.jd.com/pinbind/manage/SetPwd",data:n,ump:(0,t.handleUmpReport)({key:"wq.webmonitor.xcx.bind.setpwd",bizId:"1043",opId:"26",errBizId:"1043",errOpId:"27",reportHook:function(e){return~[0,2,13,100,1001,10011,61001,70301,70806].indexOf(+e.errcode)?{code:0}:{code:e.errcode,message:e.msg}}},u,d)}).then(function(r){var u=r.body;13==u.errcode?e.doLogin().then(function(){o(i.dealUserPassword(n))}).catch(function(e){a(t.NOLOGIN_ERROR)}):o(u)}).catch(function(e){a(t.NETWORK_ERROR)})})}};exports.default=n;
},{isPage:false,isComponent:false,currentFile:'pages/my_pages/accountv2/components/set-password/model.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/my_pages/accountv2/components/set-password/page.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function t(t){return t&&t.__esModule?t:{default:t}}Object.defineProperty(exports,"__esModule",{value:!0});var e=t(require("./store")),o=t(require("../../utils")),s=t(require("../../../../../libs/promise.min")),n=t(require("../../../../../common/wxcontext")),i=function(t){if(t&&t.__esModule)return t;var e={};if(null!=t)for(var o in t)Object.prototype.hasOwnProperty.call(t,o)&&(e[o]=t[o]);return e.default=t,e}(require("../../../../../common/toast/toast")),r=require("../../ptag"),a=require("@base/function"),h=r.SetPtag.getInstance(),d={properties:{param:{type:Object,default:function(){return{}}},env:{type:Object,default:function(){return{}}}},store:e.default,computed:{hidePhoneNum:function(){return this.param&&this.param.mobile&&this.param.mobile.replace(/(\d{3})\d{4}(\d{4})/g,"$1****$2")}},ready:function(){this.$root.showScene=!1,this.setBarTitle()},methods:{setBarTitle:function(){n.default.setNavigationBarTitle({title:"设置密码"})},handlePsdFocus:function(t){var e=(t.xcxEvent||t).target.dataset.type;this.handleCommonError(!1,0),this.handleCommonError(!1,1),this.handleInputFocus(!0,e)},handlePsdInput:(0,a.throttle)(function(t){var e=t.xcxEvent||t,o=e.detail.value.trim(),s=e.target.dataset.type;this.changeAllCloseBtnTips(t),this.setInputValue(o,s)},50),handlePsdClose:function(t){var e=(t.xcxEvent||t).target.dataset.type;this.showErrBgFn(!1,e),this.showErrTipsFn(!1,e),this.handleAllCloseBtn(t)},dealPsdSetSub:(0,a.throttle)(function(t){var e=this;h.click("setPasswordButton");var s=1000080,r="",a="",d=o.default.getJdEid();this.dealPsdRule().then(function(t){function o(){this.setUserPassword({veriToken:a,codeSession:r,codeApp:s,fp:d.fp,eid:d.eid})}n.default.isXCX?e.param.token?e.setUserPassword():(h.exposure("verifyCodeAtSetPassword"),e.handleBoxerShow(!0),e.verifyCodeParam={mobile:e.param.mobile,appid:1000124}):e.$root.downgrade.isUseTwiceVerify?e.$root.initH5CodeSession(s,function(t,s){r=s&&s.sessionId,a=s&&s.vt,r&&a?o.call(e):i.show({icon:i.ICON.INFO,content:"设置失败，请稍后重试"})}):o.call(e)}).catch(function(){})},500),dealPsdSetIgnore:(0,a.throttle)(function(t){h.click("ignoreSetPasswordButton");var e=this.$root.loginSignal||"assetsNoRegister";this.$root.setLoginStatus(e),this.$root.isIgnorePsdSet=!0,+this.$root.bindObj.isShowLoginSucStatus&&(this.$root.isSetPsd=!1)},500),setUserPassword:function(){var t=this,e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(this.inputVal0&&this.param.mobile&&this.param.opAccount){var s=this.$root.rsaObj.keyIndex;this.showLoading=!0,this.dealUserPassword({index:s,channel:o.default.getEnv(),fp:e.fp||"",eid:e.eid||"",passwd:this.inputVal0,token:this.$root.token,mobile:this.param.mobile,opAccount:this.param.opAccount}).then(function(e){t.showLoading=!1;var o=e.errcode,s=t.$root.loginSignal||"assetsNoRegister";switch(+o){case 0:t.$root.isIgnorePsdSet=!1,i.show({icon:i.ICON.SUCCESS,content:"设置成功"}),t.$setTimeout(function(){t.$root.setLoginStatus(s),+t.$root.bindObj.isShowLoginSucStatus&&(t.$root.isSetPsd=!1)},1e3);break;case 1001:i.show({icon:i.ICON.INFO,content:"密码需为8-20位数字英文符号"});break;case 10011:case 2:default:i.show({icon:i.ICON.INFO,content:"设置失败，请稍后试试"})}}).catch(function(){i.show({icon:i.ICON.INFO,content:"设置失败，请稍后尝试"}),t.showLoading=!1})}else i.show({icon:i.ICON.INFO,content:"设置失败，请稍后再试"})},handlePasswordSeen:function(t){this.showSee?this.showSeeStatus(!1):this.showSeeStatus(!0),this.isPasswordType?this.modifyPasInputType(!1):this.modifyPasInputType(!0)},dealVeriBtnClick:(0,a.throttle)(function(t){var e=this,s=this.selectComponent("#verify-code")||{};switch(t.detail){case"cancel":this.handleBoxerShow(!1),h.click("verifyCodeCancelAtSetPsd");break;case"confirm":h.click("verifyCodeConfirmAtSetPsd"),/^\d{6}$/g.test(s.verifyValue)?(this.showLoading=!0,this.$root.getVeriyCodeToken({mobile:this.param.mobile,code:s.verifyValue,channel:o.default.getEnv({shorthand:!1})}).then(function(t){var n=o.default.getJdEid();switch(e.showLoading=!1,+t.errcode){case 0:e.handleBoxerShow(!1),e.$root.token=t.data.token,e.setUserPassword({fp:n.fp,eid:n.eid});break;case 90022:default:s.handleErrTips(!0,"验证码错误，请重新输入")}}).catch(function(){e.showLoading=!1,s.handleErrTips(!0,"验证失败，请重新发送")})):(h.exposure("verifyCodeConfirmRegErrAtSetPsd"),s.handleErrTips(!0,"验证码错误，请重新输入~"))}},100),handleCommonError:function(t,e){this.showErrTipsFn(!1,e),this.showErrBgFn(!1,e),this.showErrTips=!1},fixAutoFillBlur:function(t){var e=(t.xcxEvent||t).target.dataset.type;this.handleInputFocus(!1,e)},changeAllCloseBtnTips:function(t){var e=t.xcxEvent||t,o=e.detail.value.trim(),s=e.target.dataset.type;o.length?this.showCloseBtnFn(!0,s):this.showCloseBtnFn(!1,s)},handleAllCloseBtn:function(t){var e=(t.xcxEvent||t).target.dataset.type;this.showCloseBtnFn(!1,e),this.changeInputApp(e)},dealPsdRule:function(){var t=this;return new s.default(function(e,o){var s=t.inputVal0,n=t.inputVal1;new RegExp("(?!^[!\"#\\$%&'\\(\\)\\*\\+-\\.\\/:;<=@>,\\?\\[\\]\\^_`\\{\\|}~]{8,20}$)(?!^[0-9]{8,20}$)(?!^[a-zA-Z]{8,20}$)^[0-9a-zA-Z!\"#\\$%&'\\(\\)\\*\\+-\\.\\/:;<=@>,\\?\\[\\]\\^_`\\{\\|}~]{8,20}$","g").test(s)?s!==n&&(i.show({icon:i.ICON.INFO,content:"两次密码不一致，请确认后提交"}),o()):(i.show({icon:i.ICON.INFO,content:"密码需为8-20位数字英文符号"}),o(s)),e(s)})},dealSetPsdErrTips:function(t){this.showErrTips=t,this.showErrBgFn(!0,0),this.showErrBgFn(!0,1)}}};exports.default=d;
},{isPage:false,isComponent:false,currentFile:'pages/my_pages/accountv2/components/set-password/page.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/my_pages/accountv2/components/set-password/store.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function t(t){return t&&t.__esModule?t:{default:t}}Object.defineProperty(exports,"__esModule",{value:!0});var e=t(require("../../../../../common/wxcontext")),o=t(require("./model")),s=require("../../utils"),n=require("../../../../../common/logger"),i=t(require("../../../../../libs/promise.min")),u=new n.Logger("bindpopupv2/set_password/store");exports.default=function(){return{state:{showLoading:!1,showCloseBtn0:!1,showCloseBtn1:!1,showWechatLogin:!1,showErrTips:"",showErrBg0:!1,showErrBg1:!1,inputVal0:"",inputVal1:"",inputFocus0:!1,inputFocus1:!1,isPasswordType:!0,verifyCodeParam:{},showSee:!1},actions:{handleBoxerShow:function(t){this.showWechatLogin=t},showErrTipsFn:function(t,e){this["showErrTips"+e]=t},handleInputFocus:function(t,e){this["inputFocus"+e]=t},showErrBgFn:function(t,e){this["showErrBg"+e]=t},showCloseBtnFn:function(t,e){this["showCloseBtn"+e]=t},setInputValue:function(t,e){this["inputVal"+e]=t},changeInputApp:function(t){var o=this;if(this["inputVal"+t]="",e.default.isXCX)this.$setTimeout(function(){o["inputFocus"+t]=!0},100);else switch(+t){case 0:document.querySelector("#setPsdInput").focus();break;case 1:document.querySelector("#setPsdAInput").focus()}},showSeeStatus:function(t){this.showSee=t},modifyPasInputType:function(t){this.isPasswordType=t},dealUserPassword:function(t){return t.mobile=this.$root.getRsaInfo(2,t.mobile),t.passwd=this.$root.getRsaInfo(2,t.passwd),t.opAccount=this.$root.getRsaInfo(2,t.opAccount),new i.default(function(e,n){o.default.dealUserPassword(t).then(function(t){e(t)}).catch(function(t){u.error(t),n(s.BUSINESS_ERROR)})})},judgeVerifyCode:function(t){return new i.default(function(t,e){})}}}};
},{isPage:false,isComponent:false,currentFile:'pages/my_pages/accountv2/components/set-password/store.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/my_pages/accountv2/components/success-resource/model.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){return e&&e.__esModule?e:{default:e}}Object.defineProperty(exports,"__esModule",{value:!0});var t=function(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var n in e)Object.prototype.hasOwnProperty.call(e,n)&&(t[n]=e[n]);return t.default=e,t}(require("../../../../../common/login/loginv1")),n=require("../../../../../common/request/request"),r=e(require("../../../../../libs/promise.min")),o=e(require("../../../../../common/wxcontext")),i=require("../../utils"),u={getAuthUserVerify:function(e){var u=this,d={wxapp:47,qqapp:117,wx:119,sq:121},a={wxapp:48,qqapp:118,wx:120,sq:122};return new r.default(function(r,c){(0,n.get)((0,i.getCgiParam)({funcid:"wqpinmgrutils.verifyAuthUser",ump:(0,i.handleUmpReport)({key:"wq.webmonitor.xcx.bind.VerifyAuthUser",bizId:"1043",opId:"162",errBizId:"1043",errOpId:"48",reportHook:function(e){return~[0,13].indexOf(+e.retcode)?{code:0}:{code:e.retcode,message:e.msg}}},d,a),dataType:o.default.isXCX?"":"jsonp"},e)).then(function(n){var o=n.body;13==o.retcode?t.doLogin().then(function(){r(u.getAuthUserVerify(e))}).catch(function(){c(i.NOLOGIN_ERROR)}):r(o)}).catch(function(){c(i.NETWORK_ERROR)})})},LoginBrigdeAuthName:function(e,u){var d=this,a={wxapp:49,qqapp:123,wx:125,sq:127},c={wxapp:50,qqapp:124,wx:126,sq:128};return new r.default(function(r,p){(0,n.get)((0,i.getCgiParam)({funcid:"wqpinmgrutils.getAuthUserPage",data:e,ump:(0,i.handleUmpReport)({key:"wq.webmonitor.xcx.bind.LoginBrigdeAuthName",bizId:"1043",opId:"165",errBizId:"1043",errOpId:"50",reportHook:function(e){return~[0,13].indexOf(+e.retcode)?{code:0}:{code:e.retcode,message:e.msg}}},a,c),dataType:o.default.isXCX?"":"jsonp"},u)).then(function(n){var o=n.body;13==o.retcode?t.doLogin().then(function(){r(d.LoginBrigdeAuthName(e,u))}).catch(function(){p(i.NOLOGIN_ERROR)}):r(o)}).catch(function(){p(i.NETWORK_ERROR)})})},getPswStatus:function(e,u){var d=this,a={wxapp:51,qqapp:129,wx:131,sq:133},c={wxapp:52,qqapp:130,wx:132,sq:134};return new r.default(function(r,p){(0,n.get)((0,i.getCgiParam)({funcid:"wqpinmgrutils.isPwdActive",data:e,ump:(0,i.handleUmpReport)({key:"wq.webmonitor.xcx.bind.PwdIsActive",bizId:"1043",opId:"168",errBizId:"1043",errOpId:"52",reportHook:function(e){return~[0,13].indexOf(+e.retcode)?{code:0}:{code:e.retcode,message:e.msg}}},a,c),dataType:o.default.isXCX?"":"jsonp"},u)).then(function(n){var o=n.body;13==o.retcode?t.doLogin().then(function(){r(d.getPswStatus(e,u))}).catch(function(){p(i.NOLOGIN_ERROR)}):r(o)}).catch(function(){p(i.NETWORK_ERROR)})})}};exports.default=u;
},{isPage:false,isComponent:false,currentFile:'pages/my_pages/accountv2/components/success-resource/model.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/my_pages/accountv2/components/success-resource/page.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){return e&&e.__esModule?e:{default:e}}Object.defineProperty(exports,"__esModule",{value:!0});var t=e(require("./store")),r=e(require("../../../../../common/wxcontext")),n=function(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var r in e)Object.prototype.hasOwnProperty.call(e,r)&&(t[r]=e[r]);return t.default=e,t}(require("../../../../../common/toast/toast")),i=require("@base/function"),c={store:t.default,properties:{cgiswicher:{type:Array,default:function(){return[]}}},watch:{cgiswicher:function(e){e&&e.length&&this.showSecureResource()}},created:function(){},methods:{showSecureResource:function(){var e=this,t="weixin"===r.default.JD.device.scene||"wxapp"===r.default.JD.device.scene?5:6;this.isWxEnv="weixin"===r.default.JD.device.scene,this.getAuthUserVerify(this.cgiswicher).then(function(t){t&&0==t.retcode&&(e.needAuth=2==t.status)}).catch(function(e){}),this.getPswStatus({source:t},this.cgiswicher).then(function(t){t&&0==t.retcode&&0==t.definePin&&0==t.isShortPwdActive&&(e.needSetPsw=!0)}).catch(function(e){})},handleSecureVeri:(0,i.throttle)(function(){var e=this,t=this.$root.bindObj.returnUrl,i="weixin"===r.default.JD.device.scene||"wxapp"===r.default.JD.device.scene?"weixin":"sq",c="";c=r.default.isXCX?538:"weixin"===r.default.JD.device.scene?526:537,this.LoginBrigdeAuthName({rurl:t,bussinessType:c,scene:i},this.cgiswicher).then(function(t){switch(+(t&&t.retcode)){case 0:e.$xgoto([t.redirect]);break;case 45:n.show({icon:n.ICON.INFO,content:"你已实名，请继续购物"});break;default:n.show({icon:n.ICON.INFO,content:"系统有点小问题，稍后再试哈！"})}}).catch(function(){n.show({icon:n.ICON.INFO,content:"系统有点小问题，稍后再试哈"})})},500),handleSecurePsw:(0,i.throttle)(function(){var e=this.$root.bindObj.returnUrl,t=r.default.JD.url.addUrlParam("https://wqs.jd.com/my/payPasswordManage.shtml",{pwdflag:3,rurl:e,ptag:"7414.6.11"});this.$xgoto([t])},500),handleSecureCoupon:(0,i.throttle)(function(){var e=this.$root.bindObj.returnUrl,t=r.default.JD.url.addUrlParam("https://bao.jd.com/giftpolicy/h5/receiveMain",{productCode:21000002,source:"SJWX",resourcePlace:"lbwcy",returnurl:encodeURIComponent(e)});this.$xgoto([t])})}};exports.default=c;
},{isPage:false,isComponent:false,currentFile:'pages/my_pages/accountv2/components/success-resource/page.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/my_pages/accountv2/components/success-resource/store.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){return e&&e.__esModule?e:{default:e}}Object.defineProperty(exports,"__esModule",{value:!0});var t=e(require("./model")),n=require("../../../../../common/logger"),u=e(require("../../../../../libs/promise.min")),r=new n.Logger("bindpopupv2/success_resource/store");exports.default=function(){return{state:{needAuth:!1,isWxEnv:!1,needSetPsw:!1},actions:{getAuthUserVerify:function(e){return new u.default(function(n,u){t.default.getAuthUserVerify(e).then(function(e){n(e)}).catch(function(e){r.error(e),u(e)})})},LoginBrigdeAuthName:function(e,n){return new u.default(function(u,o){t.default.LoginBrigdeAuthName(e,n).then(function(e){u(e)}).catch(function(e){r.error(e),o(e)})})},getPswStatus:function(e,n){return new u.default(function(u,o){t.default.getPswStatus(e,n).then(function(e){u(e)}).catch(function(e){r.error(e),o(e)})})}}}};
},{isPage:false,isComponent:false,currentFile:'pages/my_pages/accountv2/components/success-resource/store.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/my_pages/accountv2/components/switch-account/model.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){return e&&e.__esModule?e:{default:e}}Object.defineProperty(exports,"__esModule",{value:!0});var t=function(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var r in e)Object.prototype.hasOwnProperty.call(e,r)&&(t[r]=e[r]);return t.default=e,t}(require("../../../../../common/login/loginv1")),r=require("../../../../../common/request/request"),o=e(require("../../../../../libs/promise.min")),n=e(require("../../../../../common/wxcontext")),c=require("../../utils"),u={switchAccount:function(e){var u=this,i={wxapp:17,qqapp:135,wx:137,sq:139},d={wxapp:18,qqapp:136,wx:138,sq:140};return new o.default(function(o,s){(0,r.get)({url:"https://wq.jd.com/pinbind/switchAccount",data:e,ump:(0,c.handleUmpReport)({key:"wq.webmonitor.xcx.bind.switchAccount",bizId:"1043",opId:"17",errBizId:"1043",errOpId:"18",reportHook:function(e){return 0==e.retcode?{code:0}:{code:e.retcode,message:e.errmsg}}},i,d),dataType:n.default.isXCX?"":"jsonp"}).then(function(r){var n=r.body;n&&13==n.retcode?t.doLogin().then(function(){o(u.switchAccount(e))}).catch(function(e){s(e)}):0==n.retcode?o(n):s(n)}).catch(function(e){s(e)})})}};exports.default=u;
},{isPage:false,isComponent:false,currentFile:'pages/my_pages/accountv2/components/switch-account/model.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/my_pages/accountv2/components/switch-account/page.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function t(t){if(t&&t.__esModule)return t;var e={};if(null!=t)for(var n in t)Object.prototype.hasOwnProperty.call(t,n)&&(e[n]=t[n]);return e.default=t,e}function e(t){return t&&t.__esModule?t:{default:t}}Object.defineProperty(exports,"__esModule",{value:!0});var n=e(require("./store")),o=t(require("../../../../../common/toast/toast")),i=e(require("../../../../../common/wxcontext")),a=require("../../../../../common/timer-manage"),c=t(require("../../../../../common/cookie-v2/cookie")),r=require("../../ptag").SetPtag.getInstance(),s={store:n.default,properties:{accountData:{type:Object,default:function(){return{}}},env:{type:Object,default:function(){return{}}}},ready:function(){this.showSwitchAcc()},computed:{setSwitchAccNowText:function(){var t=this.accountData.setSwitchAccNowText;return t||"立即切换"},setSwitchAccTitle:function(){var t=this.accountData.setSwitchAccTitle;return t||"为提供更多优质服务，请切换至正式京东账户"}},methods:{showSwitchAcc:function(){var t=this.accountData;if(t){var e=t.pin,n=t.alias,o=t.otherPin,i="",a="",c=!0,r=!1,s=void 0;try{for(var u,l=o[Symbol.iterator]();!(c=(u=l.next()).done);c=!0){var w=u.value;0==w.defaultFlag&&(i=w.pin,a=w.alias||"")}}catch(t){r=!0,s=t}finally{try{!c&&l.return&&l.return()}finally{if(r)throw s}}this.setPinData(e,i),this.setNameData(n,a)}},syncCookiesCb:function(t,e,n,c,r){var s=this;t&&t.jump_url&&!this.env.isXCX?window.location.replace(i.default.JD.url.addUrlParam(t.jump_url,{returnurl:encodeURIComponent(c)})):(n&&o.show({icon:o.ICON.SUCCESS,content:"您已切换至正式京东账户"+e,duration:3e3}),window&&"miniprogram"===window.__wxjs_environment?i.default.JD.wxapp.goto(c,r):(0,a.createTimeout)(function(){/^(\/\/|(?:https?:)?\/\/)/g.test(c)?window.location.replace(c):"navigateBack"===r?wx.navigateBack({delta:1,fail:function(){return s.$xgoto([c,c],r)}}):s.$xgoto([c,c],r)},n?1500:200))},handleSwitchPin:function(t){var e=this,n=t.xcxEvent||t,a=this.accountData.returnUrl,s=+this.accountData.isShowSwitchAccSucToast,u=n.target.dataset.type,l=this.$root.bindObj,w=l.navBackType,h=l.sceneid,d=this.formalPin;switch(u){case"later":if(r.click("switchAccLaterBtn"),window&&"miniprogram"===window.__wxjs_environment)return void i.default.JD.wxapp.goto(a,"navigateBack");/^(\/\/|(?:https?:)?\/\/)/g.test(a)?window.history.back():"navigateBack"===w?wx.navigateBack({delta:1,fail:function(){return e.$xgoto([a,a],w)}}):this.$xgoto([a,a],w);break;case"now":r.click("switchAccNowBtn"),this.switchAccount(d,h).then(function(t){var n=function(){return e.syncCookiesCb(t,d,s,a,w)},o=t||{},i=o.wq_skey,r=void 0===i?"":i,u=o.pinStatus,l=void 0===u?"":u,h=o.flogin_pin,f=void 0===h?"":h,p=o.cookieFlag;if(1==(void 0===p?-1:p))if(f&&l){var v=[{name:"pin",value:f,options:{}},{name:"jdpin",value:f,options:{}},{name:"pinStatus",value:l,options:{}},{name:"wq_skey",value:r,options:{}}];c.setLoginCookies(v,n)}else n();else n()}).catch(function(t){o.show({icon:o.ICON.INFO,content:t.tips})})}}}};exports.default=s;
},{isPage:false,isComponent:false,currentFile:'pages/my_pages/accountv2/components/switch-account/page.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/my_pages/accountv2/components/switch-account/store.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){return e&&e.__esModule?e:{default:e}}Object.defineProperty(exports,"__esModule",{value:!0});var t=e(require("./model")),n=require("../../../../../common/logger"),r=function(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var n in e)Object.prototype.hasOwnProperty.call(e,n)&&(t[n]=e[n]);return t.default=e,t}(require("../../../../../common/base64/base64")),o=e(require("../../../../../libs/promise.min")),a=e(require("../../../../../common/wxcontext")),i=new n.Logger("bindpopupv2/switch_account/store");exports.default=function(){return{state:{defaultPin:"",defaultName:"",formalPin:"",formalName:"",fromtype:a.default.isWXXCX?"x":a.default.isQQXCX?"qqapp":"weixin"===a.default.JD.device.scene?"wx":"sq"},actions:{setPinData:function(e,t){this.defaultPin=e,this.formalPin=t},setNameData:function(e,t){this.defaultName=e,this.formalName=t},switchAccount:function(e,n){var a=this.accountData.returnUrl,u={expectPin:e=r.base64encode(encodeURIComponent(e)),rurl:a,fromtype:this.fromtype,sceneid:n,atk:9,flogin_appid:"wxae3e8056daea8727"};return new o.default(function(e,n){t.default.switchAccount(u).then(function(t){e(t)}).catch(function(e){i.error(e),n({tips:"切换失败，请稍后再试"})})})}}}};
},{isPage:false,isComponent:false,currentFile:'pages/my_pages/accountv2/components/switch-account/store.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/my_pages/accountv2/components/verify-code/page.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){return e&&e.__esModule?e:{default:e}}Object.defineProperty(exports,"__esModule",{value:!0});var t=e(require("./store")),i=e(require("../../utils")),o=function(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var i in e)Object.prototype.hasOwnProperty.call(e,i)&&(t[i]=e[i]);return t.default=e,t}(require("../../../../../common/toast/toast")),n=require("../../ptag"),s=require("@base/function"),r=n.SetPtag.getInstance(),a={data:{uuid:"",code:"",jcapPlugin:null,verifyTimer:null},properties:{param:{type:Object,default:function(){return{}}}},store:t.default,computed:{countDownText:function(){return this.count?this.count+"秒后重发":this.isGetVerify?"重新发送":"发送验证码"}},attached:function(){this.jcapPlugin=this.selectComponent("#myJcapPlugin")},methods:{listenVerifyInput:(0,s.throttle)(function(e,t){var i=(e.xcxEvent||e).detail.value.trim();if("manual"===t)return i;i.length?this.handleCloseBtnShow(!0):this.handleCloseBtnShow(!1),this.setInputValue(i)},50),handleVerNum:function(e){this.handleCloseBtnShow(!1),this.handleErrTips(!1),this.handleVerifyValue("")},handleVeriFocus:function(e){this.handleErrTips(!1),this.verifyFocus=!0},handleBtnClick:function(e){var t=(e.xcxEvent||e).target.dataset.type;"confirm"===t?r.click("verifycodeConfirm"):r.click("verifycodeConcel"),this.$emit("dealVeriBtnClick",t)},sendVerifyCode:(0,s.throttle)(function(e){var t=this,i=this.$root.selectComponent("#mobile-login")&&this.$root.selectComponent("#mobile-login").selectComponent("#wechat-login"),o=this.$root.selectComponent("#set-password");i&&r.click("verifyCodeInWxLogin"),o&&r.click("verifyCodeInSetPsd");var n=this.count,s=this.showSendCodeBg;if(0!==n||!s)return!1;this.handleErrTips(!1,""),this.$root.downgrade.isUseTwiceVerify&&wx.isWXXCX?this.$root.initCodeSession(this.param.appid,this).catch(function(e){t.handleErrTips(!0,"验证码发送失败，请稍后重试")}):this.dealVerifyCodeSend({codeSession:this.sessionId,codeApp:this.param.appid})},500),judgeLogin:function(e){var t=this.$root.bindObj,o=t.sceneid,n=t.returnUrl,s=this.uuid,r=this.param.mobile,a=3===e?this.verifyValue:"",c={channel:i.default.getEnv({shorthand:!1}),authtype:40,mobile:r,index:this.$root.rsaObj.keyIndex,rurl:n,code:a,veritype:e,sceneid:o,uuid:s};this.$root.judgeLogin(c,"wechat",this)},dealVerifyCodeSend:function(e){var t=this;this.$root.getWxCodeNew({channel:i.default.getEnv(),query:0,codeApp:e.codeApp||"",veriToken:e.veriToken||"",codeSession:e.codeSession||"",mobile:this.param.mobile}).then(function(e){var i=e.errcode,o=e.data,n=o.veritype,s=o.uuid;switch(t.uuid=s,t.veritype=n,t.judgeGetVerify(!0),+i){case 0:switch("wechat"===t.$root.bindObj.mode&&r.exposure("verCodeSendSuc"),+n){case 3:r.exposure("sendVerifyCodeSuc"),t.handleSuccessTips(!0),t.sendSucShow();break;case 100:r.exposure("sendVerifyCodeSuc"),t.judgeLogin(n);break;case 101:r.exposure("sendVerifyCodeFail"),t.handleErrTips(!0,"网络繁忙，请稍后再试");break;default:r.exposure("sendVerifyCodeFail"),t.handleErrTips(!0,"验证码发送失败，请稍后重试")}break;case 10002:r.exposure("sendVerifyCodeFail"),t.handleErrTips(!0,"微信绑定的手机号短期内注册频繁，请更换手机号重试","click");break;case 11604:r.exposure("sendVerifyCodeFail"),t.handleErrTips(!0,"验证码发送失败，请2分钟后重试");break;case 11605:case 11606:case 11701:r.exposure("sendVerifyCodeFail"),t.handleErrTips(!0,"您的操作太频繁，请稍后再试");break;case 2:case 100:case 10001:case 11999:case 99999:default:r.exposure("sendVerifyCodeFail"),t.handleErrTips(!0,"验证码发送失败，请稍后重试～")}t.showLoading=!1}).catch(function(e){t.handleErrTips(!0,"验证码发送失败，请稍后重试"),t.showLoading=!1,r.exposure("sendVerifyCodeFail")})},fixAutoFillBlur:function(e){var t=(e.xcxEvent||e).detail.value.trim();this.verifyFocus=!1,this.setInputValue(t),this.$clearTimeout(this.verifyTimer)},handleAutoFill:function(e){var t=this,i=this.$setTimeout(function e(){var o=t.verifyValue;t.setInputValue(o),/^\d{6}$/g.test(o)?(t.handleCloseBtnShow(!0),t.$clearTimeout(i)):(i=t.$setTimeout(e,250),t.verifyTimer=i)},1e3)},sendSucShow:function(){var e=this;this.countDown().then(function(){e.handleSuccessTips(!1)}),this.showSendCodeBgFn(!0)},countDown:function(){var e=this;return new Promise(function(t,i){var o=120,n=null,s=e;n=e.$setTimeout(function e(){o--,s.setCountDown(o),s.showSendCodeBgFn(!1),s.judgeGetVerify(!0),o<1?(s.showSendCodeBgFn(!0),s.judgeGetVerify(!1),s.$clearTimeout(n),t()):n=s.$setTimeout(e,1e3)},0)})},handleErrTipsClick:function(e){(e.xcxEvent||e).target.dataset.isclick&&(this.$root.handleBoxerShow(!1),this.$root.changeInputApp(0))},onSuccess:function(e){var t=e.detail;0==t.code?this.dealVerifyCodeSend({codeSession:this.sessionId,veriToken:t.vt,codeApp:this.param.appid}):this.handleErrTips(!0,"验证码发送失败，请稍后重试")},onJcapLoad:function(){r.exposure("jcapLoadInVerifyCode")},onJcapCancel:function(e){},onFailure:function(e){var t=this;switch(+e.detail.code){case 16807:r.click("jcapFaileAt16807InVerifyCode");break;case 16808:this.$root.initCodeSession(this.param.appid,this).catch(function(e){o.show({icon:o.ICON.INFO,content:"登录失败，请稍后尝试",page:t.$root})});break;case 16801:case 16802:default:r.exposure("jcapFaileInVerifyCode"),o.show({icon:o.ICON.INFO,content:"登录失败，请稍后尝试～",page:this.$root})}}}};exports.default=a;
},{isPage:false,isComponent:false,currentFile:'pages/my_pages/accountv2/components/verify-code/page.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/my_pages/accountv2/components/verify-code/store.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var e=function(e){return e&&e.__esModule?e:{default:e}}(require("../../../../../common/wxcontext"));exports.default=function(){return{state:{count:0,sendCodeText:"发送验证码",verifyFocus:!1,showCloseBtn:!1,verifyValue:"",modifyBtnLayout:"",showLoading:!1,showSendCodeBg:!0,isGetVerify:!1,showSucTips:!1,errTipsIsClick:!1,showErrTips:!1,sessionId:"",isXCX:e.default.isXCX,errTips:""},actions:{setInputValue:function(e){this.verifyValue=e},setCountDown:function(e){this.count=e},showSendCodeBgFn:function(e){this.showSendCodeBg=e},handleCloseBtnShow:function(e){this.showCloseBtn=e},handleVerifyValue:function(e){var s=this;this.verifyValue=e,this.$setTimeout(function(){s.verifyFocus=!0},100)},handleErrTips:function(e,s,i){this.errTipsIsClick="click"===i&&i,e?(this.errTips=s,this.handleSuccessTips(!1)):this.errTips="",this.showErrTips=e},judgeGetVerify:function(e){this.isGetVerify=e},handleSuccessTips:function(e){this.showSucTips=e,this.modifyBtnLayout=e?"relative":""}}}};
},{isPage:false,isComponent:false,currentFile:'pages/my_pages/accountv2/components/verify-code/store.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/my_pages/accountv2/components/wechat-login/model.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var e=function(e){if(e&&e.__esModule)return e;var r={};if(null!=e)for(var t in e)Object.prototype.hasOwnProperty.call(e,t)&&(r[t]=e[t]);return r.default=e,r}(require("../../../../../common/login/loginv1")),r=require("../../../../../common/request/request"),t=function(e){return e&&e.__esModule?e:{default:e}}(require("../../../../../libs/promise.min")),o=require("../../utils"),n={fetchPhoneNumber:function(){var n=this,u=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},i={wxapp:19,qqapp:141,wx:143,sq:145},a={wxapp:20,qqapp:142,wx:144,sq:146};return new t.default(function(t,c){(0,r.get)({url:"https://wq.jd.com/mlogin/wxapp/GetPhoneNum",data:u,ump:(0,o.handleUmpReport)({key:"wq.webmonitor.xcx.bind.GetPhoneNum",bizId:"1043",opId:"19",errBizId:"1043",errOpId:"20",reportHook:function(e){return 0==e.retCode?{code:0}:{code:e.retCode,message:e.retMsg}}},i,a)}).then(function(r){var o=r.body;r.header;if(o){var i=o.retCode;13==i?e.doLoin().then(function(){t(n.fetchPhoneNumber(u))}).catch(function(e){c(e)}):0==i?t(o):c(o)}else c(o)}).catch(function(e){c(e)})})}};exports.default=n;
},{isPage:false,isComponent:false,currentFile:'pages/my_pages/accountv2/components/wechat-login/model.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/my_pages/accountv2/components/wechat-login/page.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){if(e&&e.__esModule)return e;var o={};if(null!=e)for(var t in e)Object.prototype.hasOwnProperty.call(e,t)&&(o[t]=e[t]);return o.default=e,o}function o(e){return e&&e.__esModule?e:{default:e}}Object.defineProperty(exports,"__esModule",{value:!0});var t=o(require("./store")),i=e(require("../../../../../common/toast/toast")),n=o(require("../../utils")),c=e(require("../../../../../common/modal/modal")),r=require("../../ptag"),a=require("../../zwx"),s=require("@base/function"),u=r.SetPtag.getInstance(),h={properties:{triggerBind:{type:Boolean,default:!1},isSelectProtocal:{type:Boolean,default:!1},downgrade:{type:Object,default:function(){return{}}},isBottomIcon:{type:Boolean,default:!1},encryptedData:{type:String,default:""},iv:{type:String,default:""},code:{type:String,default:""}},data:{uuid:"",veritype:""},store:t.default,attached:function(){a.wxLogIns.pv()},watch:{triggerBind:function(){var e=this;if(this.triggerBind){var o={encrytData:this.encryptedData,iv:this.iv,code:this.code};this.fetchPhoneNumber(o).then(function(o){e.$setTimeout(function(){e.$root.setCookieLocker(!1)},1e3),e.judgeNumType()}).catch(function(){e.$root.setCookieLocker(!1),e.$root.showLogin="mobile",i.show({icon:i.ICON.INFO,content:"微信授权失败，请重试或使用其他登录方式",page:e.$root})})}}},methods:{getPhoneNumber:function(e){var o=this,t=e.detail,n=t.encryptedData,c=t.iv,r=t.errno;if("1400001"==""+(void 0===r?-1:r))this.$root.showLogin="mobile",this.$root.hideWechat=!0;else if(n&&c){a.wxLogIns.exposure({eid:"W_jdgwxcx_WXLogin_Login"}),u.click("wechatLoginGetPhoneNumber");var s={encrytData:n,iv:c};s.code=this.code,this.fetchPhoneNumber(s).then(function(e){o.$setTimeout(function(){o.$root.setCookieLocker(!1)},1e3),o.judgeNumType()}).catch(function(e){o.$root.setCookieLocker(!1),i.show({icon:i.ICON.INFO,content:"微信授权失败，请重试或使用其他登录方式～",page:o.$root})})}else this.$root.setCookieLocker(!1),u.click("wechatLoginRefuseGetPhone")},judgeNumType:function(){var e=this;this.$root.getWxCodeNew({channel:n.default.getEnv(),query:1,mobile:this.mobile}).then(function(o){var t=o.errcode,n=o.data,r=n.veritype,a=n.uuid;switch(e.uuid=a,+t){case 0:switch(+r){case 3:e.handleBoxerShow(!0),e.verifyCodeParam={mobile:e.mobile,appid:1000058},u.exposure("wechatLoginCodeAt3");break;case 100:e.judgeLogin(r);break;case 101:i.show({icon:i.ICON.INFO,content:"网络繁忙，请稍后再试",page:e.$root});break;default:i.show({icon:i.ICON.INFO,content:"登录失败，请重试~",page:e.$root})}break;case 2:case 100:i.show({icon:i.ICON.INFO,content:"登录失败，请重试～",page:e.$root});break;case 10001:i.show({icon:i.ICON.INFO,content:"登录失败，请检查手机号是否输入正确",page:e.$root});break;case 10002:i.show({icon:i.ICON.INFO,content:"微信绑定的手机号短期内注册频繁，请更换手机号重试",page:e.$root});break;case 99999:default:c.show({title:"登录失败",content:"您可尝试其他登录方式，如账户密码登录或短信验证码登录~",confirmText:"知道了",confirmColor:"#E93B3D",page:e.$root})}}).catch(function(o){c.show({title:"登录失败",content:"您可尝试其他登录方式，如账户密码登录或短信验证码登录。",confirmText:"知道了",confirmColor:"#E93B3D",page:e.$root})})},judgeLogin:function(e){var o=this,t=this.$root.bindObj,i=t.sceneid,c=t.returnUrl,r=this.selectComponent("#verify-code"),a=this.mobile,s=this.uuid,u=3===e?r.verifyValue:"",h={channel:n.default.getEnv(),authtype:40,mobile:a,index:this.$root.rsaObj.keyIndex,rurl:c,code:u,veritype:e,sceneid:i,uuid:s};this.$root.judgeLogin(h,"wechat",r||this).then(function(e){return o.handleWxLoginRes(e)}).catch(function(){})},handleWxLoginRes:function(e){e&&90022!=+e.errcode&&(this.handleBoxerShow(!1),u.exposure("bindCodeAt90022"))},handleWxLogin:function(){var e=this;if(this.isBottomIcon?this.$root.isShowAccountLogin?a.pasLogIns.click({eid:"W_jdgwxcx_PassLogin_WXSwitch"}):this.$root.isShowMobileLogin&&a.mobLogIns.click({eid:"W_jdgwxcx_MsgLogin_WXSwitch"}):a.wxLogIns.click({eid:"W_jdgwxcx_WXLogin_QuickLogin"}),!this.$root.isSelectProtocal)return u.exposure("protocalTipShow"),void(this.$root.isShowProtocalTip=!0);this.$root.setCookieLocker(!0),u.exposure("wechatLoginBtn"),u.click("wechatLoginBtn"),wx.login({success:function(o){o&&o.code&&(e.code=o.code)},fail:function(o){i.show({icon:i.ICON.INFO,content:"微信授权失败，请重试或使用其他登录方式~",page:e.$root})}})},dealVeriBtnClick:(0,s.throttle)(function(e){var o=this,t=this.selectComponent("#verify-code");switch(e.detail){case"cancel":this.handleBoxerShow(!1),u.click("verifyCodeCancelAtWechatLogin");break;case"confirm":u.click("verifyCodeConfirmAtWechatLogin"),this.$setTimeout(function(){/^\d{6}$/g.test(t.verifyValue)?(o.judgeLogin(3),"wechat"===o.$root.bindObj.mode&&u.exposure("wechatLogin")):t.handleErrTips(!0,"验证码错误，请重新输入")},50)}},100)}};exports.default=h;
},{isPage:false,isComponent:false,currentFile:'pages/my_pages/accountv2/components/wechat-login/page.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/my_pages/accountv2/components/wechat-login/store.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){return e&&e.__esModule?e:{default:e}}Object.defineProperty(exports,"__esModule",{value:!0});var o=e(require("./model")),t=e(require("../../../../../libs/promise.min")),n=require("../../../../../common/logger"),r=e(require("../../../../../common/wxcontext")),i=new n.Logger("bindpopupv2/wechat_login/store");exports.default=function(){return{state:{verifyCodeParam:{},mobile:"",showWechatLogin:!1},actions:{handleBoxerShow:function(e){this.showWechatLogin=e},fetchPhoneNumber:function(){var e=this,n=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},u={appid:2==r.default.JD.cookie.get("wxapp_type")?"wxca1fe42a16552094":"wx91d27dbf599dff74",_t:Math.round(2147483647*Math.random())};return n=Object.assign({},u,n),new t.default(function(t,r){o.default.fetchPhoneNumber(n).then(function(o){if(o&&o.phoneNum){var n="0086";o&&o.countryCode&&(n=("0000"+o.countryCode).substr(o.countryCode.length)),e.mobile="0086"===n?o.phoneNum:"+"+n+o.phoneNum,t(e.mobile)}else i.error(o),r({tips:"获取微信授权手机号失败"})}).catch(function(e){i.error(e),r({tips:"获取微信授权手机号失败"})})})}}}};
},{isPage:false,isComponent:false,currentFile:'pages/my_pages/accountv2/components/wechat-login/store.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/my_pages/accountv2/exposurePtag.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){return e&&e.__esModule?e:{default:e}}function a(e,a){if(!(e instanceof a))throw new TypeError("Cannot call a class as a function")}Object.defineProperty(exports,"__esModule",{value:!0});var u=function(){function e(e,a){for(var u=0;u<a.length;u++){var t=a[u];t.enumerable=t.enumerable||!1,t.configurable=!0,"value"in t&&(t.writable=!0),Object.defineProperty(e,t.key,t)}}return function(a,u,t){return u&&e(a.prototype,u),t&&e(a,t),a}}(),t=e(require("../../../common/wxcontext")),d=e(require("../../../api/Ptag/report_manager_wqvue")),o=function(){function e(){a(this,e)}return u(e,[{key:"register",value:function(){t.default.isXCX?d.default.addPtagExposure("7597.5.56"):d.default.addPtagExposure("7597.4.53")}},{key:"completeInfo",value:function(){this.register()}},{key:"mobileRegister",value:function(){t.default.isXCX?d.default.addPtagExposure("7597.5.69"):d.default.addPtagExposure("7597.4.67")}},{key:"wechatRegister",value:function(){d.default.addPtagExposure("7597.5.70")}},{key:"setPassword",value:function(){t.default.isXCX?d.default.addPtagExposure("7597.5.57"):d.default.addPtagExposure("7597.4.54")}},{key:"noToken",value:function(){t.default.isXCX?d.default.addPtagExposure("7597.5.58"):d.default.addPtagExposure("7597.4.55")}},{key:"mobileLoginShow",value:function(){d.default.addPtagExposure("7608.5.1")}},{key:"mobileLoginMode",value:function(){t.default.isXCX?d.default.addPtagExposure("7597.5.28"):d.default.addPtagExposure("7597.4.29")}},{key:"accountLoginShow",value:function(){d.default.addPtagExposure("7608.6.1")}},{key:"accountLogin",value:function(){d.default.addPtagExposure("7608.6.2")}},{key:"accountLoginMode",value:function(){t.default.isXCX?d.default.addPtagExposure("7597.5.29"):d.default.addPtagExposure("7597.4.30")}},{key:"wechatLogin",value:function(){d.default.addPtagExposure("7608.7.8")}},{key:"mobileLoginSuc",value:function(){d.default.addPtagExposure("7608.5.8")}},{key:"wechatLoginSuc",value:function(){d.default.addPtagExposure("7608.7.12")}},{key:"accountLoginSuc",value:function(){for(var e=arguments.length,a=Array(e),u=0;u<e;u++)a[u]=arguments[u];"account"===[].concat(a)[0]?d.default.addPtagExposure("7608.6.4"):t.default.isXCX?d.default.addPtagExposure("7597.5.71"):d.default.addPtagExposure("7597.4.68")}},{key:"verCodeSendSuc",value:function(){d.default.addPtagExposure("7608.7.7")}},{key:"sendCodeSuc",value:function(){d.default.addPtagExposure("7608.5.3")}},{key:"sendVerifyCodeSuc",value:function(){t.default.isXCX&&d.default.addPtagExposure("7597.5.16")}},{key:"sendVerifyCodeFail",value:function(){t.default.isXCX&&d.default.addPtagExposure("7597.5.17")}},{key:"sendMobileCodeFail",value:function(){t.default.isXCX?d.default.addPtagExposure("7597.5.13"):d.default.addPtagExposure("7597.4.13")}},{key:"sendMobileCodeSuc",value:function(){d.default.addPtagExposure("7608.5.3")}},{key:"mobileLoginClickShow",value:function(){d.default.addPtagExposure("7608.5.4")}},{key:"sendVerifyCodeSuc",value:function(){t.default.isXCX&&d.default.addPtagExposure("7597.5.16")}},{key:"sendVerifyCodeFail",value:function(){t.default.isXCX&&d.default.addPtagExposure("7597.5.17")}},{key:"switchAccountShow",value:function(){t.default.isXCX?d.default.addPtagExposure("7597.5.66"):d.default.addPtagExposure("7597.4.63")}},{key:"userBind",value:function(){t.default.isXCX?d.default.addPtagExposure("7597.5.1"):d.default.addPtagExposure("7597.4.1")}},{key:"bindCodeAt90022",value:function(){t.default.isXCX&&d.default.addPtagExposure("7597.5.11")}},{key:"bindCodeAt10011",value:function(){d.default.addPtagExposure("7597.5.21")}},{key:"bindCodeAt90006",value:function(){t.default.isXCX?d.default.addPtagExposure("7597.5.20"):d.default.addPtagExposure("7597.4.20")}},{key:"bindCodeAt90022InMobile",value:function(){d.default.addPtagExposure("7597.5.13")}},{key:"h5codeSessionAt1000049",value:function(){d.default.addPtagExposure("7597.2.48")}},{key:"h5codeSessionAt1000080",value:function(){d.default.addPtagExposure("7597.2.58")}},{key:"captchaLoadError",value:function(){d.default.addPtagExposure("7597.2.47")}},{key:"jcapLoad",value:function(){t.default.isXCX?d.default.addPtagExposure("7597.5.52"):d.default.addPtagExposure("7597.4.50")}},{key:"jcapFailure",value:function(){t.default.isXCX?d.default.addPtagExposure("7597.5.51"):d.default.addPtagExposure("7597.4.49")}},{key:"jdLoginEntry",value:function(){d.default.addPtagExposure("7597.4.28")}},{key:"jcapLoadInMobile",value:function(){t.default.isXCX?d.default.addPtagExposure("7597.5.52"):d.default.addPtagExposure("7597.4.50")}},{key:"jcapFaileInMobile",value:function(){t.default.isXCX?d.default.addPtagExposure("7597.5.51"):d.default.addPtagExposure("7597.4.49")}},{key:"jcapFaileInVerifyCode",value:function(){t.default.isXCX?d.default.addPtagExposure("7597.5.51"):d.default.addPtagExposure("7597.4.49")}},{key:"verifyCodeAtSetPassword",value:function(){t.default.isXCX?d.default.addPtagExposure("7597.5.62"):d.default.addPtagExposure("7597.4.59")}},{key:"verifyCodeConfirmRegErrAtSetPsd",value:function(){d.default.addPtagExposure("7597.5.17")}},{key:"jcapLoadInVerifyCode",value:function(){t.default.isXCX?d.default.addPtagExposure("7597.5.52"):d.default.addPtagExposure("7597.4.50")}},{key:"wechatLoginCodeAt3",value:function(){t.default.isXCX&&d.default.addPtagExposure("7597.5.14")}},{key:"wechatLoginBtn",value:function(){t.default.isXCX&&d.default.addPtagExposure("7597.5.32")}},{key:"protocalTipShow",value:function(){d.default.addPtagExposure("7597.5.89")}}],[{key:"getInstance",value:function(){return e.instance||(e.instance=new e),e.instance}}]),e}();exports.default=o;
},{isPage:false,isComponent:false,currentFile:'pages/my_pages/accountv2/exposurePtag.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/my_pages/accountv2/fm.min.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function t(){e(),n(),i(),c(),r(),a(),o(),f()}function e(){try{M._getSystemInfo=!1,wx.getSystemInfo({success:function(t){s({vlv:t.SDKVersion,ve:t.version||"",fs:t.fontSizeSetting||-1,la:t.language||"",br:t.brand||"",mo:t.model||"",pr:t.pixelRatio||-1,pl:t.platform||"",sh:t.screenHeight||"",sw:t.screenWidth||"",sbh:t.statusBarHeight||"",sy:t.system||"",wh:t.windowHeight||"",ww:t.windowWidth||"",bl:t.benchmarkLevel||""})},complete:function(t){M._getSystemInfo=!0}})}catch(t){M._getSystemInfo=!0}}function n(){try{M._getNetworkType=!1,wx.getNetworkType({success:function(t){s({nt:t.networkType||""})},complete:function(t){M._getNetworkType=!0}})}catch(t){M._getNetworkType=!0}}function i(){try{M._getWifiInfo=!1,wx.getConnectedWifi({success:function(t){if(t.wifi)for(var e in t.wifi){var n={};n.bs=t.wifi.BSSID,n.ss=t.wifi.SSID,n.aj=t.wifi.autoJoined,n.jj=t.wifi.justJoined,n.sc=t.wifi.secure,n.sgs=t.wifi.signalStrength,s({wi:n})}},complete:function(t){M._getWifiInfo=!0}})}catch(t){M._getWifiInfo=!0}}function c(){try{M._getHCEState=!1,wx.getHCEState({success:function(t){s(t&&0==t.errCode?{hh:0}:t.errCode?{hh:t.errCode}:{hh:1})},fail:function(t){s({hh:1})},complete:function(){M._getHCEState=!0}})}catch(t){s({hh:-1}),M._getHCEState=!0}}function r(){try{M._getScreenBrightness=!1,wx.getScreenBrightness({success:function(t){s({sbr:t.value})},complete:function(t){M._getScreenBrightness=!0}})}catch(t){M._getScreenBrightness=!0}}function a(){try{var t=wx.getAccountInfoSync();t&&t.miniProgram&&s({vid:t.miniProgram.appId})}catch(t){}}function o(){try{wx.getSetting({success:function(t){t.authSetting["scope.userLocation"]&&function(){try{M._getLocation=!1,wx.getLocation({success:function(t){s({lat:t.latitude,lon:t.longitude,sp:t.speed,ac:t.accuracy,al:t.altitude,va:t.verticalAccuracy,ha:t.horizontalAccuracy})},complete:function(t){M._getLocation=!0}})}catch(t){M._getLocation=!0}}()}})}catch(t){}}function f(){try{wx.getSetting({success:function(t){t.authSetting["scope.userInfo"]&&function(){try{M._getUserInfo=!1,wx.getUserInfo({success:function(t){t.userInfo&&s({au:t.userInfo.avatarUrl,ge:t.userInfo.gender,nn:t.userInfo.nickName,city:t.userInfo.city,province:t.userInfo.province,country:t.userInfo.country})},complete:function(t){M._getUserInfo=!0}})}catch(t){M._getUserInfo=!0}}()}})}catch(t){}}function s(t){if(t)for(var e in t)"errMsg"!=e&&(C[e]=t[e])}function u(t){var e=0,n=null;p(wx.getSystemInfoSync().SDKVersion,"1.9.9")>=0?n=setInterval(function(){var i=!0;for(var c in M)M[c]||(i=!1);(i||e>=20)&&(clearInterval(n),h(C,function(e){s({ci:e}),t&&t()})),e++},m):t&&t()}function l(t){I=!1;var e=wx.getStorageSync("tk");C.bk=_,C.cpi&&delete C.cpi,C.unionid&&delete C.unionid;var n=d(C);wx.request({url:v+"/stone/1/"+(void 0==e||null==e||""==e?"L64RTJ562VJEYNEQN67XMUWSR4UFLOIQHJYZ3MWERRIKJGP24SDSBDS4I4AMVU24Y3Y7A4UPDICN2":e),method:"POST",data:n,header:S,success:function(t){t.data&&0==t.data.code&&t.data.data&&wx.setStorageSync("tk",t.data.data.tk)},fail:function(t){},complete:function(e){g&&g(t,e),I=!0}})}function g(t,e){var n=wx.getStorageSync("tk");e.data?0==e.data.code?(e.data.data&&e.data.data.tk&&(n=e.data.data.tk),t({tk:e.data.data.tk})):t({errMsg:e.data.msg,tk:n}):t({errMsg:e.errMsg,tk:n})}function h(t,e,n,i){var c=wx.createCanvasContext(P,this);if(c){c.rect(0,0,10,10),c.rect(2,2,6,6),c.textBaseline="alphabetic",c.fillStyle="#f60",c.fillRect(125,1,62,20),c.fillStyle="#069",c.fillText("Cwwm aa fjorddbank glbyphs veext qtuiz, 😃",2,15),c.fillStyle="rgba(102, 204, 0, 0.2)",c.font="18pt Arial",c.fillText("Cwwm aa fjorddbank glbyphs veext qtuiz, 😃",4,45),c.fillStyle="rgb(255,0,255)",c.beginPath(),c.arc(50,50,50,0,2*Math.PI,!0),c.closePath(),c.fill(),c.fillStyle="rgb(0,255,255)",c.beginPath(),c.arc(100,50,50,0,2*Math.PI,!0),c.closePath(),c.fill(),c.fillStyle="rgb(255,255,0)",c.beginPath(),c.arc(75,100,50,0,2*Math.PI,!0),c.closePath(),c.fill(),c.fillStyle="rgb(255,0,255)",c.arc(75,75,75,0,2*Math.PI,!0),c.arc(75,75,25,0,2*Math.PI,!0),c.fill(),c.beginPath(),c.textBaseline="top",c.font="14px Arial",c.fillStyle="#000",c.closePath();for(var r="",a=["cpi","br","mo","pr","pl","sh","sw","hh"],o=0;o<a.length;o++)r=t[a[o]]||"",c.fillText(r,0,15*(o+1));var f="";c.draw(!1,function(){wx.canvasToTempFilePath({canvasId:P,x:0,y:0,width:100,height:100,destWidth:100,destHeight:100,fileType:"png",success:function(t){t.tempFilePath;try{var n=wx.getFileSystemManager().readFileSync(t.tempFilePath,"base64");f=y.hexMD5(n),e&&e(f)}catch(t){e&&e("")}},fail:function(t){e&&e("")},complete:function(t){i&&i(t)}})})}else n&&n instanceof Function&&n({errMsg:"Canvas creation failed,Please check if canvasId is consistent"})}function d(t){var e=JSON.stringify(t);t=encodeURIComponent(e);var n,i,c,r,a,o="",f="",s="",u=0;do{c=(n=t.charCodeAt(u++))>>2,r=(3&n)<<4|(i=t.charCodeAt(u++))>>4,a=(15&i)<<2|(f=t.charCodeAt(u++))>>6,s=63&f,isNaN(i)?a=s=64:isNaN(f)&&(s=64),o=o+A.charAt(c)+A.charAt(r)+A.charAt(a)+A.charAt(s),n=i=f="",c=r=a=s=""}while(u<t.length);return o+"/"}function p(t,e){t=t.split("."),e=e.split(".");for(var n=Math.max(t.length,e.length);t.length<n;)t.push("0");for(;e.length<n;)e.push("0");for(var i=0;i<n;i++){var c=parseInt(t[i]),r=parseInt(e[i]);if(c>r)return 1;if(c<r)return-1}return 0}var y=function(){function t(t,e){var n=(65535&t)+(65535&e);return(t>>16)+(e>>16)+(n>>16)<<16|65535&n}function e(e,n,i,c,r,a){return t(function(t,e){return t<<e|t>>>32-e}(t(t(n,e),t(c,a)),r),i)}function n(t,n,i,c,r,a,o){return e(n&i|~n&c,t,n,r,a,o)}function i(t,n,i,c,r,a,o){return e(n&c|i&~c,t,n,r,a,o)}function c(t,n,i,c,r,a,o){return e(n^i^c,t,n,r,a,o)}function r(t,n,i,c,r,a,o){return e(i^(n|~c),t,n,r,a,o)}return{hexMD5:function(e){return function(t){for(var e="",n=0;n<4*t.length;n++)e+="0123456789abcdef".charAt(t[n>>2]>>n%4*8+4&15)+"0123456789abcdef".charAt(t[n>>2]>>n%4*8&15);return e}(function(e){for(var a=1732584193,o=-271733879,f=-1732584194,s=271733878,u=0;u<e.length;u+=16){var l=a,g=o,h=f,d=s;o=r(o=r(o=r(o=r(o=c(o=c(o=c(o=c(o=i(o=i(o=i(o=i(o=n(o=n(o=n(o=n(o,f=n(f,s=n(s,a=n(a,o,f,s,e[u+0],7,-680876936),o,f,e[u+1],12,-389564586),a,o,e[u+2],17,606105819),s,a,e[u+3],22,-1044525330),f=n(f,s=n(s,a=n(a,o,f,s,e[u+4],7,-176418897),o,f,e[u+5],12,1200080426),a,o,e[u+6],17,-1473231341),s,a,e[u+7],22,-45705983),f=n(f,s=n(s,a=n(a,o,f,s,e[u+8],7,1770035416),o,f,e[u+9],12,-1958414417),a,o,e[u+10],17,-42063),s,a,e[u+11],22,-1990404162),f=n(f,s=n(s,a=n(a,o,f,s,e[u+12],7,1804603682),o,f,e[u+13],12,-40341101),a,o,e[u+14],17,-1502002290),s,a,e[u+15],22,1236535329),f=i(f,s=i(s,a=i(a,o,f,s,e[u+1],5,-165796510),o,f,e[u+6],9,-1069501632),a,o,e[u+11],14,643717713),s,a,e[u+0],20,-373897302),f=i(f,s=i(s,a=i(a,o,f,s,e[u+5],5,-701558691),o,f,e[u+10],9,38016083),a,o,e[u+15],14,-660478335),s,a,e[u+4],20,-405537848),f=i(f,s=i(s,a=i(a,o,f,s,e[u+9],5,568446438),o,f,e[u+14],9,-1019803690),a,o,e[u+3],14,-187363961),s,a,e[u+8],20,1163531501),f=i(f,s=i(s,a=i(a,o,f,s,e[u+13],5,-1444681467),o,f,e[u+2],9,-51403784),a,o,e[u+7],14,1735328473),s,a,e[u+12],20,-1926607734),f=c(f,s=c(s,a=c(a,o,f,s,e[u+5],4,-378558),o,f,e[u+8],11,-2022574463),a,o,e[u+11],16,1839030562),s,a,e[u+14],23,-35309556),f=c(f,s=c(s,a=c(a,o,f,s,e[u+1],4,-1530992060),o,f,e[u+4],11,1272893353),a,o,e[u+7],16,-155497632),s,a,e[u+10],23,-1094730640),f=c(f,s=c(s,a=c(a,o,f,s,e[u+13],4,681279174),o,f,e[u+0],11,-358537222),a,o,e[u+3],16,-722521979),s,a,e[u+6],23,76029189),f=c(f,s=c(s,a=c(a,o,f,s,e[u+9],4,-640364487),o,f,e[u+12],11,-421815835),a,o,e[u+15],16,530742520),s,a,e[u+2],23,-995338651),f=r(f,s=r(s,a=r(a,o,f,s,e[u+0],6,-198630844),o,f,e[u+7],10,1126891415),a,o,e[u+14],15,-1416354905),s,a,e[u+5],21,-57434055),f=r(f,s=r(s,a=r(a,o,f,s,e[u+12],6,1700485571),o,f,e[u+3],10,-1894986606),a,o,e[u+10],15,-1051523),s,a,e[u+1],21,-2054922799),f=r(f,s=r(s,a=r(a,o,f,s,e[u+8],6,1873313359),o,f,e[u+15],10,-30611744),a,o,e[u+6],15,-1560198380),s,a,e[u+13],21,1309151649),f=r(f,s=r(s,a=r(a,o,f,s,e[u+4],6,-145523070),o,f,e[u+11],10,-1120210379),a,o,e[u+2],15,718787259),s,a,e[u+9],21,-343485551),a=t(a,l),o=t(o,g),f=t(f,h),s=t(s,d)}return[a,o,f,s]}(function(t){for(var e=1+(t.length+8>>6),n=new Array(16*e),i=0;i<16*e;i++)n[i]=0;for(i=0;i<t.length;i++)n[i>>2]|=(255&t.charCodeAt(i))<<i%4*8;return n[i>>2]|=128<<i%4*8,n[16*e-2]=8*t.length,n}(e)))}}}(),S={"content-type":"application/json"},v="https://we.jd.com",w=!1,I=!0,m=100,b=null,x=null,_="",k="",P="fbfd3ec3c4ab4213b9a09b5c5e769ceb",C={sv:"1.0.2.4"},A="23IL<N01c7KvwZO56RSTAfghiFyzWJqVabGH4PQdopUrsCuX*xeBjkltDEmn89.-",M={_getSystemInfo:!0,_getNetworkType:!0,_getWifiInfo:!0,_getSoterAuthentication:!0,_getHCEState:!0,_getScreenBrightness:!0,_getLocation:!0,_getUserInfo:!0},N=function(e){if(t(),e&&"function"==typeof e){var n=null,i=0;n=setInterval(function(){i++;var t=b.retry||20;(I||i>t)&&(clearInterval(n),"plugin"!=k?u(function(t){l(e)}):l(e))},m)}};module.exports={config:function(t,e){b=e,x=t,_=e.bizKey,k=e.bizSource,w=!0},init:function(t){t&&t.openid&&s({oid:t.openid}),t&&t.unionid&&s({unionid:t.unionid})},getEid:function(t){N(t)}};
},{isPage:false,isComponent:false,currentFile:'pages/my_pages/accountv2/fm.min.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/my_pages/accountv2/model.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){return e&&e.__esModule?e:{default:e}}Object.defineProperty(exports,"__esModule",{value:!0});var t=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var o in n)Object.prototype.hasOwnProperty.call(n,o)&&(e[o]=n[o])}return e},n=function(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var n in e)Object.prototype.hasOwnProperty.call(e,n)&&(t[n]=e[n]);return t.default=e,t}(require("../../../common/login/login")),o=require("../../../common/request/request"),r=e(require("../../../libs/promise.min")),a=e(require("../../../common/wxcontext")),d=require("./utils"),i=require("../../../common/request/params-sign"),p={GetRsaKeyModulus:function(){var e={wxapp:1,qqapp:57,wx:59,sq:61},t={wxapp:2,qqapp:58,wx:60,sq:62};return new r.default(function(n,r){(0,o.get)({url:"https://wq.jd.com/pinbind/GetRsaKeyModulus",retry:3,ump:(0,d.handleUmpReport)({key:"wq.webmonitor.xcx.bind.GetRsaKeyModulus",bizId:"1043",opId:"1",errBizId:"1043",errOpId:"2",reportHook:function(e){return 0==e.retcode?{code:0}:{code:e.retcode,message:e.msg}}},e,t)}).then(function(e){var t=e.body;t&&0==t.retcode?n(t):r()}).catch(function(){r()})})},getCodeNew:function(e){var t=this,a={wxapp:3,qqapp:63,wx:65,sq:67},i={wxapp:4,qqapp:64,wx:66,sq:68};return new r.default(function(r,p){(0,o.get)({url:"https://wq.jd.com/pinbind/manage/GeneralSendCode",data:e,ump:(0,d.handleUmpReport)({key:"wq.webmonitor.xcx.bind.GeneralSendCode",bizId:"1043",opId:"3",errBizId:"1043",errOpId:"4",reportHook:function(e){return[0,10001,10002,11604,11605,11606,11701,11999].indexOf(e.errcode)>=0?{code:0}:{code:e.errcode,message:e.msg}}},a,i)}).then(function(o){var a=o.body;a&&13==a.errcode?n.doLogin().then(function(){r(t.getCodeNew(e))}).catch(function(e){p(d.NOLOGIN_ERROR)}):r(a)}).catch(function(e){p(d.NETWORK_ERROR)})})},bind:function(e){var a=this,p={wxapp:5,qqapp:69,wx:71,sq:73},c={wxapp:6,qqapp:70,wx:72,sq:74};return new r.default(function(r,u){var s=(e||{}).deviceName;(0,i.paramsSign)({color:!1,verifyCode:"2b7b7",data:{deviceName:s}}).then(function(i){var s=e;i.h5st&&(s=t({},e,{h5st:i.h5st,_stk:i._stk||"",_ste:2})),(0,o.post)({url:"https://wq.jd.com/pinbind/manage/GeneralBind",data:s,ump:(0,d.handleUmpReport)({key:"wq.webmonitor.xcx.bind.bind",bizId:"1043",opId:"5",errBizId:"1043",errOpId:"6",reportHook:function(e){return[0,70,10001,10011,60011,61001,62001,80002,80003,80008,80010,80024,80025,90002,90003,90006,90007,90008,90011,90012,90013,90014,90100,90105,90119,90022,90303,90308,91100,91110,92001,80029].indexOf(e.errcode)>=0?{code:0}:{code:e.errcode,message:e.msg}}},p,c)}).then(function(t){var o=t.body;t.header;o&&13==o.errcode?n.doLogin().then(function(){r(a.bind(e))}).catch(function(e){u(d.NOLOGIN_ERROR)}):r(o)}).catch(function(e){u(d.NETWORK_ERROR)})})})},getUserBind:function(e){var t=this,i=e.rurl,p=e.sceneid,c={wxapp:9,qqapp:75,wx:77,sq:79},u={wxapp:10,qqapp:76,wx:78,sq:80};return new r.default(function(r,s){(0,o.get)({url:"https://wq.jd.com/pinbind/getpinflw",data:{source:2,rurl:i,sceneid:p},ump:(0,d.handleUmpReport)({key:"wq.webmonitor.xcx.bind.getpinstatus",bizId:"1043",opId:"9",errBizId:"1043",errOpId:"10",reportHook:function(e){return 0==e.errcode?{code:0}:{code:e.errcode,message:e.msg}}},c,u),dataType:a.default.isXCX?"":"jsonp"}).then(function(o){var a=o.body;o.header;a&&1001==a.errcode?n.doLogin().then(function(){r(t.getUserBind(e))}).catch(function(e){s(e)}):r(a)}).catch(function(e){s(e)})})},getVeriyCodeToken:function(e){var t=this,a={wxapp:29,qqapp:81,wx:83,sq:85},i={wxapp:30,qqapp:82,wx:84,sq:86};return new r.default(function(r,p){(0,o.get)({url:"https://wq.jd.com/pinbind/manage/GeneralVerifyCode",data:e,ump:(0,d.handleUmpReport)({key:"wq.webmonitor.xcx.bind.generalVerifyCode",bizId:"1043",opId:"29",errBizId:"1043",errOpId:"30",reportHook:function(e){return~[0,13,90022].indexOf(e.errcode)?{code:0}:{code:e.errcode,message:e.msg}}},a,i)}).then(function(o){var a=o.body;o.header;a&&13==a.errcode?n.doLogin().then(function(){r(t.getVeriyCodeToken(e))}).catch(function(e){p(d.NOLOGIN_ERROR)}):r(a)}).catch(function(e){p(d.NETWORK_ERROR)})})},getInspireCoupon:function(){return new r.default(function(e,t){(0,o.get)({url:"https://wq.360buyimg.com/data/ppms/js/ppms.pagev34842.jsonp",dataType:a.default.isXCX?"":"jsonp",jsonpCallback:"showPageData34842"}).then(function(n){var o=n.body;n.header;if(o&&o.data){var r=o.data||[];e(r)}else t(o)}).catch(function(e){t(e)})})},getForceCoupon:function(){return new r.default(function(e,t){(0,o.get)({url:"https://wq.360buyimg.com/data/ppms/js/ppms.pagev34826.jsonp",dataType:a.default.isXCX?"":"jsonp",jsonpCallback:"showPageData34826"}).then(function(n){var o=n.body;n.header;if(o&&o.data){var r=o.data||[];e(r)}else t(o)}).catch(function(e){t(e)})})},getCouponPPMS:function(){var e=this;return new r.default(function(t,n){var o=[e.getInspireCoupon(),e.getForceCoupon()];r.default.all(o).then(function(e){Array.isArray(e)?t(e):n(e)}).catch(function(e){n(e)})})},getCodeSession:function(e,t){var n=e.appid,a=e.client,i={wxapp:24,qqapp:87,wx:89,sq:91},p={wxapp:25,qqapp:88,wx:90,sq:92};return new r.default(function(e,r){(0,o.get)((0,d.getCgiParam)({funcid:"wqpinmgrutils.GetCodeSession",data:{appId:n,bizClient:a},ump:(0,d.handleUmpReport)({key:"wq.webmonitor.xcx.bind.GetCodeSession",bizId:"1043",opId:"159",errBizId:"1043",errOpId:"25",reportHook:function(e){return 0==e.errcode?{code:0}:{code:e.errcode,message:e.msg}}},i,p)},t)).then(function(t){var n=t.body;t.header;n&&0==n.errcode?e(n.data):r(n)}).catch(function(e){r(e)})})},reportAuthPolicyProtocal:function(e){var t={wxapp:55,qqapp:93,wx:95,sq:97},n={wxapp:56,qqapp:94,wx:96,sq:98};return new r.default(function(r,i){(0,o.get)({url:"https://wq.jd.com/usermanage/ReportDataofPrivacyPolicy",data:e,ump:(0,d.handleUmpReport)({key:"wq.webmonitor.mjgj.xcx.bind.ReportDataofPrivacyPolicy",bizId:"1043",opId:"55",errBizId:"1043",errOpId:"56",reportHook:function(e){return 0==+e.retCode?{code:0}:{code:e.retCode,message:e.errMsg}}},t,n),dataType:a.default.isXCX?"":"jsonp"}).then(function(e){var t=e.body;t&&0==+t.retCode?r(t.data):i(t)}).catch(function(e){i(e)})})},getAllLockers:function(){return new r.default(function(e,t){(0,o.get)({url:"https://wq.360buyimg.com/data/ppms/js/ppms.pagev35862.jsonp",dataType:a.default.isXCX?"":"jsonp",jsonpCallback:"showPageData35862"}).then(function(n){var o=n.body;n.header;if(o&&o.data){var r=o.data||[];e(r)}else t(o)}).catch(function(e){t(e)})})},getBlockNumberPPMS:function(){return new r.default(function(e,t){(0,o.get)({url:"https://wq.360buyimg.com/data/ppms/js/ppms.pagev35848.jsonp",dataType:a.default.isXCX?"":"jsonp",jsonpCallback:"showPageData35848"}).then(function(n){var o=n.body;n.header;if(o&&o.data){var r=o.data||[];e(r)}else t(o)}).catch(function(e){t(e)})})},getDowngradeProcess:function(){return new r.default(function(e,t){(0,o.get)({url:"https://wq.360buyimg.com/data/ppms/js/ppms.pagev36894.jsonp",dataType:a.default.isXCX?"":"jsonp",jsonpCallback:"showPageData36894",timeout:300,ump:{key:"wq.webmonitor.mjgj.xcx.bind.getDowngradeProcess",bizId:"1043",opId:"43",errBizId:"1043",errOpId:"44",reportHook:function(e){return Array.isArray(e.data)&&e.data.length?{code:0}:{code:-1,message:"ppmsId 36894 "+e.data}}}}).then(function(n){var o=n.body;if(o&&o.data){var r=o.data||[];e(r)}else t(o)}).catch(function(e){t(e)})})}};exports.default=p;
},{isPage:false,isComponent:false,currentFile:'pages/my_pages/accountv2/model.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/my_pages/accountv2/page.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var o in e)Object.prototype.hasOwnProperty.call(e,o)&&(t[o]=e[o]);return t.default=e,t}function t(e){return e&&e.__esModule?e:{default:e}}Object.defineProperty(exports,"__esModule",{value:!0});var o=t(require("./store")),i=e(require("../../../common/toast/toast")),n=e(require("../../../common/modal/modal")),c=t(require("../../../common/wxcontext")),s=t(require("../../../libs/promise.min")),r=e(require("../../../common/localStorage")),a=e(require("../../../common/login/loginv1")),u=require("./ptag"),l=require("../../../config-api"),d=require("@base/function"),g=t(require("./utils")),h=e(require("../../../common/cookie-v2/cookie")),p=require("./zwx"),f=u.SetPtag.getInstance(),m={el:"#app",data:{loginSignal:"",old_sceneid:"",JcapOption:null,JcapPhone:null,login:{},isGetUserParam:!1,fmInfo:{},systemInfo:{},token:""},store:o.default,onLoad:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};this.showLoading=!0,this.hideWxLogin=!(!e||!e.hideWxLogin),this.initPage(e)},onShow:function(){c.default.isXCX||(this.listenKeyboardEvent(),this.judgeHorizontal()),this.isGetUserParam&&this.judgeUserBind()},onHide:function(){if(c.default.isXCX){var e=this.login;(""!=e.frozen&&e.frozen>=0&&e.frozen<=3||1==e.force&&!this.cookieLocker&&!this.isLogin)&&(h.removeCookie("wq_uin"),h.removeCookie("wq_skey"))}},onUnload:function(){if(c.default.isXCX){var e=this.login;a.clearLoginPromise(),(""!=e.frozen&&e.frozen>=0&&e.frozen<=3||1==e.force&&!this.isLogin)&&(h.removeCookie("wq_uin"),h.removeCookie("wq_skey"))}this.isShowAccountLogin?p.pasLogIns.click({eid:"W_jdgwxcx_PassLogin_Close"}):this.isShowMobileLogin?p.mobLogIns.click({eid:"W_jdgwxcx_MsgLogin_Close"}):p.wxLogIns.click({eid:"W_jdgwxcx_WXLogin_Close"})},computed:{calPolicyAndLoginTypeShow:function(){var e=this.showLogin,t=this.sucLog,o=this.isSetPsd;return["mobile","account","wechat"].includes(e)&&!t&&!o},isShowWechatLogin:function(){var e=this.showLogin,t=this.sucLog,o=this.isSetPsd,i=this.isXCX;return"wechat"===e&&i&&!t&&!o},isShowAccountLogin:function(){var e=this.showLogin,t=this.sucLog,o=this.isSetPsd;return"account"===e&&!t&&!o},isShowMobileLogin:function(){var e=this.showLogin,t=this.sucLog,o=this.isSetPsd;return["mobile","verify-mobile"].includes(e)&&!t&&!o},isHideWechatLogin:function(){return this.hideWechat||this.hideWxLogin}},watch:{},methods:{initPage:function(e){var t=this,o=function(o){if(t.getDowngradeProcess().then(function(){return t.setBindOption(e)}).then(function(){t.bindObj.title&&t.setBarTitle(),t.isGetUserParam=!0,t.judgeUserBind()}),!o){var n=t.env.isXCX;i.show({icon:i.ICON.INFO,content:"登录异常啦，回首页看看吧～"}),c.default.JD.report.umpBiz({bizid:1043,source:0,operation:147,result:1,message:"获取公钥失败"}),t.$setTimeout(function(){n?t.$xgoto([(0,l.getHomePage)(),""]):location.replace(c.default.JD.url.getPageUrl(c.default.JD.url.homeUrl))},1500)}};this.getRsaInfo(1).then(function(e){t.getAllLockers().then(function(){t.setBlockNumberLocker()}).catch(function(){return{}}),c.default.isXCX&&t.getFm(),t.getSystemInfoSync(),o(e)}).catch(function(e){return o(e)})},changeLoginMethod:function(e){var t=(e.xcxEvent||e).target.dataset.type;this.isShowProtocalTip=!1;var o=this.isShowWechatLogin&&!this.isHideWechatLogin;switch(t){case"mobile":f.click("mobileLogin"),f.exposure("mobileLoginMode"),o?p.wxLogIns.click({eid:"W_jdgwxcx_WXLogin_MsgSwitch"}):p.pasLogIns.click({eid:"W_jdgwxcx_PassLogin_Msgwitch"});break;case"account":f.click("accountLogin"),f.exposure("accountLoginMode"),o?p.wxLogIns.click({eid:"W_jdgwxcx_WXLogin_PassSwitch"}):p.mobLogIns.click({eid:"W_jdgwxcx_MsgLogin_PassSwitch"})}this.showLogin=t},showBlockNumberSelector:function(e){this.setShowBlockNumberSelector(!0)},closeBlockNumberSelector:function(e){this.setShowBlockNumberSelector(!1)},judgeUserBind:function(){var e=this,t=this.bindObj,o=t.returnUrl,i=t.sceneid,n=t.isShowSwitchAccLaterBtn,c=t.setSwitchAccNowText,s=t.setSwitchAccTitle,r=t.isShowSwitchAccSucToast;this.getUserBind({rurl:o,sceneid:i}).then(function(t){var i=t.state;t.returnUrl=o,3==i?(t.isShowSwitchAccLaterBtn=n,t.isShowSwitchAccSucToast=r,t.setSwitchAccNowText=c,t.setSwitchAccTitle=s,e.switchAccountData=t,e.showLogin="switchAccount",f.exposure("switchAccountShow")):e.setLoginStatus("alreadyBind",!0),e.showLoading=!1}).catch(function(){e.handleDownGradeProcess(),e.$setTimeout(function(){var t=e.bindObj,o=t.mode,i=t.encryptedData,n=t.iv,c=t.code;"account"===o&&f.exposure("accountLoginShow"),e.renderCoupon(),f.exposure("userBind"),e.triggerLoginReady="wechat"===o&&i&&n&&c,e.showLogin=o,e.showLoading=!1},0)})},renderCoupon:function(){var e=this;this.getCouponPPMS().then(function(t){var o=e.bindObj,i=o.activeid,n=o.sceneid,c=o.forceScene,s=t[0],r=t[1],a={};if(c=String(c),i){var u=e.showInspireScene(n,s);Object.assign(a,u)}else{var l=e.showForceScene(c,r);"undefined"!==c&&"NaN"!==c&&c&&Object.assign(a,l)}Object.keys(a).length&&(e.scene=a,e.sucStatus||(e.showScene=!0))}).catch(function(e){})},showInspireScene:function(e,t){var o={},i={guidePic:"https://img10.360buyimg.com/jdphoto/jfs/t24307/39/2583098382/17381/f7f7d67d/5b8548c9Nae797776.png",errText:"领取失败，优惠券已被抢光了",successSubtitle:"优惠券领取成功，将在几分钟内发放到您的账户"},n=!1;if(Array.isArray(t)){for(var c=0;c<t.length;c++){var s=t[c];if(~s.sceneidList.split(",").indexOf(e)){o.img=g.default.fixUrl(s.guidePic),o.type=1,o.errText=s.errText,o.successSubtitle=s.successSubtitle,n=!0;break}"0"===s.sceneidList&&Object.assign(i,s)}n||(o.img=g.default.fixUrl(i.guidePic),o.errText=i.errText,o.successSubtitle=i.successSubtitle,o.type=1)}return o},showForceScene:function(e,t){var o={};if(Array.isArray(t))for(var i=0;i<t.length;i++){var n=t[i];if(+e===i){o.title=n.guideTitle,o.subtitle=n.guideSubtitle,o.img=g.default.fixUrl(n.guidePic),o.type=2;break}}return o},dealReturnUrl:function(e){return new s.default(function(t){if(e){var o=navigator&&navigator.userAgent.toLowerCase(),i="";o&&(i=~o.indexOf("android")&&~o.indexOf("miniprogram")),window&&"miniprogram"===window.__wxjs_environment||i?/^\/pages/g.test(e)||(e="/pages/h5/index?encode_url="+encodeURIComponent(e)):c.default.isXCX||/^(http:|https:)?\/\/([\w-]+\.)+(jingxi|jd|360buy|360buyimg|jdpay|myqcloud|lecloud|aihuishou|letv)\.(com|hk)\//.test(e)||(e=g.default.fixUrl(c.default.JD.url.homeUrl)),e=g.default.fixUrl(e),t(e)}else c.default.isXCX?t((0,l.getHomePage)()):c.default.JD.wxapp.isWxapp(function(o){e=o?(0,l.getHomePage)():g.default.fixUrl(c.default.JD.url.homeUrl),t(e)})})},setForceLoginParam:function(e){var t=this;return new s.default(function(o){t.login.frozen=e.frozen,t.login.loginData=e.loginData,t.login.force=e.force,r.set("forceLogin",e,{expire:"1d"}).then(function(){t.getForceLoginParam().then(function(){return o()})}).catch(function(){c.default.JD.report.umpBiz({bizid:1043,source:0,operation:38,result:1,message:"accountv2写storage失败"}),o()})})},getForceLoginParam:function(){return new s.default(function(e){r.get("forceLogin",{}).then(function(t){if(t&&""!=t.frozen&&t.frozen>=0&&t.frozen<=3||1==t.force){var o=t.loginData;if(o)if("string"==typeof o&&""!==o&&(o=JSON.parse(o)),o.wid&&o.skey){o.wq_uin=o.wid,o.wq_skey=o.skey;try{h.setLoginCookie("jdpin",o.pin),h.setLoginCookie("wq_uin",o.wq_uin),h.setLoginCookie("wq_skey",o.wq_skey),c.default.JD.report.umpBiz({bizid:1043,source:0,operation:38,result:0,message:""})}catch(e){c.default.JD.report.umpBiz({bizid:1043,source:0,operation:38,result:1,message:"frozen:"+t.frozen+";force:"+t.force})}}else c.default.JD.report.umpBiz({bizid:1043,source:0,operation:38,result:1,message:"frozen:"+t.frozen+";force:"+t.force})}e()})})},solveSpecialParam:function(e){return e.returnUrl.match(location.pathname)?(e.sceneid=decodeURIComponent(c.default.JD.url.getUrlParam("sceneid",e.returnUrl))||e.sceneid,e.activeid=decodeURIComponent(c.default.JD.url.getUrlParam("activeid",e.returnUrl))||e.activeid,e.activeLevel=decodeURIComponent(c.default.JD.url.getUrlParam("activeLevel",e.returnUrl))||e.activeLevel,e.ptag=decodeURIComponent(c.default.JD.url.getUrlParam("ptag",e.returnUrl))||e.ptag,e.forceScene=decodeURIComponent(c.default.JD.url.getUrlParam("forceScene",e.returnUrl))||e.forceScene,e.returnText=decodeURIComponent(c.default.JD.url.getUrlParam("returnText",e.returnUrl))||e.returnText,e.returnUrl=decodeURIComponent(c.default.JD.url.getUrlParam("returnUrl",e.returnUrl))||g.default.fixUrl(c.default.JD.url.homeUrl),this.solveSpecialParam(e)):(e.returnUrl=g.default.fixUrl(e.returnUrl),e.returnText=e.returnText.replace("返回",""),e)},dealDefOption:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t={returnUrl:"",returnText:"",sceneid:"699994534",ptag:"138268.2.33",activeid:"",activeLevel:"",forceScene:"",navBackType:"",code:"",encryptedData:"",iv:"",title:"",frozen:"",loginData:{},force:0,mode:this.env.isWXXCX?"wechat":"mobile",isShowSwitchAccLaterBtn:1,setSwitchAccNowText:"",setSwitchAccTitle:"",isShowSwitchAccSucToast:1,isShowLoginSucStatus:1};for(var o in e)!c.default.isXCX&&"returnUrl"===o&&e[o]&&e[o].indexOf("/")>-1?e[o]=e[o]||t[o]:["loginData"].includes(o)?e[o]=e[o]||t[o]:e[o]=decodeURIComponent(e[o]||t[o]);return e=Object.assign({},t,e),e.returnText=e.returnText.replace("返回",""),e},setBindOption:function(e){var t=this;return"mobile"===e.mode&&f.exposure("mobileLoginShow"),new s.default(function(o){var i=function(e){t.bindObj=e,o()};e=t.dealDefOption(e),t.dealReturnUrl(e.returnUrl).then(function(o){e.returnUrl=o,e.navBackType=t.dealNavBackType(e),c.default.isXCX?t.setForceLoginParam(e).then(function(){return i(e)}):(o.match(location.pathname)&&(e=t.solveSpecialParam(e)),i(e))})})},findPassword:function(e){"forget"===(e.xcxEvent||e).target.dataset.type&&f.click("findPassword");var t=c.default.isXCX?"wxapp":"",o=this.bindObj.returnUrl;this.$xgoto(["https://plogin.m.jd.com/cgi-bin/m/mfindpwd"],{client_type:t,appid:c.default.isXCX?300:100,show_title:0,returnurl:encodeURIComponent(decodeURIComponent(o))})},showAlertTips:function(e){this.setBindAlert("relatedAccount")},judgeLogin:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=this,o=arguments[1],r=arguments[2];return new s.default(function(s){t.showLoading=!0,c.default.isXCX?e.flogin_appid=getApp().appId:e.flogin_appid="weixin"===c.default.JD.wxapp.device?"wxae3e8056daea8727":"100273020",Object.assign(e,t.fmInfo),Object.assign(e,t.systemInfo),t.bind(e).then(function(a){t.showLoading=!1;var u=a.errcode,l=a.data,d=l.remainderCount,g=l.isProperty,m=l.isMobileReg,w=l.verifyUrl,b=l.isDefault,x=l.token,L=l.opType,k=l.pin,v=h.getCookie("pin");switch(t.token=x,s(a),+u){case 0:switch(o){case"account":p.pasLogIns.exposure({eid:"W_jdgwxcx_PassLogin_SuccessExpo"});break;case"mobile":p.mobLogIns.exposure({eid:"W_jdgwxcx_MsgLogin_SuccessExpo"});break;case"wechat":p.wxLogIns.exposure({eid:"W_jdgwxcx_WXLogin_SuccessExpo"})}switch("mobile"===t.bindObj.mode&&f.exposure("mobileLoginSuc"),"wechat"===t.bindObj.mode&&f.exposure("wechatLoginSuc"),t.isLogin=!0,g||(20===e.authtype&&f.exposure("mobileRegister"),40===e.authtype&&f.exposure("wechatRegister")),t.env.isJxChannel&&t.reportAuthPolicyProtocal(),e.authtype){case 20:case 40:g||m?!g&&m?t.setLoginStatus("noAssetsRegistered"):g&&!m?(f.exposure("completeInfo"),t.loginSignal="assetsNoRegister",t.token||3!=L||20!==e.authtype?(f.exposure("setPassword"),t.isSetPsd=!0,t.psdObj={mobile:r.mobile,opAccount:k,token:t.token}):(f.exposure("noToken"),t.setLoginStatus("assetsNoRegister"))):g&&m&&t.setLoginStatus("assetsGetJDAccount"):(f.exposure("register"),t.loginSignal="noAssetsNoRegister",t.token||9!=L||20!==e.authtype?(f.exposure("setPassword"),t.isSetPsd=!0,t.psdObj={mobile:r.mobile,opAccount:k,token:t.token}):(f.exposure("noToken"),t.setLoginStatus("noAssetsNoRegister")));break;case 10:f.exposure("accountLoginSuc",t.bindObj.mode),g?t.setLoginStatus("assetsGetJDAccount"):t.setLoginStatus("noAssetsRegistered")}break;case 70:i.show({icon:i.ICON.INFO,content:"您的操作太频繁，请稍后再试",page:t.$root});break;case 10011:f.exposure("bindCodeAt10011"),r&&r.sendErrShow("验证码错误，请重新输入",!1,2);break;case 61001:b?t.setLoginStatus("twoAccDefaultPin",!0):v.length?t.setLoginStatus("getFormalPin",!0,v):t.setLoginStatus("getFormalPinFail",!0);break;case 80002:switch(o){case"verify-mobile":case"wechat":t.setBindAlert("relatedAccount");break;case"mobile":case"account":r.setLoginErrTips("DOM",0)}break;case 80003:i.show({icon:i.ICON.INFO,content:"您已登录过了，继续购物吧",page:t.$root}),t.$setTimeout(function(){var e=t.bindObj,o=e.returnUrl,i=e.navBackType;window&&"miniprogram"===window.__wxjs_environment?c.default.JD.wxapp.goto(o,i):/^(\/\/|(?:https?:)?\/\/)/g.test(o)?window.location.replace(o):"navigateBack"===i?wx.navigateBack({delta:1,fail:function(){return t.$xgoto([o,o],i)}}):t.$xgoto([o,o],i)},2e3);break;case 90002:(10==e.authtype&&/^\+/.test(e.username)||20==e.authtype&&/^\+/.test(e.mobile))&&n.show({title:"提示",content:"账户密码不匹配，若为非大陆手机号，请在手机号前加“四位国家区号”，不足则补0，如“0001”、“0355”，并在区号前加上“+”。例子：中国香港区号为852，手机号为91234567，则应在输入框填入+085291234567。",confirmText:"短信验证码登录",cancelText:"重新输入",confirmColor:"#E93B3D",showCancel:!0,page:t.$root,success:function(e){t.showLogin="account"},fail:function(e){}}),r.setLoginErrTips("账户名不存在，请重新输入",0);break;case 90003:r.setLoginErrTips("DOM",1,"Max");break;case 90006:(10==e.authtype&&/^\+/.test(e.username)||20==e.authtype&&/^\+/.test(e.mobile))&&n.show({title:"提示",content:"账户密码不匹配，若为非大陆手机号，请在手机号前加“四位国家区号”，不足则补0，如“0001”、“0355”，并在区号前加上“+”。例子：中国香港区号为852，手机号为91234567，则应在输入框填入+085291234567。",confirmText:"短信验证码登录",cancelText:"重新输入",confirmColor:"#E93B3D",showCancel:!0,page:t.$root,success:function(e){t.showLogin="account"},fail:function(e){}}),d<2?r.setLoginErrTips("DOM",1,"Min"):(r.setLoginErrTips("账户名与密码不匹配，请重新输入",1),r.showErrBgFn(!0,0),f.exposure("bindCodeAt90006"));break;case 90007:case 90011:case 90012:var S="企业账户、商家账户及特殊类型账户暂不支持登录";switch(o){case"verify-mobile":case"wechat":n.show({title:"企业账户提示",content:"您的手机号码已关联企业账户、商家账户及特殊类型账户暂不支持登录。请尝试使用其他手机号登录或注册。",confirmText:"知道了",confirmColor:"#E93B3D",page:t.$root});break;case"mobile":case"account":r.setLoginErrTips(S,0)}break;case 80010:t.setBindAlert("specialAccountType");break;case 80029:t.setBindAlert("businessAccount");break;case 90008:switch(o){case"verify-mobile":case"wechat":t.setBindAlert("invalidAccountWe");break;case"mobile":case"account":t.setBindAlert("invalidAccount")}break;case 90013:t.setBindAlert("lockAccount");break;case 90014:t.setBindAlert("lockoffAccount");break;case 90100:i.show({icon:i.ICON.INFO,content:"系统繁忙中，请稍后再试",page:t.$root});break;case 90105:t.setBindAlert("ipBlacklist");break;case 90119:case 62001:switch(o){case"verify-mobile":case"wechat":t.setBindAlert("frozenAccountWe");break;case"mobile":case"account":t.setBindAlert("frozenAccount")}break;case 90022:switch(o){case"wechat":r&&r.handleErrTips(!0,"验证码错误或已过期，请重新输入");break;case"verify-mobile":case"mobile":f.exposure("bindCodeAt90022InMobile"),r.sendErrShow("验证码错误或已过期，请重新输入",!1,1)}break;case 90308:t.setBindAlert("logoutAccErr");break;case 91100:if(w&&"null"!=w){switch(o){case"account":p.pasLogIns.exposure({eid:"W_jdgwxcx_PassLogin_RiskExpo"});break;case"mobile":p.mobLogIns.exposure({eid:"W_jdgwxcx_MsgLogin_RiskExpo"});break;case"wechat":p.wxLogIns.exposure({eid:"W_jdgwxcx_WXLogin_RiskExpo"})}t.$xgoto([""+w],{returnurl:c.default.isXCX?encodeURIComponent(encodeURIComponent(c.default.JD.url.addUrlParam("https://wxapplogin.m.jd.com/cgi-bin/ml/wxapp_redirect",{jumpType:t.bindObj.navBackType,returnurl:t.bindObj.returnUrl,type:c.default.JD.url.getUrlParam("type",w)}))):encodeURIComponent(t.bindObj.returnUrl)})}else i.show({icon:i.ICON.INFO,content:"登录失败，请稍后再试~",page:t.$root});break;case 91110:t.setBindAlert("noVerifyWay");break;case 91111:case 81111:t.setBindAlert("userMsgLeakage");break;case 2:case 100:case 10001:case 60001:case 80008:case 80024:case 80025:case 90303:case 60011:i.show({icon:i.ICON.INFO,content:"登录失败，请稍后试试~",page:t.$root});break;case 92001:t.setBindAlert("indepentLogout");break;case 99999:default:i.show({icon:i.ICON.INFO,content:"登录失败，请稍后尝试~",page:t.$root})}}).catch(function(){i.show({icon:i.ICON.INFO,content:"登录失败，请稍后重试",page:t.$root}),t.showLoading=!1})})},initCodeSession:function(e,t,o){var i=this;return this.showLoading=!0,new s.default(function(n,c){i.getCodeSession({appid:e,client:5}).then(function(e){e&&(t.sessionId=e),t.$nextTick(function(){t.jcapPlugin&&"function"==typeof t.jcapPlugin.init?(t.jcapPlugin.init(o),n()):c(),i.showLoading=!1})}).catch(function(e){i.showLoading=!1,c()})})},initH5CodeSession:function(e,t){var o=this;this.showLoading=!0,this.getCodeSession({appid:e,client:3}).then(function(n){o.showLoading=!1;var c=function(e){switch(e){case 1000049:f.exposure("h5codeSessionAt1000049");break;case 1000080:f.exposure("h5codeSessionAt1000080")}};"function"==typeof captchaLoadJS?captchaLoadJS({language:"1",display:"popup",onSuccess:function(e){var o=e&&e.vt;t(null,{vt:o,sessionId:n})},onLoad:function(e){},onFailure:function(i){switch(i&&i.code){case 16807:f.click("captchaLoadAt16807");break;case 16808:o.initH5CodeSession(e,t)}}},function(t){o.JcapPhone=t,o.JcapPhone.reset(n),c(e)}):(i.show({icon:i.ICON.INFO,content:"登录失败，请稍后重试~"}),o.loadJS(),f.exposure("captchaLoadError"))}).catch(function(e){o.showLoading=!1,i.show({icon:i.ICON.INFO,content:"登录失败，请稍后重试～"})})},listenKeyboardEvent:function(){var e=document.documentElement.clientHeight||document.body.clientHeight,t=~navigator.userAgent.toLowerCase().indexOf("android"),o=this;window.addEventListener("resize",(0,d.throttle)(function(i){if(90===window.orientation||-90===window.orientation?o.isHorizontal=!0:o.isHorizontal=!1,t){var n=document.documentElement.clientHeight||document.body.clientHeight,c=document.querySelector("#loginType");e-n>=100?c&&c.classList.add("relative"):c&&c.classList.remove("relative")}},20))},judgeHorizontal:function(){(90===window.orientation||-90===window.orientation)&&(this.isHorizontal=!0)},dealNavBackType:function(e){var t=e.returnUrl,o=e.navBackType;return o=g.default.tabPage.find(function(e){return new RegExp("^"+e).test(t)})?"switchTab":"navigateBack"!==o?"redirectTo":"navigateBack",e.navBackType=o,e.navBackType},loadBlockNumberGroups:function(){var e=this;this.getBlockNumberPPMS().then(function(t){t.length<1?(e.setBlockNumberLocked(!0),e.setBlockNumber("86")):e.blockNumberGroups=t}).catch(function(t){e.setBlockNumberLocked(!0),e.setBlockNumber("86")})},loadDefaultBlockNumber:function(){var e=this;r.get("blockNumber").then(function(t){e.setBlockNumber(t||"86")}).catch(function(){})},chooseBlockNumber:function(e){var t=e.detail;r.set("blockNumber",t),this.setBlockNumber(t),this.closeBlockNumberSelector()},handleDownGradeProcess:function(){this.downgrade.isDefaultMobileLogin||(this.bindObj.mode="account",this.changeLoginShow("account"))},selectProtocal:function(){this.isSelectProtocal=!this.isSelectProtocal,this.isShowProtocalTip=!1},gotoJDPolicy:function(e){var t=(e.xcxEvent||e).target.dataset,o=t.type,i=t.app;"message"===o?f.click("policyPageInMessage"):f.click("policyPageInAccount"),this.bindObj.mode=this.showLogin,"jx"===i?this.$xgoto(["https://wqs.jd.com/my/bindpopupv2/policy_jx.shtml"]):this.$xgoto(["https://ihelp.jd.com/n/help/tip/getTipsFacade.json?tipId=143"])},gotoJDProtocal:function(e){var t=(e.xcxEvent||e).target.dataset.type;this.bindObj.mode=this.showLogin,"jxProtocal"===t?this.$xgoto(["https://wqs.jd.com/my/bindpopupv2/register_protocal_jx.shtml"]):(f.click("registerPage"),this.$xgoto(["https://in.m.jd.com/help/app/register_info.html"]))},gotoAuthNotice:function(){this.bindObj.mode=this.showLogin,this.$xgoto(["https://wqs.jd.com/my/bindpopupv2/auth_notice.shtml"])}}};exports.default=m;
},{isPage:false,isComponent:false,currentFile:'pages/my_pages/accountv2/page.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/my_pages/accountv2/ptag.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){return e&&e.__esModule?e:{default:e}}function t(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")}Object.defineProperty(exports,"__esModule",{value:!0}),exports.SetPtag=void 0;var n=function(){function e(e,t){for(var n=0;n<t.length;n++){var r=t[n];r.enumerable=r.enumerable||!1,r.configurable=!0,"value"in r&&(r.writable=!0),Object.defineProperty(e,r.key,r)}}return function(t,n,r){return n&&e(t.prototype,n),r&&e(t,r),t}}(),r=e(require("./clickPtag")),a=e(require("./exposurePtag")),i=function(){function e(){t(this,e),this.ClickPtag=r.default.getInstance(),this.ExposurePtag=a.default.getInstance()}return n(e,[{key:"click",value:function(e){if("function"==typeof this.ClickPtag[e]){for(var t,n=arguments.length,r=Array(n>1?n-1:0),a=1;a<n;a++)r[a-1]=arguments[a];return(t=this.ClickPtag)[e].apply(t,r)}}},{key:"exposure",value:function(e){if("function"==typeof this.ExposurePtag[e]){for(var t,n=arguments.length,r=Array(n>1?n-1:0),a=1;a<n;a++)r[a-1]=arguments[a];return(t=this.ExposurePtag)[e].apply(t,r)}}}],[{key:"getInstance",value:function(){return e.instance||(e.instance=new e),e.instance}}]),e}();exports.SetPtag=i;
},{isPage:false,isComponent:false,currentFile:'pages/my_pages/accountv2/ptag.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/my_pages/accountv2/store.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var o in e)Object.prototype.hasOwnProperty.call(e,o)&&(t[o]=e[o]);return t.default=e,t}function t(e){return e&&e.__esModule?e:{default:e}}Object.defineProperty(exports,"__esModule",{value:!0});var o=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var o=arguments[t];for(var i in o)Object.prototype.hasOwnProperty.call(o,i)&&(e[i]=o[i])}return e},i="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e},n=t(require("./model")),r=require("../../../common/logger"),c=e(require("../../../common/base64/base64")),s=e(require("@base/rsa")),u=t(require("../../../common/wxcontext")),a=t(require("../../../libs/promise.min")),l=t(require("./fm.min")),f=t(require("./utils")),d=new r.Logger("bindpopupv2/store");exports.default=function(){return{state:{psdObj:{},isSetPsd:!1,scene:{},showScene:!1,showLoading:!1,isXCX:u.default.isXCX,isLogin:!1,showLogin:"",originMobile:"",bindObj:{mode:"mobile"},triggerLoginReady:!1,rsaObj:{},logStatus:{},sucStatus:!1,alertType:"",isHorizontal:!1,showAlert:!1,isHelpShow:!1,sucLog:!1,switchAccountData:{},isBlockNumberSelectorShow:!1,blockNumberLocked:!0,blockNumber:"86",blockNumberGroups:[],jdLoginLocked:!1,isSelectProtocal:!1,isShowProtocalTip:!1,cgiswicher:[],downgrade:{isDefaultMobileLogin:!0,isUseTwiceVerify:!0},lockers:{blockNumberLocker:!1,blockNumberSqLocker:!0,JDLoginWX:!1,JDLoginSQ:!1},cookieLocker:!1,isIgnorePsdSet:!1,env:{isXCX:u.default.isXCX,isWXXCX:u.default.isWXXCX,isQQXCX:u.default.isQQXCX,isJxXCX:2==u.default.JD.cookie.get("wxapp_type"),isJdXCX:[0,1].includes(1==u.default.JD.cookie.get("wxapp_type")),isJxH5:u.default.JD.isJxDomain&&u.default.JD.isJxDomain(),isJdH5:u.default.JD.isJdDomain&&u.default.JD.isJdDomain(),isJxChannel:2==u.default.JD.cookie.get("wxapp_type")||u.default.JD.isJxDomain&&u.default.JD.isJxDomain()},hideWechat:!1},actions:{changeLoginShow:function(e){this.showLogin=e},setBindAlert:function(e){var t=!(arguments.length>1&&void 0!==arguments[1])||arguments[1];this.alertType=e,this.showAlert=t},setLoginStatus:function(e,t,o){var i=this.selectComponent("#log-status"),n=this.scene||{},r=n.errText,c=n.successSubtitle,s=this.bindObj,u=s.returnText,a=s.returnUrl,l=s.activeid,f=s.activeLevel,d=+this.bindObj.isShowLoginSucStatus,h={returnUrl:a,returnText:u,activeid:l,activeLevel:f,isLogin:t,errText:r=r||"",successSubtitle:c=c||"",sucLogType:e};o&&(h.beforePin=o),this.logStatus=h,d?(this.sucLog=!0,this.showScene=!1,this.sucStatus=!0):this.$nextTick(function(){i.gotoScenePage()})},setShowBlockNumberSelector:function(e){this.isBlockNumberSelectorShow=e},setBlockNumberLocked:function(e){this.blockNumberLocked=e},setBlockNumber:function(e){this.blockNumber=e},getRsaInfo:function(e,t){var o=this;if(1===e)return new a.default(function(e){n.default.GetRsaKeyModulus().then(function(t){var i={};i.key=t.modulus,i.keyIndex=t.index,i.isGary=!0,o.rsaObj=i,e(!0)}).catch(function(t){e(!1),d.error(t)})});if(2===e){t=c.base64encode(encodeURIComponent(t));var i=this.rsaObj.key;s.setMaxDigits(131);var r=new s.RSAKeyPair("3","10001",i,1024);return c.base64encode(s.encryptedString(r,t,"PKCS1Padding","RawEncoding"))}},getCodeNew:function(e){var t=this;if(!e.mobile)throw new Error("请传入手机号码");return new a.default(function(o,i){e.mobile=t.getRsaInfo(2,e.mobile),n.default.getCodeNew(e).then(function(e){if(e&&e.data){var n=e.data;t.uuid=n.uuid,t.veritype=n.veritype,o(e)}else d.error(e),i(e)}).catch(function(e){d.error(e),i(e)})})},getWxCodeNew:function(e){var t=this,o=e.query?"登录失败，请重试":"验证码发送失败，请重新发送";return new a.default(function(i,n){e.index=t.rsaObj.keyIndex,e.authtype=40,t.getCodeNew(e).then(function(e){e&&e.data?i(e):(d.error(e),n({tips:o}))}).catch(function(e){d.error(e),n({tips:o})})})},bind:function(e){var t=this;return new a.default(function(o,i){switch(e.authtype){case 10:e.username=t.getRsaInfo(2,e.username),e.passwd=t.getRsaInfo(2,e.passwd);break;case 20:case 40:e.mobile=t.getRsaInfo(2,e.mobile)}n.default.bind(e).then(function(e){e&&e.data?o(e):(d.error(e),i(e))}).catch(function(e){d.error(e),i(e)})})},getUserBind:function(e){return new a.default(function(t,o){n.default.getUserBind(e).then(function(e){e&&0==e.errcode?(e.bindStatus=0!=e.state&&3!=e.state?0:1,1===e.bindStatus?t(e):o("not bind")):(d.error(e),o({tips:"查询失败，请稍后再试"}))}).catch(function(e){d.error(e),o({tips:"查询失败，请稍后再试"})})})},getVeriyCodeToken:function(e){return new a.default(function(t,o){n.default.getVeriyCodeToken(e).then(function(e){e&&e.data?t(e):(d.error(e),o(e))}).catch(function(e){d.error(e),o(e)})})},getCouponPPMS:function(){return new a.default(function(e,t){n.default.getCouponPPMS().then(function(t){e(t)}).catch(function(e){d.error(e),t({tips:"查询PPMS数据失败"})})})},getCodeSession:function(){var e=this,t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},o=t.appid,r=t.client;if(!o||!r)throw new Error("appid或client为空");return new a.default(function(o,r){n.default.getCodeSession(t,e.cgiswicher).then(function(e){if("object"===(void 0===e?"undefined":i(e))){var t=e.sessionId;o(t)}else d.error(e),r(e)}).catch(function(e){d.error(e),r(e)})})},getBlockNumberPPMS:function(){return new a.default(function(e,t){n.default.getBlockNumberPPMS().then(function(t){e(t)}).catch(function(e){d.error(e),t({tips:"查询PPMS数据失败"})})})},setCookieLocker:function(e){this.cookieLocker=e},getAllLockers:function(){var e=this;return new a.default(function(t,o){n.default.getAllLockers().then(function(o){var i=new Date;o.forEach(function(t){var o=void 0,n=void 0;t.begintime&&(o=new Date(t.begintime)),t.endtime&&(n=new Date(t.endtime)),e.lockers[t.mark]=(!o||i>=o)&&(!n||i<=n)?"2"===t.lockvalue:"2"!==t.lockvalue}),t()}).catch(function(e){d.error(e),o(e)})})},setBlockNumberLocker:function(){var e=this;u.default.isXCX||"weixin"===u.default.JD.device.scene?this.setBlockNumberLocked(this.lockers.blockNumberLocker):this.setBlockNumberLocked(this.lockers.blockNumberSqLocker),this.blockNumberLocked||(this.loadDefaultBlockNumber(),this.$setTimeout(function(){e.loadBlockNumberGroups()},0))},getDowngradeProcess:function(){var e=this;return new a.default(function(t){n.default.getDowngradeProcess().then(function(o){if(Array.isArray(o)){var i=o[0];e.downgrade.isDefaultMobileLogin=Boolean(+i.isDefaultMobileLogin),e.downgrade.isUseTwiceVerify=Boolean(+i.isUseTwiceVerify),e.downgrade.isSelectProtocal=Boolean(+i.isSelectProtocal),e.isSelectProtocal=Boolean(+i.isSelectProtocal),e.cgiswicher=i.cgiswicher}t()}).catch(function(){return t()})})},reportAuthPolicyProtocal:function(){var e="ios"===this.systemInfo.deviceOS.toLowerCase()?2:1,t={channel:f.default.getEnv(),systemType:e,scene:2};n.default.reportAuthPolicyProtocal(t).catch(function(){})},getSystemInfoSync:function(){if(u.default.isXCX){var e=wx.getSystemInfoSync();this.systemInfo={deviceName:e.model||"",deviceVersion:e.SDKVersion||"",deviceOS:e.system.split(/\s/)[0]||"",deviceOSVersion:e.system.split(/\s/)[1]||""}}else this.systemInfo=o({},f.default.getBroswerInfo(),f.default.getDeviceInfo())},setBarTitle:function(){var e=this.bindObj.title,t="登录京东账户";switch(e){case"completeAccount":t="完善账户信息";break;case"switchAccount":t="切换账户";break;default:t=e}u.default.setNavigationBarTitle({title:t})},getFm:function(){var e=this;"function"==typeof l.default.config&&"function"==typeof l.default.init&&(l.default.config(this,{bizKey:"c68b3c68639ae2d76f00dfb51e463e08f251bf09"}),l.default.init({openid:u.default.JD.cookie.get("open_id")||""}),l.default.getEid(function(t){e.fmInfo.eid=t&&t.tk||""}),this.fmInfo.fp="c68b3c68639ae2d76f00dfb51e463e08f251bf09")}}}};
},{isPage:false,isComponent:false,currentFile:'pages/my_pages/accountv2/store.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/my_pages/accountv2/utils.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.getCgiParam=exports.handleUmpReport=exports.NOLOGIN_ERROR=exports.BUSINESS_ERROR=exports.NETWORK_ERROR=void 0;var e=function(e){return e&&e.__esModule?e:{default:e}}(require("../../../common/wxcontext")),r={code:1,msg:"网络错误"},i={code:2,msg:"业务错误"},a={code:3,msg:"未登录"},t={fixUrl:function(e){return e?e.replace(/^(\/\/|http:\/\/)/g,"https://").replace(/^pages/g,"/pages"):e},getEnv:function(){var r=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{shorthand:!0};return e.default.isXCX?e.default.isWXXCX?"wxapp":"qqapp":r.shorthand?"weixin"===e.default.JD.device.scene?"wx":"sq":e.default.JD.device.scene},getJdEid:function(e){function r(){return e.apply(this,arguments)}return r.toString=function(){return e.toString()},r}(function(){try{var e=getJdEid(),r=e.eid,i=e.fp;return{eid:r||"",fp:i||""}}catch(e){return{}}}),getBroswerInfo:function(){for(var e={deviceName:"",deviceVersion:""},r=navigator.userAgent.toLowerCase(),i=[["WeiXin",/micromessenger\/([^\s]+)/],["QQ",/qq\/([^\s]+)/],["QQBrowser",/(?:qqbrowser|qqlivebrowser)\/([^\s]+)/],["JDAPP",/jdapp;/],["QIHU",/qihu|360se/],["LieBao",/(?:lbbrowser|liebaofast)\/?([\d\.]+)?/],["Sogou",/(?:metasr|sogou[\w]*)[ \/]([\d\.]+)/],["Opera",/(?:opera|opr|oupeng)\/([\d\.]+)/],["BaiduBrowser",/(?:bidubrowser|baidubrowser)[\/ ]?([\d\.\w]+)/],["BaiduBox",/baiduboxapp|baiduboxpad/],["UC",/(?:ucweb|ucbrowser)\/?([\d\.]+)/],["Maxthon",/maxthon\/([\d\.]+)/],["Samsung",/samsungbrowser\/([\d\.]+)/],["Dolphin",/aphone|apad/],["2345",/2345/],["Miui",/miuibrowser\/([\d\.]+)/],["OppoBrowser",/oppobrowser\/([\d\.]+)/],["MeiZu",/mz-/],["Weibo",/weibo/],["Youku",/youku/],["NewsApp",/newsapp/],["AliApp",/aliapp/],["Firefox",/firefox\/([\d\.\w]+)/],["Chrome",/chrome\/([\d\.]+)/],["IE",/msie[ ](\d+\.\d+)/],["Safari",/safari\/([\d\.]+)/]],a=0;a<i.length;a++){var t=r.match(i[a][1]);if(t){e.deviceName=i[a][0],e.deviceVersion=t[1]||"0";break}}return e},getDeviceInfo:function(){var e=navigator.userAgent,r={deviceOS:"",deviceOSVersion:""},i=e.match(/(Android);?[\s\/]+([\d.]+)?/),a=e.match(/(iPad).*OS\s([\d_]+)/),t=e.match(/(iPod)(.*OS\s([\d_]+))?/),o=!a&&e.match(/(iPhone\sOS)\s([\d_]+)/);return i&&(r.deviceOSVersion=i[2]),o&&!t&&(r.deviceOSVersion=o[2].replace(/_/g,".")),a&&(r.deviceOSVersion=a[2].replace(/_/g,".")),t&&(r.deviceOSVersion=t[3]?t[3].replace(/_/g,"."):null),o&&a&&t&&!t?r.deviceOS="ios":i&&(r.deviceOS="android"),r},tabPage:["/pages/square/index","/pages/cover/index","/pages/create/create","/pages/message/index","/pages/my/index","/pages/index/index","/pages/catemarketing/index/index","/pages/cart/cart/index","/pages/my/index/index","/pages/pingou/index/index","/pages/pingou/cate/cate","/pages/pingou/account/index"]};exports.NETWORK_ERROR=r,exports.BUSINESS_ERROR=i,exports.NOLOGIN_ERROR=a,exports.handleUmpReport=function(e,r,i){var a="wxapp"===t.getEnv();return Object.assign({},e,{key:a?e.key:e.key+"."+t.getEnv(),opId:r[t.getEnv()],errOpId:i[t.getEnv()]})},exports.getCgiParam=function(e,r){e.url="https://api.m.jd.com/client.action",e.channel="http-direct",e.color=!0;var i=JSON.stringify(e.data||{});return e.data={appid:"wq_jg_wx",functionId:e.funcid,body:i},delete e.dataType,e},exports.default=t;
},{isPage:false,isComponent:false,currentFile:'pages/my_pages/accountv2/utils.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/my_pages/accountv2/zwx.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e,o){if(!(e instanceof o))throw new TypeError("Cannot call a class as a function")}Object.defineProperty(exports,"__esModule",{value:!0}),exports.StreamReport=exports.mobLogIns=exports.pasLogIns=exports.wxLogIns=void 0;var o=function(){function e(e,o){for(var r=0;r<o.length;r++){var n=o[r];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(e,n.key,n)}}return function(o,r,n){return r&&e(o.prototype,r),n&&e(o,n),o}}(),r=function(e){return e&&e.__esModule?e:{default:e}}(require("../../../api/JDReport/JDReport")).default.init(),n=function(){function n(o){e(this,n),this.pageId=o}return o(n,[{key:"pv",value:function(e){var o=(e||{}).pparam,n=void 0===o?{}:o;r.pv({pparam:n,pageId:this.pageId})}},{key:"exposure",value:function(e){var o=e||{},n=o.eid,t=void 0===n?"":n,a=o.eparam,i=void 0===a?{}:a;r.exposure({eid:t,eparam:i,pageId:this.pageId})}},{key:"click",value:function(e){var o=e||{},n=o.eid,t=void 0===n?"":n,a=o.eparam,i=void 0===a?{}:a;r.click({eid:t,eparam:i,pageId:this.pageId})}}]),n}(),t=new n("W_jdgwxcx_WXLogin"),a=new n("W_jdgwxcx_PassLogin"),i=new n("W_jdgwxcx_MsgLogin");exports.wxLogIns=t,exports.pasLogIns=a,exports.mobLogIns=i,exports.StreamReport=n;
},{isPage:false,isComponent:false,currentFile:'pages/my_pages/accountv2/zwx.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/my_pages/coupon_daojia_shoplist/model.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function o(o){if(o&&o.__esModule)return o;var e={};if(null!=o)for(var t in o)Object.prototype.hasOwnProperty.call(o,t)&&(e[t]=o[t]);return e.default=o,e}Object.defineProperty(exports,"__esModule",{value:!0}),exports.shopList=void 0;var e=Object.assign||function(o){for(var e=1;e<arguments.length;e++){var t=arguments[e];for(var r in t)Object.prototype.hasOwnProperty.call(t,r)&&(o[r]=t[r])}return o},t=o(require("../../../common/login/login.js")),r=require("../../../common/request/request.js"),n=o(require("./utils")),i="shopList",s={loginColor:{biz:i}};exports.shopList=function(o,c){return t.getLoginPromise(s).then(function(){return r.request.get({url:"https://api.m.jd.com/client.action",data:e({},c,{functionId:"storeList",appid:"hot_channel",client:"wh5",clientVersion:"1.0.0",body:JSON.stringify(e({},o,{appId:"hot_channel",clientInfo:c})),loginType:11,loginWQBiz:i}),channel:"http-direct",ump:{bizId:"1359",opId:"22",errBizId:"1359",errOpId:"23",reportHook:function(o){return[0,302,403].indexOf(+o.code)>=0?{code:0}:{code:o.code}}}}).then(function(o){var e=o.body.map||{},t=e.shopList,r=void 0===t?[]:t,i=e.outShopList,s=void 0===i?[]:i;return r&&r.length>0&&(e.shopList=n.formatShopArr(r)),s&&s.length>0&&(e.outShopList=n.formatShopArr(s)),e.code=o.body.success?0:1,console.log("shopList=======",e),e}).catch(function(o){console.error("request异常: ",o)})}).catch(function(o){console.error("login异常: ")})};
},{isPage:false,isComponent:false,currentFile:'pages/my_pages/coupon_daojia_shoplist/model.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/my_pages/coupon_daojia_shoplist/utils.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function r(r){try{if(!r)return-1;var e=/"storeId":"(\d+)"/,t=r.match(e);if(t&&t.length>0)return t[1]}catch(r){return-1}return-1}function e(r){try{if(!r)return-1;var e=/"venderId":"(\d+)"/,t=r.match(e);if(t&&t.length>0)return t[1]}catch(r){return-1}return-1}Object.defineProperty(exports,"__esModule",{value:!0}),exports.logUtilIns=void 0,exports.formatShopArr=function(n){return n.forEach(function(r){try{r.venderId=e(r.url)}catch(r){console.error(r)}}),n.filter(function(e){var n=r(e.url);if(n>-1)return e.storeId=n,e.logoUrl=(0,t.forceHttps)(e.logoUrl),e})};var t=require("@base/url"),n=function(r){return r&&r.__esModule?r:{default:r}}(require("../../../api/JDReport/JDReport.js"));exports.logUtilIns=n.default.init({pageId:"W_jdgwxcx_CouponPurchase"});
},{isPage:false,isComponent:false,currentFile:'pages/my_pages/coupon_daojia_shoplist/utils.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/my_pages/coupon_jd/common/config.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});exports.COUPON_CATE={dong:1,discount:2,jing:3,yun:4,mail:5,revoke_price:7,revoke_discount:8,service_price:9,service_discount:10,baitiao_price:11,baitiao_rate:12,pay_price:13,pay_discount:14,mmj:15,plus:16,pxplus:17},exports.COUPON_CATE_LIST_JXWXAPP=new Set([1,2,3,4,5,9,10,11,12,13,14,15]),exports.COUPON_CATE_LIST_JDWXAPP=new Set([1,2,3,4,5,7,8,9,10,15,16,17]),exports.COUPON_CATE_LIST_H5=new Set([1,2,3,4,5,7,8,9,10,11,12,13,14,15]),exports.COUPON_CATE_LIST_mj=[1,3,4,5,9,11,13],exports.COUPON_USE_RULE={showMask:!0,title:"优惠券使用规则",tip:["一、 定义","1、京券：可用于抵扣京东商品、京喜商品订单金额，无使用限额限制。","2、东券：可用于抵扣京东商品、京喜商品订单金额，有使用限额限制，分为满减券和折扣券。","3、运费券：可用于京东自营商品订单抵减运费的优惠券。用户可通过京东平台上的促销活动、PLUS会员权益等方式获得此优惠券。","二、优惠券使用规则","1、京券和东券不可叠加使用。","2、京券叠加使用的条件：","1）订单中京券使用类别范围完全一致的商品，可同时叠加使用多张京券，客户端专享除外；","2）订单中京券使用类别范围完全不一致的商品，可分别使用不同的京券；","3）订单中不同的商品京券使用类别如有交叉，则只能选择一张京券；","4）全平台全品类京券可与任何京券（除客户端专享）叠加。","5）京券单独使用或与其他资产叠加使用时，若用于抵扣的资产总金额低于20元，则在京喜小程序、京喜APP、京喜手Q购物等渠道可以直接使用。若用于抵扣的资产总金额大于20元，则需输入京东支付密码才可使用。","3、东券可叠加使用的条件：","1）按照店铺东券、限品类东券、全品类东券使用顺序，依次扣减东券金额。","2）全品类折扣券、限品类折扣券、店铺折扣券均不可与满减券叠加使用。","3）根据商品促销前的总金额计算是否满足东券的使用条件。同类型东券，订单中的同一个商品，只能用一张同一类型东券（店铺东券或限品类东券，或全品类东券）。订单中东券使用的商品范围完全不一致时，可同时叠加使用不同的东券。","4、优惠券的金额大于订单应付金额时，差额部分不予退回。","5、运费券仅可用于抵减京东自营商品的订单运费。即用户下单结算时,可选择该优惠券按券面值抵减每笔结算订单中的运费，运费券可叠加使用在同一订单中，运费券不设找零（虚拟商品、京东国际商品、沃尔玛京东自营官方旗舰店商品及部分特殊购物流程不可使用，特殊流程如秒杀、夺宝岛等详见页面相关公告）。运费券可与京券、东券、京东E卡、京豆同时使用。","6、全品类优惠券暂时不支持充值、彩票等虚拟业务、投资金银类以及京东国际商品使用。","7、预售商品在尾款阶段支持使用运费券与东券。东券的范围包括全品类东券、限品类东券、店铺东券。","8、用户使用优惠券订单中，单个参与优惠券抵扣的商品的实际抵扣金额将按照该商品单品优惠后需支付的金额等比例分摊计算，当单个商品分摊优惠券金额后商品待支付金额为0元或负数时，不能使用优惠券。"],btns:[{name:"确定",color:"#e93b3d",cb:function(){}}]},exports.COUPON_SHARE_RULE={title:"赠送转让规则",tip:["1.1、谁可以赠送优惠券？","转赠人在赠送优惠券前需要通过绑定正式京东账号并开通实名认证，好友是否可以领取优惠券以好友领取时的系统提示为准。","您可在【我的京东-账号管理】中绑定正式京东账号并进行实名认证。","　","1.2、我要怎么赠送优惠券？","您可以在优惠券列表或详情页点击“赠送好友”按钮，发起赠送功能。当您确认这张优惠券要赠送给您的好友时，这张优惠券会被置于赠送中状态，赠送中状态的优惠券不可被使用，赠送中的优惠券在赠送转让列表中展示，在您的好友领取之前，您可以选择撤回赠送或赠送给其他好友。","当您的优惠券被好友接受领取，这张优惠券会置于已赠送状态，已赠送的优惠券不可被您使用，且不可被您撤回，已赠送的优惠券在赠送转让列表中展示。","当您选择将优惠券转赠，但是您的好友在24小时内未领取，优惠券会自动退回您的账户且您可继续使用。优惠券将在待使用列表中展示；如果24小时内优惠券过期且好友未领取，则此优惠券会自动退回您的账户，在已过期列表中展示，不可使用。","　","1.3、哪些券可以赠送？","优惠券列表中有“可赠送”标签的优惠券才可赠送给朋友，具体内容以我的优惠券券面展示标记为准。"],btns:[{name:"确定",color:"#e93b3d"}]};var e=exports.FILTER_TYPES=[{key:"all",name:"全部类型",data:[]},{key:"jing",name:"京券",data:[3]},{key:"dong",name:"东券",data:[1,2,15]},{key:"yun",name:"运费券",data:[4]},{key:"mail",name:"快递券",data:[5]},{key:"baitiao",name:"白条券",data:[11,12]},{key:"pay",name:"支付券",data:[13,14]},{key:"revoke",name:"回收券",data:[7,8]}],a=exports.FILTER_TYPES_JXWXAPP_ARR=new Set(["all","jing","dong","yun","mail","baitiao","pay"]),t=exports.FILTER_TYPES_JDWXAPP_ARR=new Set(["all","jing","dong","yun","mail","revoke"]);exports.FILTER_TYPES_JXWXAPP=e.filter(function(e){return a.has(e.key)}),exports.FILTER_TYPES_JDWXAPP=e.filter(function(e){return t.has(e.key)}),exports.FILTER_STATE=[{key:"all",name:"全部状态",data:0},{key:"new",name:"新到",data:1},{key:"expiring",name:"快过期",data:2}],exports.FILTER_DISCOUNT=[{key:"default",name:"默认排序"},{key:"desc",name:"从高到低"},{key:"asc",name:"从低到高"}],exports.COUPON_APPID={jxapp:"appca1fe42a16552094",jxwxapp:"wxca1fe42a16552094",jxqq:"sqca1fe42a16552094"},exports.COUPON_MORE_EXPLANATION={yun:["①运费券仅可用于抵减京东自营商品订单运费，即用户下单结算时，可选择该优惠券按券面值抵减每笔结算订单中的运费，运费券可叠加使用在同一个订单中，不设找零。","②虚拟商品及部分特殊购物流程不可用，特殊流程如秒杀、夺宝岛、沃尔玛京东自营官方旗舰店等。","③运费券可与京券、东券、京东E卡、京豆同时使用。"],yun_new:["①运费券仅可用于抵减京东自营商品订单运费，即用户下单结算时，可选择该优惠券按券面值抵减每笔结算订单中的运费，运费券可叠加使用在同一个订单中，不设找零。","②虚拟商品及部分特殊购物流程不可用，特殊流程如秒杀、夺宝岛、沃尔玛京东自营官方旗舰店、小时购自营店铺等。","③运费券可与京券、东券、京东E卡、京豆同时使用。"],yun_share:["①运费券仅可用于抵减京东自营商品订单运费，即用户下单结算时，可选择该优惠券按券面值抵减每笔结算订单中的运费，运费券可叠加使用在同一个订单中，不设找零。","②虚拟商品及部分特殊购物流程不可用，特殊流程如秒杀、夺宝岛、沃尔玛京东自营官方旗舰店、小时购自营店铺等。","③运费券可与京券、东券、京东E卡、京豆同时使用。","若用户参与了PLUS家庭计划，则该优惠券可被家庭主卡和家庭副卡共同使用"],plus:["①PLUS会费立减劵，仅限在京东商城付费购买指定PLUS会员卡种使用，不支持其他用途。","②PLUS会员为邀请制，若用户因自身不当行为失去受邀资格，则无法使用该优惠券。"],baitiao:["①白条优惠券在选择白条支付后方可使用，每个订单每次最多只能使用一张金融优惠券，且不能重复使用。","②券已选中且支付成功，则视为已用。取消订单、退货、退款时，券不予返回。"],pay:["①支付优惠券在选择京东支付时方可使用，支付时可减少相应金额，请根据支付券的类型选择支付方式，如京东支付-银行卡支付、京东支付-小金库支付等。","②每个订单每次最多只能使用一张金融优惠券，且不能重复使用。券已选中且支付成功，即视为已用。"],jx_new:["①仅限京喜新用户在京喜APP及京喜小程序下京喜首单时可使用。京喜首单未使用该券将自动作废，不予补退。","②京喜新用户说明：京喜新用户是指未在京喜APP、京喜小程序或手机QQ-京喜购物渠道下过单，及未在其他非京喜渠道或京喜活动中购买过京喜商品的用户。"]},exports.VIRTUAL_BUSINESS_LABEL_LIST=["200-1","200-2","200-3","200-4","200-5","200-6","200-8","200-9","200-10","201-2","201-3","201-4","201-5"],exports.LINK={PINGOU_MY_HOME:"/pages/pingou/index/index",PINGOU_H5_HOME:"https://wqs.jd.com/pingou/index.shtml"},exports.BATCH_DELETE_COUNT=20;
},{isPage:false,isComponent:false,currentFile:'pages/my_pages/coupon_jd/common/config.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/my_pages/coupon_jd/common/couponTool.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){return e&&e.__esModule?e:{default:e}}function o(e){if(Array.isArray(e)){for(var o=0,n=Array(e.length);o<e.length;o++)n[o]=e[o];return n}return Array.from(e)}function n(e){var n=null,t=[],a=e.filter(function(e){return e.extInfo&&"201-1"==e.extInfo.user_label});if(a.length>0){var i=e.filter(function(e){return!(e.extInfo&&"201-1"==e.extInfo.user_label)});n=e.findIndex(function(e){return e.extInfo&&"201-1"==e.extInfo.user_label}),t=[].concat(o(i.slice(0,n)),o(a),o(i.slice(n)))}else t=e;return t}function t(e){var o=[];return e instanceof Array||(console.error("couponList参数错误："+e),e=[]),e.forEach(function(e){var n=e.coupontype,t=e.couponStyle;e.extInfo&&"233"==e.extInfo.business_label&&"118-1"==e.extInfo.user_label?e.couponTypeNum=b.COUPON_CATE.pxplus:0==t&&1==n?!e.extInfo||"233"!=e.extInfo.business_label||"100-1"!=e.extInfo.user_label||"PTCJBT"!=e.extInfo.pOtherL&&"PLCJBT"!=e.extInfo.pOtherL?e.couponTypeNum=b.COUPON_CATE.dong:e.couponTypeNum=b.COUPON_CATE.plus:e.couponTypeNum=3==t&&1==n?b.COUPON_CATE.discount:0==t&&0==n?b.COUPON_CATE.jing:2==t&&2==n?b.COUPON_CATE.yun:10==t&&10==n?b.COUPON_CATE.mail:12!=t||300!=n&&301!=n?12==t&&302==n?b.COUPON_CATE.revoke_discount:10==t&&(401==n||402==n)||22==t&&(800==n||801==n)?b.COUPON_CATE.service_price:10==t&&403==n||22==t&&802==n?b.COUPON_CATE.service_discount:7!=t||0!=n&&1!=n?7==t&&8==n?b.COUPON_CATE.baitiao_rate:8!=t||0!=n&&1!=n?8==t&&6==n?b.COUPON_CATE.pay_discount:28==t?b.COUPON_CATE.mmj:0:b.COUPON_CATE.pay_price:b.COUPON_CATE.baitiao_price:b.COUPON_CATE.revoke_price;("jxwxapp"==g?b.COUPON_CATE_LIST_JXWXAPP:"jdwxapp"==g?b.COUPON_CATE_LIST_JDWXAPP:b.COUPON_CATE_LIST_H5).has(e.couponTypeNum)&&o.push(e)}),o}function a(e){if(c(e),e.discount=parseFloat(e.discount),e.quota=parseFloat(e.quota),e.couponTypeNum==b.COUPON_CATE.discount||e.couponTypeNum==b.COUPON_CATE.pay_discount||e.couponTypeNum==b.COUPON_CATE.service_discount?e.discountInfo.info.forEach(function(e){e.discountRateTimes10=I.default.times(e.discountRate,10)}):e.couponTypeNum==b.COUPON_CATE.revoke_discount?e.discountInfo.info.forEach(function(e){e.discountRateTimes100=I.default.times(e.discountRate,100)}):e.couponTypeNum==b.COUPON_CATE.baitiao_rate&&(e.discountTimes10=I.default.times(e.discount,10)),e.couponTypeNum==b.COUPON_CATE.mmj)try{var o=JSON.parse(e.extInfo[54]);e.mmjHigh=o.high}catch(e){console.error(e)}e.limitStr=e.limitStr||(e.couponTypeNum==b.COUPON_CATE.discount?"折扣神券（限部分商品可用，特殊品类及特价商品除外）":"可购买京东全品类商品（特殊商品除外）");var n=_(e);e.businessTagClass=n.class,e.businessTagText=n.text,e.colorClass=f(e),e.typeLabel=x(e),e.rangeDate=O(e),e.useLabelList=l(e),e.detailInfoList=m(e),e.rightTagClass="",e.conerStyle="",e.conerStr="",e.isShowMore=!1,e.isFilterShow=!0,e.isShowDeleteBtn=!1,e.isShowDeleteAnimate=!1,e.isSelected=!1}function i(e){var o=!1;return 0!=e.tabIndex&&-1!=e.tabIndex||"jxwxapp"!=g&&"jdwxapp"!=g||e.couponTypeNum!=b.COUPON_CATE.jing&&e.couponTypeNum!=b.COUPON_CATE.dong&&e.couponTypeNum!=b.COUPON_CATE.yun||(o=!0),1==e.expireType&&(o=!1),o}function s(e){if(e.extInfo&&e.extInfo[16]&&e.extInfo.limit_organization){var o=JSON.parse(e.extInfo[16]),n=1==o.length&&o[0].id,t=JSON.parse(e.extInfo.limit_organization);if(n==b.COUPON_APPID.jxapp&&(t.indexOf(9)>=0||t.indexOf(25)>=0)&&("jxwxapp"==g||"qq"==g))return!0}return!1}function r(e,o){if(e.couponTypeNum==b.COUPON_CATE.service_price||e.couponTypeNum==b.COUPON_CATE.service_discount)return"";var n="";if(e.extInfo&&e.extInfo.limit_organization&&(n=JSON.parse(e.extInfo.limit_organization)),e.couponTypeNum==b.COUPON_CATE.yun){if(n.indexOf(4)>=0&&"jdwxapp"==g&&e.platformDetails&&Array.isArray(e.platformDetails)&&e.platformDetails.indexOf(5)>=0){if(2==e.couponKind){var t=e.extInfo&&e.extInfo[52]||"";return"/pages/my_pages/coupon_daojia_shoplist/coupon_daojia_shoplist?venderId="+e.venderId+"&batchId="+e.batchid+"&couponKind="+e.couponKind+"&useDimension="+t}if(3==e.couponKind){var a=e.extInfo&&e.extInfo[52]||"";return"/pages/my_pages/coupon_daojia_shoplist/coupon_daojia_shoplist?venderId="+e.venderId+"&batchId="+e.batchid+"&couponKind="+e.couponKind+"&useDimension="+a}return""}return""}if(e.couponTypeNum==b.COUPON_CATE.mail){return"https://logistics-mrd.jd.com/express/index.html#/?source="+("jdpingou"==g?"jxapp":"jxwxapp"==g||"weixin"==g||"qq"==g?"jxxcx":"jdgwxcx")}if("wxwork"==g)return"https://pro.m.jd.com/wq/active/28yActVHQY6KC4owXuzViRQwXPhX/index.html";if(e.extInfo&&"210"==e.extInfo.business_label){var i="https://plus.m.jd.com/index?flow_system=flow_system&flow_entrance=myhome2&flow_channel=m&sceneval=2";return"weixin"==g||"qq"==g?i="https://plus.m.jd.com/index?s=wq":g.indexOf("wxapp")>=0&&(i="https://plus.m.jd.com/index?s=xcx"),i}if(e.couponTypeNum==b.COUPON_CATE.revoke_discount||e.couponTypeNum==b.COUPON_CATE.revoke_price)return"https:"+e.linkStr;if(7==e.couponStyle||8==e.couponStyle)return e.extInfo&&e.extInfo.searchId&&("jdpingou"==g||"weixin"==g||"qq"==g||P.default.isQQXCX)?(y.default.addPtagExposure("7155.11.54"),"https://wqsou.jd.com/coprsearch/ficosearch?financial_id="+e.extInfo.searchId):"";if(e.extInfo&&e.extInfo.business_label&&"200-3"==e.extInfo.business_label)return"https://train.m.jd.com?jdreactkey=JDReactTrain&jdreactapp=JDReactTrain&rn_transparentenable=true";if(e.extInfo&&e.extInfo.business_label&&b.VIRTUAL_BUSINESS_LABEL_LIST.indexOf(e.extInfo.business_label)>=0)return u();if(p(e)){if(e.extInfo&&e.extInfo.limit_organization&&JSON.parse(e.extInfo.limit_organization).indexOf(4)>=0){if(!o||1!=e.couponKind&&2!=e.couponKind&&3!=e.couponKind)return"";var s=e.extInfo&&e.extInfo[52]||"";return"/pages/my_pages/coupon_daojia_shoplist/coupon_daojia_shoplist?venderId="+e.venderId+"&batchId="+e.batchid+"&couponKind="+e.couponKind+"&useDimension="+s}var r=e.extInfo&&e.extInfo.user_label||"",c=new Date("2020/06/22 00:00:00").getTime();if(0==e.couponKind&&"109-1"==r)return Date.now()<c?"https://wq.jd.com/webportal/event/28202?ptag=7155.11.40":"https://wq.jd.com/webportal/channel/pingou_limit_coupon_newonly_v4?ptag=7155.11.40";if(e.extInfo&&e.extInfo.business_label&&"200-7"==e.extInfo.business_label||"仅可购买指定京喜通讯充值商品"==e.limitStr)return"jxwxapp"==g||"jdwxapp"==g?"/pages/recharge_taro/pages/index/index":"jdpingou"==g||"weixin"==g||"qq"==g?"https://prodev.m.jd.com/mall/active/N2p5dHzdwxnAqp182PVJmc5L5Se/index.html":"";if(2==e.couponKind&&1*e.shopId>0)return"jdwxapp"==g||"jxwxapp"===g?"/pages/shop/index/index?venderId="+e.venderId+"&shopId="+e.shopId:"weixin"==g||"qq"==g?"https://wqshop.jd.com/mshop/gethomepage?shopid="+e.shopId:"https://shop.m.jd.com/?shopId="+e.shopId;if(e.couponKind>=0){var l="";if("jdwxapp"==g||"jxwxapp"==g&&e.couponKind>0)return l="","/pages/search/subPackages/coupon/coupon?batch="+e.batchid+"&kind="+e.couponKind+"&startTime="+e.beginTime+"&endTime="+e.endTime+"&ptag="+l+"&quangoufrom=1";var _="https://so.m.jd.com/list/couponSearch.action?ptag="+(l="")+"&showShop=1&coupon_batch="+e.batchid+"&coupon_kind="+e.couponKind+"&coupon_shopid="+e.shopId+"&coupon_aggregation=yes&coupon_p="+e.coupontype+"&coupon_t="+e.quota+"&coupon_s="+encodeURIComponent(e.limitStr.replace(/满\d+元使用(<br>)?/,""))+"&coupon_d="+e.effectiveTime+"&quangoufrom=1"+(e.platformText?"&coupon_o="+encodeURIComponent("限平台")+"&coupon_k="+encodeURIComponent(e.platformText):"");return"jxwxapp"==g&&0==e.couponKind?"/pages/h5/index?url="+encodeURIComponent(_):"https://so.m.jd.com/list/couponSearch.action?ptag="+(l="")+"&couponbatch="+e.batchid+"&coupon_shopid="+e.shopId}return u()}return""}function u(){return"jdwxapp"==g?"/pages/catemarketing/index/index":"jxwxapp"==g?"/pages/pingou/cate/cate":"jdpingou"==g||"weixin"==g||"qq"==g?"https://wqs.jd.com/wxsq_project/wqvue/pingou_cate/cate.html":"https://so.m.jd.com/webportal/channel/m_category"}function p(e){try{var o=e.platformDetails.concat([0,2,5,3,4,6]);if(1==e.platform&&new Set(o).size==o.length)return!1;if(e.extInfo&&e.extInfo.limit_organization){var n=JSON.parse(e.extInfo.limit_organization),t=n.concat([1,2,4,9,25]);if(new Set(t).size==t.length)return!1;if((n.indexOf(9)>=0||n.indexOf(25)>=0)&&!A)return!1;if(n.indexOf(4)>=0)return"jdwxapp"==g}if(e.extInfo&&e.extInfo[16]){for(var a=JSON.parse(e.extInfo[16]),i=!1,s=0,r=a.length;s<r;s++){var u=a[s].id;if("ALL"==u||"JD"==u||""==u||u==b.COUPON_APPID.jxapp&&"jdpingou"==g||u==b.COUPON_APPID.jxwxapp&&"jxwxapp"==g||u==b.COUPON_APPID.jxqq&&"qq"==g){i=!0;break}}return i}return!0}catch(e){return console.error(e),!0}}function c(e){[b.COUPON_CATE.discount,b.COUPON_CATE.pay_discount,b.COUPON_CATE.revoke_discount].indexOf(e.couponTypeNum)>=0&&e.discountInfo&&e.discountInfo.info&&e.discountInfo.info.length>1&&e.discountInfo.info.sort(function(e,o){var n=parseFloat(e.discountRate);return parseFloat(o.discountRate)-n})}function l(e){var o=[];if(e.extInfo&&e.extInfo.user_label&&"201-1"==e.extInfo.user_label)e.extInfo[79]&&e.extInfo[79].split(";").indexOf("2_2008")>-1&&o.push("超1年未购用户可享");else if(e.extInfo&&e.extInfo.user_label&&"119"==e.extInfo.user_label){var n=e.extInfo[82],t="string"==typeof n?JSON.parse(n).jxz:n.jxz,a=null,i=null;if(t){var s=t.split(",")[0];a=(s=s&&s.split("_"))[0],i=s[1]}a&&"max"==i?o.push("京享值高于"+a+"可领"):a&&i&&o.push("京享值达"+a+"~"+i+"可领")}else e.extInfo&&"233"==e.extInfo.business_label&&"100-1"==e.extInfo.user_label?o.push("PLUS会员专享 可叠加"):(2!=e.coupontype&&2==e.isOverlay&&o.push("可叠加"),2==e.areaType&&e.areaDesc&&o.push("限区域"),e.extInfo&&"600-1"==e.extInfo.business_label&&o.push("可兑换"),e.canBeShare&&["jxwxapp","jdwxapp","weixin","qq"].indexOf(g)>=0&&o.push("可赠送"));return o}function _(e){var o={},n=e.extInfo,t="";try{if(n&&n[16]){var a=JSON.parse(n[16]);t=a&&a[0]&&a[0].id}}catch(e){console.error(e)}return"204"==n.business_label&&"302"==n.user_label?(o.class="bjxfq",o.text="北京消费券"):A&&n&&n.user_label&&"109-1"==n.user_label?(o.class="jxnew",o.text="新人首单专享"):A&&n&&n.user_label&&("108-1"==n.user_label||"108-2"==n.user_label)?(o.class="sqk",o.text="省钱卡专享"):n&&"218"==n.business_label&&"118-1"==n.user_label?(o.class="jtplus",o.text="PLUS津贴"):n&&"224"==n.business_label&&"118-1"==n.user_label?(o.class="jtplus",o.text="PLUS津贴"):n&&t==b.COUPON_APPID.jxapp&&n.limit_organization&&("[9]"==n.limit_organization||"[25]"==n.limit_organization)?(o.class="",o.text="京喜App专享"):n&&n.limit_organization&&("[9]"==n.limit_organization||"[25]"==n.limit_organization)?(o.class="",o.text="京喜专享"):28==e.couponStyle&&1==e.couponKind&&204==n.business_label?(o.class="",o.text=""):"jdwxapp"==g&&n&&n.user_label&&105==n.user_label?(o.class="family",o.text="家庭号专享"):n&&n.user_label&&"201-1"==n.user_label?(o.class="newUser",o.text="新人专享券"):n&&n.user_label&&119==n.user_label?(o.class="jxz",o.text="京享值专享"):n&&n.user_label&&404==n.user_label?(o.class="xsg",o.text="小时购新人"):n&&n.user_label&&107==n.user_label?(o.class="bvip",o.text="VIP专享"):n&&n.user_label&&104==n.user_label?(o.class="fans",o.text="粉丝专享"):n&&n.user_label&&112==n.user_label?(o.class="sglj",o.text="首购礼金"):n&&"600-1"==n.business_label?(o.class="pzq",o.text="膨胀券"):!n||"233"!=n.business_label||"100-1"!=n.user_label&&"118-1"!=n.user_label||(o.class="pxplus",o.text="PLUS会员"),o}function d(e){if(!e)return!1;var o=e.couponKind,n=e.extInfo;if(1!==o||!n||!n[94])return!1;try{var t=JSON.parse(n[94]);return!("object"!==(void 0===t?"undefined":N(t))||!t.otherL||!Array.isArray(t.otherL))&&t.otherL.includes("DCJX_GXHSJ")}catch(e){return!1}}function f(e){var o="";if(d(e)&&!e.disabled)o="type_platform";else if(A&&e.extInfo&&e.extInfo.user_label&&"108-1"==e.extInfo.user_label)o="type_sqk";else if(A&&e.extInfo&&e.extInfo.user_label&&"108-2"==e.extInfo.user_label)o="type_sqk special";else switch(e.couponTypeNum){case b.COUPON_CATE.dong:case b.COUPON_CATE.discount:case b.COUPON_CATE.service_discount:case b.COUPON_CATE.service_price:o="type_dong";break;case b.COUPON_CATE.jing:o="type_jing";break;case b.COUPON_CATE.yun:case b.COUPON_CATE.mail:o="type_yun";break;case b.COUPON_CATE.revoke_discount:case b.COUPON_CATE.revoke_price:case b.COUPON_CATE.pay_discount:case b.COUPON_CATE.pay_price:case b.COUPON_CATE.baitiao_price:case b.COUPON_CATE.baitiao_rate:o="type_own";break;case b.COUPON_CATE.plus:case b.COUPON_CATE.pxplus:o="type_plus";break;default:o="type_dong"}return o}function x(e){return d(e)?"平台补贴券":e.extInfo&&"233"==e.extInfo.business_label&&"118-1"==e.extInfo.user_label?"PLUS津贴":e.extInfo&&"233"==e.extInfo.business_label&&"100-1"==e.extInfo.user_label&&e.extInfo.pOtherL?"PTCJBT"==e.extInfo.pOtherL?"超级补贴":"品类补贴":!e.extInfo||211!=e.extInfo.business_label&&212!=e.extInfo.business_label?e.couponTypeNum==b.COUPON_CATE.dong||e.couponTypeNum==b.COUPON_CATE.discount||e.couponTypeNum==b.COUPON_CATE.mmj?(e.shopId>0?"店铺":"")+"东券":e.couponTypeNum==b.COUPON_CATE.jing?(e.shopId>0?"店铺":"")+"京券":e.couponTypeNum==b.COUPON_CATE.yun?"运费券":e.couponTypeNum==b.COUPON_CATE.mail?"快递券":e.couponTypeNum==b.COUPON_CATE.revoke_discount||e.couponTypeNum==b.COUPON_CATE.revoke_price?"回收券":e.couponTypeNum==b.COUPON_CATE.service_discount||e.couponTypeNum==b.COUPON_CATE.service_price?"服务券":e.couponTypeNum==b.COUPON_CATE.baitiao_price||e.couponTypeNum==b.COUPON_CATE.baitiao_rate?"白条券":e.couponTypeNum==b.COUPON_CATE.pay_discount||e.couponTypeNum==b.COUPON_CATE.pay_price?"京东支付券":"":"京享礼金券"}function O(e){if(e.beginTime=parseInt(e.beginTime),e.endTime=parseInt(e.endTime),!e.beginTime||!e.endTime||e.beginTime<=0||e.endTime<=0)return"";var o=2==e.hourCoupon?"YYYY.MM.DD HH:mm:ss":"YYYY.MM.DD";return(0,h.formatDate)(new Date(e.beginTime),o)+"-"+(0,h.formatDate)(new Date(e.endTime),o)}function m(e){var n=["使用说明："+e.limitStr];1==e.platform&&e.platFormInfo&&n.push("限平台说明："+e.platFormInfo),2!=e.coupontype&&2==e.isOverlay&&e.overlayDesc&&n.push("可叠加说明："+e.overlayDesc),e.paidCouponDesc&&n.push("实付券说明："+e.paidCouponDesc);var t=C(e);t&&n.push("折扣说明："+t),2==e.areaType&&e.areaDesc&&n.push("限区域说明："+e.areaDesc),n.push("券编号："+e.couponid);var a=T(e);return a.length&&n.push("更多说明："),[].concat(n,o(a))}function C(e){var o=[];return e.couponTypeNum==b.COUPON_CATE.discount||e.couponTypeNum==b.COUPON_CATE.service_discount||e.couponTypeNum==b.COUPON_CATE.pay_discount?(e.discountInfo.info.forEach(function(e){o.push("满"+e.quota+"元享"+e.discountRateTimes10+"折")}),e.discountInfo.high>0&&o.push("最高可减"+e.discountInfo.high+"元")):e.couponTypeNum==b.COUPON_CATE.revoke_discount&&(e.discountInfo.info.forEach(function(e){o.push("满"+e.quota+"元加"+e.discountRateTimes100+"%")}),e.discountInfo.high>0&&o.push("最高可加"+e.discountInfo.high+"元")),o.join("，")}function T(e){var o=e.extInfo;if(A&&o&&o.user_label&&"109-1"==o.user_label)return b.COUPON_MORE_EXPLANATION.jx_new;if(e.couponTypeNum==b.COUPON_CATE.yun){var n="";return e.extInfo&&e.extInfo.limit_organization&&(n=JSON.parse(e.extInfo.limit_organization)),n.indexOf(4)>=0?2==e.couponKind?"":3==e.couponKind?"":2!=e.coupontype||!o.user_label||"100-1"!=o.user_label&&"100-2"!=o.user_label?2!=e.coupontype||0!=e.couponKind&&1!=e.couponKind?b.COUPON_MORE_EXPLANATION.yun:b.COUPON_MORE_EXPLANATION.yun_new:b.COUPON_MORE_EXPLANATION.yun_share:2!=e.coupontype||!o.user_label||"100-1"!=o.user_label&&"100-2"!=o.user_label?2!=e.coupontype||0!=e.couponKind&&1!=e.couponKind?b.COUPON_MORE_EXPLANATION.yun:b.COUPON_MORE_EXPLANATION.yun_new:b.COUPON_MORE_EXPLANATION.yun_share}if(e.couponTypeNum==b.COUPON_CATE.mail&&e.areaDesc&&2==e.areaType){var t=Object.prototype.toString.call(e.areaDesc).slice(8,-1);if("String"==t)return[e.areaDesc];if("Array"==t)return e.areaDesc}else{if(e.extInfo&&"210"==e.extInfo.business_label)return b.COUPON_MORE_EXPLANATION.plus;if(e.couponTypeNum==b.COUPON_CATE.baitiao_rate||e.couponTypeNum==b.COUPON_CATE.baitiao_price)return b.COUPON_MORE_EXPLANATION.baitiao;if(e.couponTypeNum==b.COUPON_CATE.pay_discount||e.couponTypeNum==b.COUPON_CATE.pay_price)return b.COUPON_MORE_EXPLANATION.pay}return[]}Object.defineProperty(exports,"__esModule",{value:!0}),exports.getHandledExpiredCoupons=exports.getHandledUsedCoupons=exports.getHandledUseableCoupons=void 0;var N="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e},b=require("./config"),I=e(require("../../../../common/numberp")),h=require("./utils"),y=e(require("../../../../api/Ptag/report_manager_wqvue")),P=e(require("../../../../common/wxcontext"));exports.getHandledUseableCoupons=function(e,u,p){var c=[],l=[],_=[];return(e=t(e)).forEach(function(e){e.disabled=!1,a(e),e.isFilterShow=!0,e.useableCouponStatus=3;var o=(new Date).getTime()+u,n=o-e.createTime<2592e5,t=e.endTime-o<2592e5;n?(e.useableCouponStatus=1,e.conerStyle="col_red",e.conerStr="新到"):t&&(e.useableCouponStatus=2,e.conerStyle="col_red",e.conerStr="快过期"),e.tabIndex=0,"jdwxapp"!=g&&"jxwxapp"!=g&&"weixin"!=g&&"qq"!=g&&(e.canBeShare=!1),e.couponUseUrl=(0,h.fixProtocol)(r(e,p)),e.isJXAPPUseCoupon=s(e),e.isShowAddWxCardBtn=i(e),1==e.useableCouponStatus?c.push(e):2==e.useableCouponStatus?l.push(e):_.push(e),e.couponTypeNum==b.COUPON_CATE.mail&&y.default.addPtagExposure("7155.11.42")}),c.sort(function(e,o){return o.createTime-e.createTime}),c=n(c),l.sort(function(e,o){return e.endTime-o.endTime}),l=n(l),_.sort(function(e,o){return o.createTime-e.createTime}),_=n(_),[].concat(o(c),o(l),o(_))},exports.getHandledUsedCoupons=function(e){var o=[],n=[];return(e=t(e)).forEach(function(e){10==e.state||11==e.state||12==e.state?(e.disabled=!1,e.conerStyle="col_yellow",e.conerStr={10:"赠送中",11:"共享中",12:"转让中"}[e.state]):13==e.state?(e.disabled=!0,e.rightTagClass="sent"):16==e.state?(e.disabled=!0,e.rightTagClass="exchanged"):3==e.state?(e.disabled=!0,e.rightTagClass="used"):22==e.state?(e.disabled=!0,e.rightTagClass="second_used"):e.disabled=!0,a(e),e.tabIndex=2,10==e.state||11==e.state||12==e.state?o.push(e):n.push(e)}),o.sort(function(e,o){return parseFloat(o.operateTime)-parseFloat(e.operateTime)}),n.sort(function(e,o){return parseFloat(o.createTime)-parseFloat(e.createTime)}),[].concat(o,n)},exports.getHandledExpiredCoupons=function(e){var o=[],n=[];return(e=t(e)).forEach(function(e){e.disabled=!0,a(e),e.tabIndex=3,2048==e.state?A&&(e.rightTagClass="invalid",o.push(e)):(e.rightTagClass="expired",n.push(e))}),[].concat(o,n)};var g=(0,h.getEnv)(),A="jxwxapp"==g||"jdpingou"==g||"weixin"==g||"qq"==g;
},{isPage:false,isComponent:false,currentFile:'pages/my_pages/coupon_jd/common/couponTool.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/my_pages/coupon_jd/common/model.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){return e&&e.__esModule?e:{default:e}}function r(e,t){var o=(0,q.getEnv)(),n=void 0;return"jxwxapp"==o?n=16:"jdwxapp"==o?n=17:"jdpingou"==o&&(n=18),l.getLoginPromiseV2().then(function(){return g.request.get({url:"https://wq.jd.com/activeapi/queryjdcouponlistwithfinance",data:{state:e,wxadd:1,filterswitch:1,s:t},dataType:m.default.isXCX?"":"jsonp",ump:{bizId:"1359",opId:"1",errBizId:"1359",errOpId:"2",reportHook:function(e){return[0,1].indexOf(e.errorCode)>=0?{code:0}:{code:e.errorCode,message:e.errMsg}}}}).then(function(o){var u=o.body,c=u&&u.errorCode,i=u&&u.errMsg;return n&&(0,q.reportUMP)(n,c,i),1==u.errorCode?l.doLoginV2().then(function(){return r(e,t)}).catch(function(e){var r="doLoginV2登录错误，error:"+e;return n&&(0,q.reportUMP)(n,777,r),{errorCode:777,errMsg:"登录出错，请稍后再试。"}}):u}).catch(function(e){var r=e?"request组件异常，request:"+e.code+"_"+e.message+"_"+e.detail:"request组件异常";return n&&(0,q.reportUMP)(n,666,r),{code:666,errorCode:666,errMsg:"网络异常，请稍后再试。",detail:e.detail,message:e.message||"网络异常，请稍后再试。"}})}).catch(function(e){var r="登录错误，error:"+e;return n&&(0,q.reportUMP)(n,777,r),{errorCode:777,code:7777,errMsg:"网络异常，请稍后再试。",detail:e.detail,message:"登录出错，请稍后再试。"}})}function t(e){return l.getLoginPromiseV2().then(function(){return g.request.get({url:"https://wq.jd.com/activeapi/deletecouponlistwithfinance",data:{couponinfolist:e||""},dataType:m.default.isXCX?"":"jsonp",ump:{bizId:"1359",opId:"3",errBizId:"1359",errOpId:"4",reportHook:function(e){return[0,2].indexOf(e.retcode)>=0?{code:0}:{code:e.retcode,message:e.retmsg}}}}).then(function(r){var o=r.body;return 2==o.retcode?l.doLoginV2().then(function(){return t(e)}).catch(function(e,r){return{retcode:777,retmsg:"登录出错，请稍后再试。"}}):o}).catch(function(e){return{retcode:666,retmsg:"网络请求失败，请稍后再试",code:666,detail:e.detail,message:e.message||"网络请求失败，请稍后再试"}})}).catch(function(e,r,t,o){return{retcode:777,retmsg:"登录出错，请稍后再试。",code:777,detail:t||200,message:o||r||"登录出错，请稍后再试。"}})}function o(e){return l.getLoginPromiseV2().then(function(){return g.request.get({url:"https://wq.jd.com/activeapi/queryjdcouponshareinfo",data:{couponid:e.couponid||""},dataType:m.default.isXCX?"":"jsonp",ump:{bizId:"1359",opId:"5",errBizId:"1359",errOpId:"6",reportHook:function(e){return[0,2].indexOf(e.errorCode)>=0?{code:0}:{code:e.errorCode,message:e.errMsg}}}}).then(function(r){var t=r.body;return 2==t.errorCode?l.doLoginV2().then(function(){return o(e)}).catch(function(e,r){return{errorCode:777}}):t}).catch(function(e){return{errorCode:666}})}).catch(function(e,r){return{errorCode:777}})}function n(e){return l.getLoginPromiseV2().then(function(){return g.request.get({url:"https://wq.jd.com/activeapi/createjdcouponsharev2",data:{couponid:e.couponid||"",batchid:e.batchid||"",discount:e.discount||"",quota:e.quota||"",envflag:e.envflag||0},dataType:m.default.isXCX?"":"jsonp",ump:{bizId:"1359",opId:"7",errBizId:"1359",errOpId:"8",reportHook:function(e){return[0,2].indexOf(e.errorCode)>=0?{code:0}:{code:e.errorCode,message:e.errMsg}}}}).then(function(r){var t=r.body;return 2==t.errorCode?l.doLoginV2().then(function(){return n(e)}).catch(function(e,r){return{errorCode:777}}):t}).catch(function(e){return{errorCode:666,code:666,detail:e.detail,message:e.message||"网络请求失败，请稍后再试"}})}).catch(function(e,r,t,o){return{errorCode:e||777,code:777,detail:t||200,message:o||r||"登录失败"}})}function u(e){return l.getLoginPromiseV2().then(function(){return g.request.get({url:"https://wq.jd.com/activeapi/canceljdcouponsharev2",data:{couponid:e.couponid||"",batchid:e.batchid||"",discount:e.discount||"",quota:e.quota||""},dataType:m.default.isXCX?"":"jsonp",ump:{bizId:"1359",opId:"9",errBizId:"1359",errOpId:"10",reportHook:function(e){return[0,2].indexOf(e.errorCode)>=0?{code:0}:{code:e.errorCode,message:e.errMsg}}}}).then(function(r){var t=r.body;return 2==t.errorCode?l.doLoginV2().then(function(){return u(e)}).catch(function(e,r){return{errorCode:777}}):t}).catch(function(e){return{errorCode:666}})}).catch(function(e,r){return{errorCode:777}})}function c(e){var r={title:2==e.coupontype?"京东免运费券":"京东"+Number(e.discount).toFixed(2)+"元券",customurl:"https://wq.jd.com/wxportal/index_v6",couponid:e.couponid,batchid:e.batchid,begintime:Math.round(e.beginTime/1e3),endtime:Math.round(e.endTime/1e3)};return["00","01"].indexOf(e.couponStyle+""+e.coupontype)&&(0!=e.couponKind?r.customurl="https://so.m.jd.com/list/couponSearch.action?ptag=37068.6.1&showShop=1&coupon_batch="+e.batchid+"&coupon_kind="+e.couponKind+"&coupon_shopid="+e.shopId+"&coupon_aggregation=yes&coupon_p="+e.coupontype+"&coupon_t="+e.quota+"&coupon_s="+encodeURIComponent(e.limitStr.replace(/满\d+元使用(<br>)?/,""))+"&coupon_d="+p(e)+(e.platformText?"&coupon_o="+encodeURIComponent("限平台")+"&coupon_k="+encodeURIComponent(e.platformText):""):r.customurl="https://wqs.jd.com/portal/wx/category_m.shtml?t=1"),g.request.get({url:"https://wq.jd.com/activeapi/wxsjqaddcard",data:r,dataType:m.default.isXCX?"":"jsonp",jsonpCallback:"wxsjqaddcard",ump:{bizId:"1359",opId:"11",errBizId:"1359",errOpId:"12",reportHook:function(e){return[0,2].indexOf(e.errcode)>=0?{code:0}:{code:e.errcode,message:e.msg}}}}).then(function(r){var t=r.body;return 2==t.errcode?l.doLoginV2().then(function(){return c(e)}).catch(function(e,r){return{ret:777}}):t}).catch(function(e){var r=e.code,t=e.message,o=e.detail;return{ret:666,code:r||666,message:t,detail:o}})}function i(){return l.getLoginPromiseV2().then(function(){return g.request.get({url:"https://wq.jd.com/pinbind/accountInfo",dataType:m.default.isXCX?"":"jsonp"}).then(function(e){var r=e.body;return 13==r.retcode?l.doLoginV2().then(function(){return i()}).catch(function(e){return{retcode:777}}):r}).catch(function(e){return{retcode:666}})}).catch(function(e){return{retcode:777}})}function d(){return l.getLoginPromiseV2().then(function(){return g.request.get({url:"https://wq.jd.com/user/info/QueryJDUserOtherPinAssets",dataType:m.default.isXCX?"":"jsonp"}).then(function(e){var r=e.body;return 13==r.errcode?l.doLoginV2().then(function(){return d()}).catch(function(e){return{errcode:777}}):r}).catch(function(e){return{errcode:-1e3}})}).catch(function(e){return{errcode:-1e3}})}function a(e){return l.getLoginPromiseV2().then(function(){return g.request.get({url:"https://wq.jd.com/user/info/GetUserAllPinInfo",dataType:m.default.isXCX?"":"jsonp"}).then(function(r){var t=r.body;if(13==t.errcode)return l.doLoginV2().then(function(){return a()}).catch(function(e){return""});var o={imgurl:"",nick:""};return 0==t.errcode&&t.userdata&&t.userdata.renderJdData.length&&t.userdata.renderJdData.forEach(function(r){r.msg&&r.msg.pin==e&&(o.imgurl=r.msg.yunMidImageUrl,o.nick=r.msg.nickname)}),o}).catch(function(e){return""})}).catch(function(e){return""})}function s(e,r){return g.request.get({url:"https://wq.jd.com/vipplus/LoginBrigdeAuthName",data:{scene:"weixin",rurl:e,bussinessType:r||538},dataType:m.default.isXCX?"":"jsonp"}).then(function(t){var o=t.body;t.header;return 0==o.retcode?o:13==o.retcode?l.doLoginV2().then(function(){return s(e,r)}).catch(function(e){return{retcode:-666}}):o}).catch(function(e){e.code,e.message;return{retcode:-666}})}function p(e){return 2==e.hourCoupon?f(e.beginTime,!0)+"-"+f(e.endTime,!0):f(e.beginTime)+"-"+f(e.endTime)}function f(e,r){function t(e,r){for(var t=0,o=r-(e+"").length;t<o;t++)e="0"+e;return e+""}var o=new Date(+e),n=r?" "+t(o.getHours(),2)+":"+t(o.getMinutes(),2):"";return o.getFullYear()+"."+t(o.getMonth()+1,2)+"."+t(o.getDate(),2)+n}Object.defineProperty(exports,"__esModule",{value:!0}),exports.getPpmsConfig=exports.authBrigde=exports.changeAccount=exports.CheckIsKeplerSource=exports.queryUserAllPinInfo=exports.queryUserInfo=exports.upWxSjqCardAddSucc=exports.wxsjqaddcard=exports.cancelCouponShare=exports.createShareUrl=exports.queryQuanShare=exports.delCoupon=exports.loadCouponData=void 0;var h=e(require("../../../../libs/promise.min.js")),g=require("../common/newRequest"),l=function(e){if(e&&e.__esModule)return e;var r={};if(null!=e)for(var t in e)Object.prototype.hasOwnProperty.call(e,t)&&(r[t]=e[t]);return r.default=e,r}(require("../../../../common/login/loginv1")),m=e(require("../../../../common/wxcontext")),C=require("../../../my/models/account_data"),q=require("./utils");exports.loadCouponData=r,exports.delCoupon=t,exports.queryQuanShare=o,exports.createShareUrl=n,exports.cancelCouponShare=u,exports.wxsjqaddcard=c,exports.upWxSjqCardAddSucc=function(e){return g.request.get({url:"https://wq.jd.com/activeapi/wxsjqaddcardsucc",data:e,dataType:m.default.isXCX?"":"jsonp",jsonpCallback:"upWxSjqCardAddSucc"}).then(function(){}).catch(function(){})},exports.queryUserInfo=function(e){return h.default.all([i(),d()]).then(function(r){var t=r[0],o=r[1],n={opt:-1,targetPin:"",curPinType:0,otherPin:"",otherNick:"",otherPinType:0,isShow:!1,couponNum:0,isShowAssetsTransferBtn:!0,imgurl:"https://img11.360buyimg.com/jdphoto/s120x122_jfs/t5683/191/7076936752/5123/834e5571/596dd62bN7a8affc5.png"};return 0==t.retcode&&0==o.errcode&&1==o.anotherpin.length&&(n.curPinType=t.currPinInfo.pinType,n.otherPin=o.anotherpin[0],n.otherPinType=o.pintype[0],n.couponNum=1*o.jdcouponnum[0],n.opt=t.opt,0==t.currPinInfo.pinType?(n.targetPin=t.currPinInfo.pin,1*o.jdcouponnum[0]>0&&(n.isShow=!0)):(n.targetPin=o.anotherpin[0],0==e?1*o.jdcouponnum[0]>0&&(n.isShow=!0,n.isShowAssetsTransferBtn=!1):n.isShow=!0)),n})},exports.queryUserAllPinInfo=a,exports.CheckIsKeplerSource=function(){return g.request.get({url:"https://wq.jd.com/userinfom/CheckIsKeplerSource",data:{url:encodeURI(location.href),sid:m.default.JD.cookie.get("sid"),USER_FLAG_CHECK:m.default.JD.cookie.get("USER_FLAG_CHECK")},dataType:m.default.isXCX?"":"jsonp"}).then(function(e){return e.body}).catch(function(e){return!1})},exports.changeAccount=C.changeAccount,exports.authBrigde=s,exports.getPpmsConfig=function(){return m.default.isXCX?g.request.get({url:"https://wq.360buyimg.com/data/ppms/js/ppms.pagev37322.jsonp",dataType:m.default.isXCX?"":"jsonp",jsonpCallback:"showPageData37322"}).then(function(e){var r=e.body;return r.data&&r.data[0]}).catch(function(e){}):h.default.resolve(window._configData||{})};
},{isPage:false,isComponent:false,currentFile:'pages/my_pages/coupon_jd/common/model.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/my_pages/coupon_jd/common/newRequest.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){return e&&e.__esModule?e:{default:e}}function t(e){var n=e instanceof Array?[]:{};for(var o in e)n[o]="object"===u(e[o])?t(e[o]):e[o];return n}function n(e,t,n){var o=e&&e.data&&e.data.s||p.SOURCE_MAP.COUPONLISTINTER,r=JSON.stringify(c({bizModelCode:"6",externalLoginType:"1",bizModeClientType:"WxMiniProgram",appId:"wx91d27dbf599dff74",token:"1999de6cba778f25f29720b0bbf7ff8b",tenantCode:"jgminise",sourceType:o},e.data)),i={functionId:t,appid:f.default.isXCX?"jdmini-wx-search":"jd-cphdeveloper-m",body:r,loginType:f.default.isXCX?11:2,uuid:(0,a.checkVisitKey)(),openudid:(0,a.checkVisitKey)(),xAPIScval2:getApp().appType||"wx"};e.cthr&&(i.cthr=e.cthr);var u={};e.dataType&&(u.dataType=e.dataType),e.jsonpCallback&&(u.jsonpCallback=e.jsonpCallback);var s=c({url:p.baseApi,data:i,channel:"http-direct",method:e.method,ump:e.ump,eidReport:n.eidReport||!1},u);return n.fixreinforce?new Promise(function(e,t){!p.fixreinforceMap[n.pSignId]&&(p.fixreinforceMap[n.pSignId]=new l.default({appId:n.pSignId,debug:!1,preRequest:!1,onSign:function(e){e.code},onRequestTokenRemotely:function(e){e.code,e.message},onRequestToken:function(e){e.code,e.message}}));var o={};o.functionId=i.functionId,o.appid=i.appid,o.body=(0,d.default)(r).toString(),i.client&&(o.client=i.client),i.clientVersion&&(o.clientVersion=i.clientVersion),i.sign&&(o.sign=i.sign),p.fixreinforceMap[n.pSignId].sign(o).then(function(t){return s.data.h5st=t.h5st||"",e(s)})}):s}function o(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},o=arguments[1],r=t(e),i=r.url,c=/^(?:(?:http(?:s)?:)?\/\/)?([\w-]+(?:\.[\w-]+)+)/,u=i.replace(i.match(c)[0],""),a=p.URL_MAP[u]&&p.URL_MAP[u].functionId,f=p.URL_MAP[u]&&p.URL_MAP[u].interfaceInfo||{};if(a){if(f.fixreinforce)return n(r,a,f).then(function(e){return new Promise(function(t,n){return(0,s.request)(e,o).then(function(e){t(e)}).catch(function(e){n(e)})})});r=n(r,a,f)}return new Promise(function(e,t){return(0,s.request)(r,o).then(function(t){e(t)}).catch(function(e){t(e)})})}function r(e,t,n){"function"==typeof t&&(n=t);var o={};return"object"===(void 0===t?"undefined":u(t))?Object.assign(o,{data:t},{url:e}):"string"==typeof e?Object.assign(o,{url:e}):Object.assign(o,e),{options:o,cb:n}}function i(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"GET";return function(t,n,i){var c=r(t,n,i),u=c.options,s=c.cb;return u.method=e,o(u,s)}}Object.defineProperty(exports,"__esModule",{value:!0}),exports.del=exports.put=exports.post=exports.get=exports.request=void 0;var c=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var o in n)Object.prototype.hasOwnProperty.call(n,o)&&(e[o]=n[o])}return e},u="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e},s=require("../../../../common/request/request"),a=require("../../../../common/visitkey"),p=require("../grayscale/const"),f=e(require("../../../../common/wxcontext")),d=e(require("./sha256")),l=e(require("@legos/js-security-jdxcx/index.js"));o.get=i("GET"),o.post=i("POST"),o.put=i("PUT"),o.del=i("DELETE"),exports.request=o;exports.get=i("GET"),exports.post=i("POST"),exports.put=i("PUT"),exports.del=i("DELETE");
},{isPage:false,isComponent:false,currentFile:'pages/my_pages/coupon_jd/common/newRequest.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/my_pages/coupon_jd/common/reportManager.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.reportMeridianPv=exports.reportClick=exports.reportExposure=void 0;var e=function(e){return e&&e.__esModule?e:{default:e}}(require("../../../../api/JDReport/JDReport.js")),r=function(){var r=e.default.init();(wx.getLaunchOptionsSync?wx.getLaunchOptionsSync():{}).scene;return r}();exports.reportExposure=function(e){var o=e.eid,p=void 0===o?"":o,a=e.eparam,i=void 0===a?"":a,t=e.pname,d=void 0===t?"":t,n=e.pparam,v=void 0===n?"":n,u=e.ext,x=void 0===u?{}:u,m=e.pageId,s=void 0===m?"W_jdgwxcx_MyJDCouponList":m;r&&r.exposure({eid:p,pageId:s,eparam:i,pname:d,pparam:v,ext:x})},exports.reportClick=function(e){var o=e.eid,p=void 0===o?"":o,a=e.eparam,i=void 0===a?"":a,t=e.pname,d=void 0===t?"":t,n=e.pparam,v=void 0===n?"":n,u=e.ext,x=void 0===u?{}:u,m=e.pageId,s=void 0===m?"W_jdgwxcx_MyJDCouponList":m;r&&r.click({eid:p,pageId:s,eparam:i,pname:d,pparam:v,ext:x})},exports.reportMeridianPv=function(e){var o=e.pageId,p=void 0===o?"":o,a=e.pparam,i=void 0===a?"":a,t=e.url,d=void 0===t?"":t,n=e.urlParam,v=void 0===n?"":n,u=e.loadtime,x=void 0===u?"":u,m=e.pname,s=void 0===m?"":m,c=e.ext,l=void 0===c?{}:c;r&&r.pv({pageId:p,pparam:i,url:d||"pages/my/index/index",urlParam:v,loadtime:x,title:"我京",pname:s,ext:l})};
},{isPage:false,isComponent:false,currentFile:'pages/my_pages/coupon_jd/common/reportManager.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/my_pages/coupon_jd/common/runtime.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(t){return typeof t}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t};!function(r){function e(t,r,e,n){var i=r&&r.prototype instanceof o?r:o,a=Object.create(i.prototype),c=new p(n||[]);return a._invoke=f(t,e,c),a}function n(t,r,e){try{return{type:"normal",arg:t.call(r,e)}}catch(t){return{type:"throw",arg:t}}}function o(){}function i(){}function a(){}function c(t){["next","throw","return"].forEach(function(r){t[r]=function(t){return this._invoke(r,t)}})}function u(r){function e(o,i,a,c){var u=n(r[o],r,i);if("throw"!==u.type){var f=u.arg,h=f.value;return h&&"object"===(void 0===h?"undefined":t(h))&&m.call(h,"__await")?Promise.resolve(h.__await).then(function(t){e("next",t,a,c)},function(t){e("throw",t,a,c)}):Promise.resolve(h).then(function(t){f.value=t,a(f)},function(t){return e("throw",t,a,c)})}c(u.arg)}var o=void 0;this._invoke=function(t,r){function n(){return new Promise(function(n,o){e(t,r,n,o)})}return o=o?o.then(n,n):n()}}function f(t,r,e){var o=E;return function(i,a){if(o===j)throw new Error("Generator is already running");if(o===O){if("throw"===i)throw a;return d()}for(e.method=i,e.arg=a;;){var c=e.delegate;if(c){var u=h(c,e);if(u){if(u===S)continue;return u}}if("next"===e.method)e.sent=e._sent=e.arg;else if("throw"===e.method){if(o===E)throw o=O,e.arg;e.dispatchException(e.arg)}else"return"===e.method&&e.abrupt("return",e.arg);o=j;var f=n(t,r,e);if("normal"===f.type){if(o=e.done?O:_,f.arg===S)continue;return{value:f.arg,done:e.done}}"throw"===f.type&&(o=O,e.method="throw",e.arg=f.arg)}}}function h(t,r){var e=t.iterator[r.method];if(e===g){if(r.delegate=null,"throw"===r.method){if(t.iterator.return&&(r.method="return",r.arg=g,h(t,r),"throw"===r.method))return S;r.method="throw",r.arg=new TypeError("The iterator does not provide a 'throw' method")}return S}var o=n(e,t.iterator,r.arg);if("throw"===o.type)return r.method="throw",r.arg=o.arg,r.delegate=null,S;var i=o.arg;return i?i.done?(r[t.resultName]=i.value,r.next=t.nextLoc,"return"!==r.method&&(r.method="next",r.arg=g),r.delegate=null,S):i:(r.method="throw",r.arg=new TypeError("iterator result is not an object"),r.delegate=null,S)}function l(t){var r={tryLoc:t[0]};1 in t&&(r.catchLoc=t[1]),2 in t&&(r.finallyLoc=t[2],r.afterLoc=t[3]),this.tryEntries.push(r)}function s(t){var r=t.completion||{};r.type="normal",delete r.arg,t.completion=r}function p(t){this.tryEntries=[{tryLoc:"root"}],t.forEach(l,this),this.reset(!0)}function y(t){if(t){var r=t[L];if(r)return r.call(t);if("function"==typeof t.next)return t;if(!isNaN(t.length)){var e=-1,n=function r(){for(;++e<t.length;)if(m.call(t,e))return r.value=t[e],r.done=!1,r;return r.value=g,r.done=!0,r};return n.next=n}}return{next:d}}function d(){return{value:g,done:!0}}var v=Object.prototype,m=v.hasOwnProperty,g=void 0,w="function"==typeof Symbol?Symbol:{},L=w.iterator||"@@iterator",x=w.asyncIterator||"@@asyncIterator",b=w.toStringTag||"@@toStringTag";r.wrap=e;var E="suspendedStart",_="suspendedYield",j="executing",O="completed",S={},k={};k[L]=function(){return this};var G=Object.getPrototypeOf,N=G&&G(G(y([])));N&&N!==v&&m.call(N,L)&&(k=N);var P=a.prototype=o.prototype=Object.create(k);i.prototype=P.constructor=a,a.constructor=i,a[b]=i.displayName="GeneratorFunction",r.isGeneratorFunction=function(t){var r="function"==typeof t&&t.constructor;return!!r&&(r===i||"GeneratorFunction"===(r.displayName||r.name))},r.mark=function(t){return Object.setPrototypeOf?Object.setPrototypeOf(t,a):(t.__proto__=a,b in t||(t[b]="GeneratorFunction")),t.prototype=Object.create(P),t},r.awrap=function(t){return{__await:t}},c(u.prototype),u.prototype[x]=function(){return this},r.AsyncIterator=u,r.async=function(t,n,o,i){var a=new u(e(t,n,o,i));return r.isGeneratorFunction(n)?a:a.next().then(function(t){return t.done?t.value:a.next()})},c(P),P[b]="Generator",P[L]=function(){return this},P.toString=function(){return"[object Generator]"},r.keys=function(t){var r=[];for(var e in t)r.push(e);return r.reverse(),function e(){for(;r.length;){var n=r.pop();if(n in t)return e.value=n,e.done=!1,e}return e.done=!0,e}},r.values=y,p.prototype={constructor:p,reset:function(t){if(this.prev=0,this.next=0,this.sent=this._sent=g,this.done=!1,this.delegate=null,this.method="next",this.arg=g,this.tryEntries.forEach(s),!t)for(var r in this)"t"===r.charAt(0)&&m.call(this,r)&&!isNaN(+r.slice(1))&&(this[r]=g)},stop:function(){this.done=!0;var t=this.tryEntries[0].completion;if("throw"===t.type)throw t.arg;return this.rval},dispatchException:function(t){function r(r,n){return i.type="throw",i.arg=t,e.next=r,n&&(e.method="next",e.arg=g),!!n}if(this.done)throw t;for(var e=this,n=this.tryEntries.length-1;n>=0;--n){var o=this.tryEntries[n],i=o.completion;if("root"===o.tryLoc)return r("end");if(o.tryLoc<=this.prev){var a=m.call(o,"catchLoc"),c=m.call(o,"finallyLoc");if(a&&c){if(this.prev<o.catchLoc)return r(o.catchLoc,!0);if(this.prev<o.finallyLoc)return r(o.finallyLoc)}else if(a){if(this.prev<o.catchLoc)return r(o.catchLoc,!0)}else{if(!c)throw new Error("try statement without catch or finally");if(this.prev<o.finallyLoc)return r(o.finallyLoc)}}}},abrupt:function(t,r){for(var e=this.tryEntries.length-1;e>=0;--e){var n=this.tryEntries[e];if(n.tryLoc<=this.prev&&m.call(n,"finallyLoc")&&this.prev<n.finallyLoc){var o=n;break}}o&&("break"===t||"continue"===t)&&o.tryLoc<=r&&r<=o.finallyLoc&&(o=null);var i=o?o.completion:{};return i.type=t,i.arg=r,o?(this.method="next",this.next=o.finallyLoc,S):this.complete(i)},complete:function(t,r){if("throw"===t.type)throw t.arg;return"break"===t.type||"continue"===t.type?this.next=t.arg:"return"===t.type?(this.rval=this.arg=t.arg,this.method="return",this.next="end"):"normal"===t.type&&r&&(this.next=r),S},finish:function(t){for(var r=this.tryEntries.length-1;r>=0;--r){var e=this.tryEntries[r];if(e.finallyLoc===t)return this.complete(e.completion,e.afterLoc),s(e),S}},catch:function(t){for(var r=this.tryEntries.length-1;r>=0;--r){var e=this.tryEntries[r];if(e.tryLoc===t){var n=e.completion;if("throw"===n.type){var o=n.arg;s(e)}return o}}throw new Error("illegal catch attempt")},delegateYield:function(t,r,e){return this.delegate={iterator:y(t),resultName:r,nextLoc:e},"next"===this.method&&(this.arg=g),S}}}("object"===("undefined"==typeof module?"undefined":t(module))?module.exports:{});
},{isPage:false,isComponent:false,currentFile:'pages/my_pages/coupon_jd/common/runtime.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/my_pages/coupon_jd/common/sha256.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=function(r){function n(r,n){var t=(65535&r)+(65535&n);return(r>>16)+(n>>16)+(t>>16)<<16|65535&t}function t(r,n){return r>>>n|r<<32-n}function e(r,n){return r>>>n}function o(r,n,t){return r&n^~r&t}function u(r,n,t){return r&n^r&t^n&t}function f(r){return t(r,2)^t(r,13)^t(r,22)}function a(r){return t(r,6)^t(r,11)^t(r,25)}function c(r){return t(r,7)^t(r,18)^e(r,3)}function i(r){return t(r,17)^t(r,19)^e(r,10)}var h=8,C=0;return r=function(r){r=r.replace(/\r\n/g,"\n");for(var n="",t=0;t<r.length;t++){var e=r.charCodeAt(t);e<128?n+=String.fromCharCode(e):e>127&&e<2048?(n+=String.fromCharCode(e>>6|192),n+=String.fromCharCode(63&e|128)):(n+=String.fromCharCode(e>>12|224),n+=String.fromCharCode(e>>6&63|128),n+=String.fromCharCode(63&e|128))}return n}(r),function(r){for(var n=C?"0123456789ABCDEF":"0123456789abcdef",t="",e=0;e<4*r.length;e++)t+=n.charAt(r[e>>2]>>8*(3-e%4)+4&15)+n.charAt(r[e>>2]>>8*(3-e%4)&15);return t}(function(r,t){var e,h,C,d,g,v,l,A,m,S,s=new Array(1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298),y=new Array(1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225),p=new Array(64);r[t>>5]|=128<<24-t%32,r[15+(t+64>>9<<4)]=t;for(var w=0;w<r.length;w+=16){e=y[0],h=y[1],C=y[2],d=y[3],g=y[4],v=y[5],l=y[6],A=y[7];for(var b=0;b<64;b++)p[b]=b<16?r[b+w]:n(n(n(i(p[b-2]),p[b-7]),c(p[b-15])),p[b-16]),m=n(n(n(n(A,a(g)),o(g,v,l)),s[b]),p[b]),S=n(f(e),u(e,h,C)),A=l,l=v,v=g,g=n(d,m),d=C,C=h,h=e,e=n(m,S);y[0]=n(e,y[0]),y[1]=n(h,y[1]),y[2]=n(C,y[2]),y[3]=n(d,y[3]),y[4]=n(g,y[4]),y[5]=n(v,y[5]),y[6]=n(l,y[6]),y[7]=n(A,y[7])}return y}(function(r){for(var n=Array(),t=(1<<h)-1,e=0;e<r.length*h;e+=h)n[e>>5]|=(r.charCodeAt(e/h)&t)<<24-e%32;return n}(r),r.length*h))};
},{isPage:false,isComponent:false,currentFile:'pages/my_pages/coupon_jd/common/sha256.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/my_pages/coupon_jd/common/utils.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){var t=e-(arguments.length>1&&void 0!==arguments[1]?arguments[1]:(new Date).getTime()),r=parseInt(t/24/60/60/1e3);t-=24*r*60*60*1e3;var n=parseInt(t/60/60/1e3);t-=60*n*60*1e3;var o=parseInt(t/60/1e3);return t-=60*o*1e3,{day:r,hour:("0"+n).slice(-2),minute:("0"+o).slice(-2)}}Object.defineProperty(exports,"__esModule",{value:!0}),exports.getEnv=function(){if(t.default.isXCX){var e=getApp();return"pingou"==e.wxAppName?"jxwxapp":"jd"==e.wxAppName?"jdwxapp":"xcx"}return t.default.JD.device.scene},exports.isWqEnv=function(){if(t.default.isXCX)return!1;var e=navigator.userAgent.toLowerCase();return e.indexOf("micromessenger")>-1&&!/wxwork/.test(e)||/qq\/([\d.]+)*/.test(e)},exports.getNowUrl=function(e){var r="";if(t.default.isXCX){var n=getCurrentPages();r="/"+n[n.length-1].route}else r=e?window.encodeURIComponent(window.location.href):window.location.href;return r},exports.fixProtocol=function(e){return e&&(e=e.replace(/^(http:\/\/|\/\/)/,"https://")),e},exports.formatDate=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date,t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"YYYY-MM-DD HH:mm:ss",r={YYYY:e.getFullYear(),MM:("0"+(e.getMonth()+1)).slice(-2),DD:("0"+e.getDate()).slice(-2),HH:("0"+e.getHours()).slice(-2),mm:("0"+e.getMinutes()).slice(-2),ss:("0"+e.getSeconds()).slice(-2),w:["日","一","二","三","四","五","六"][e.getDay()],YY:(""+e.getFullYear()).slice(-2),M:e.getMonth()+1,D:e.getDate(),H:e.getHours(),m:e.getMinutes(),s:e.getSeconds()};return Object.keys(r).forEach(function(e){t=t.replace(e,r[e])}),t},exports.reportUMP=function(e,r,n){t.default.JD.report.umpBiz({result:r,message:n,operation:e,source:0,bizid:"1359"})},exports.getCurrentCountDown=e,exports.updateAlmostTimeoutCouponInfo=function(t,r){var n=(new Date).getTime()+r-6e4;if(t.endTime>n){var o=e(t.endTime,n),i=o.day,s=o.hour,u=o.minute;0==i&&0==s&&0==u?(t.rangeDate="优惠券已过期",t.timeoutStatus="finish",t.conerStr=""):(t.rangeDate=i+"天"+s+"时"+u+"分后过期",t.timeoutStatus="countdown")}else t.rangeDate="优惠券已过期",t.timeoutStatus="finish",t.conerStr="";return t};var t=function(e){return e&&e.__esModule?e:{default:e}}(require("../../../../common/wxcontext"));
},{isPage:false,isComponent:false,currentFile:'pages/my_pages/coupon_jd/common/utils.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/my_pages/coupon_jd/grayscale/const.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var e="develop"===(getApp()&&getApp().env)?"https://beta-api.m.jd.com/client.action":"https://api.m.jd.com/client.action",o={},n=getApp()&&"qq"==getApp().appType;exports.baseApi=e,exports.fixreinforceMap=o;exports.URL_MAP={"/activeapi/queryjdcouponlistwithfinance":{functionId:"queryJdCouponListAppletForJd",url:"/myCoupon/queryJdCouponList",interfaceInfo:{fixreinforce:!0,pSignId:"245ec",eidReport:!0}},"/activeapi/deletecouponlistwithfinance":{functionId:"deleteCouponListApplet",url:"/myCoupon/deleteCouponList"},"/activeapi/createjdcouponsharev2":{functionId:"createJdCouponShareApplet",url:"/myCoupon/createJdCouponShare"},"/activeapi/canceljdcouponsharev2":{functionId:"cancelJdCouponShareApplet",url:"/myCoupon/cancelJdCouponShare"},"/activeapi/wxsjqaddcard":{functionId:"wxSjqAddCardApplet",url:"/myCoupon/wxSjqAddCard"},"/activeapi/wxsjqaddcardsucc":{functionId:"wxSjqAddCardSuccApplet",url:"/myCoupon/wxSjqAddCardSucc"},"/pinbind/accountInfo":{functionId:"wx_couponAccountInfo",url:""},"/user/info/QueryJDUserOtherPinAssets":{functionId:"queryJDUserOtherPinAssets",url:""},"/vipplus/LoginBrigdeAuthName":{functionId:"wx_couponBrigdeAuthName"},"/user/info/GetUserAllPinInfo":{functionId:"getUserAllPinInfo",url:"/myCoupon/GetUserAllPinInfo"}},exports.SOURCE_MAP={COUPONSEARCHWEIXIN:"wx_inter_me.coupon_search",COUPONLISTINTER:n?"qq_inter_myjd_couponlist":"wx_inter_myjd_couponlist"};
},{isPage:false,isComponent:false,currentFile:'pages/my_pages/coupon_jd/grayscale/const.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/my_pages/coupon_jd/page.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var o in e)Object.prototype.hasOwnProperty.call(e,o)&&(t[o]=e[o]);return t.default=e,t}function t(e){return e&&e.__esModule?e:{default:e}}Object.defineProperty(exports,"__esModule",{value:!0});var o=t(require("./store")),n=t(require("../../../common/wxcontext")),i=e(require("../../../common/toast/toast")),a=require("./common/config"),r=t(require("../../../api/Ptag/report_manager_wqvue")),s=require("./common/utils"),u=require("./common/reportManager"),d=e(require("./common/model")),l=(require("./common/runtime"),!1),c={el:"#app",store:o.default,data:{renderList:[[],[],[],[]],pageCount:10,couponLoading:[!1,!1,!1,!1],couponPage:[0,0,0,0],accountInfo:{opt:-1,curPinType:0,authNameCode:0,redirect:""},lock:{deleteCoupon:!1,addWxCard:!1,createShare:!1,recallShare:!1},freshFlag:!1},computed:{selectedCount:function(){var e=this.couponList[this.currentPage].filter(function(e){return e.isSelected}).length,t=this.renderList[this.currentPage].filter(function(e){return e.isSelected}).length,o=this.bjxfqList.filter(function(e){return e.isSelected}).length;return Math.max(e,t)+o}},watch:{},created:function(e){"couponcenter"==e.fromori&&(this.isConpouCenterScene=!0,r.default.addPtag("7155.11.53")),"jxwxapp"!=this.env&&"jdpingou"!=this.env&&r.default.addPtag("7155.11.51"),e.fromori&&(this.sourceTye=e.fromori),console.log("====created"),this.loadData(),l=!0,this.clearcountDownIndexList()},onReady:function(){n.default.isXCX&&(this.page=getCurrentPages().pop())},created_vue:function(){console.log("====created_vue");var e=this;n.default.JD.events.listen("pageshow",function(){console.log("==pageshow  loadData=="),l||e.loadData()})},onShow:function(){(0,u.reportMeridianPv)({pageId:"W_jdgwxcx_MyJDCouponList"}),n.default.isXCX?this.updateNeedCountdownCoupon(!0):this.freshFlag&&(0,s.isWqEnv)()&&location.reload()},onShow_xcx:function(){if(n.default.isXCX){var e=getApp();e.isCouponListNeedRefresh&&(this.loadData(),delete e.isCouponListNeedRefresh)}},mounted:function(){this.modal=this.selectComponent("#modal")},methods:{listenEvent:function(e){var t=e.detail,o=t.eventName,n=t.param;this[o]&&this[o](n)},refreshComponent:function(){},loadNext:function(){var e=this.currentPage,t=this.couponLoading,o=this.noMorePage;if(console.log("===loadNext couponLoading, noMorePage",t[e],o[e]),t[e]||o[e])return!1;this.renderCoupon(),r.default.addPtag("7155.11.33")},turnSelectAll:function(){r.default.addPtag("7155.11.57"),this.isSelectAll=!this.isSelectAll,this.changeSelectCoupon(),this.renderCoupon(0)},turnMode:function(e){e&&e.currentTarget&&(e="normal"),"normal"==e?(r.default.addPtag("7155.11.58"),this.isSelectAll=!1,this.changeSelectCoupon()):r.default.addPtag("7155.11.56"),this.renderCoupon(0),this.mode=e},deleteCouponBatch:function(){r.default.addPtag("7155.11.59"),(0,u.reportClick)({eid:"W_jdgwxcx_MyJDCouponList_batchDelete"});var e=this,t=[];if(this.bjxfqList.forEach(function(e){e.isSelected&&t.push(e.couponid+","+e.coupontype+","+e.couponStyle)}),this.renderList[this.currentPage].forEach(function(e){e.isSelected&&t.push(e.couponid+","+e.coupontype+","+e.couponStyle)}),t.length<=0)return i.show({content:"请您选择需要删除的优惠券"});e.modal.show({showClose:!0,icon:"icon_warn",content:"确定删除优惠券吗？",sub:"删除后的优惠券可在电脑端 【我的优惠券-回收站优惠券】中还原",btns:[{name:"取消",type:"noborder",cb:function(){r.default.addPtag("7155.11.61")}},{name:"删除",type:"noborder",color:"red",cb:function(){e.lock.deleteCoupon||(r.default.addPtag("7155.11.60"),e.lock.deleteCoupon=!0,e.isLoading=!0,d.delCoupon(t.slice(0,a.BATCH_DELETE_COUNT).join("|")).then(function(t){0==t.retcode?(i.show({icon:i.ICON.SUCCESS,content:"删除成功"}),e.loadCurrentPageData()):(e.lock.deleteCoupon=!1,e.isLoading=!1,i.show({icon:i.ICON.ERROR,content:t.retmsg||"删除失败，请稍后重试~"}))}).catch(function(t){e.lock.deleteCoupon=!1,e.isLoading=!1,console.error("delCoupon error: ",t)}))}}]})},hideFilterMask:function(){this.toggleMask({maskToggle:!1}),this.selectComponent("#coupon-filter").filterDetailToggle=!1},showCouponShareRule:function(){this.modal.show(a.COUPON_SHARE_RULE),r.default.addPtag("7155.11.24")},gotoExchangeCoupon:function(){var e=this.exchangeCouponUrl;e&&("jxwxapp"==this.env||"jdwxapp"==this.env?e+="?inwxapp=1":"weixin"!=this.env&&"qq"!=this.env&&(e+="?sceneval=2"),(0,u.reportClick)({eid:"W_jdgwxcx_MyJDCouponList_bottomExchangeCode"}),n.default.isXCX?(getApp().isCouponListNeedRefresh=!0,this.$goto("/pages/h5/index",{url:e})):location.href=n.default.JD.url.getPageUrl(e),this.toggleMask({maskToggle:!1}),r.default.addPtag("7155.11.22"))},gotoBind:function(){n.default.isXCX&&(getApp().isCouponListNeedRefresh=!0);var e="https://wqs.jd.com/my/accountv2.shtml?sceneid=521392392&rurl="+(0,s.getNowUrl)(!0)+"&ptag=";n.default.isXCX?this.$goto("/pages/h5/index",{url:e}):location.href=n.default.JD.url.getPageUrl(e)},gotoAuthName:function(){if(n.default.isXCX&&(getApp().isCouponListNeedRefresh=!0),this.accountInfo.redirect){var e=this.accountInfo.redirect;n.default.isXCX?this.$goto("/pages/h5/index",{url:e}):location.href=n.default.JD.url.getPageUrl(e)}else i.show({content:"实名认证后才能分享优惠券哦，请前往个人中心-账号管理完成实名认证~"})},gotoCouponCenter:function(){n.default.isXCX&&(getApp().isCouponListNeedRefresh=!0),(0,u.reportClick)({eid:"W_jdgwxcx_MyJDCouponList_collectCenter"});var e="";if("jdapp"==this.env||"jdwxapp"==this.env||"jdm"==this.env?(e="https://coupon.m.jd.com/center/getCouponCenter.action","jdwxapp"==this.env?e+="?wxapp_type=1&ad_od=0":"weixin"!=this.env&&"qq"!=this.env||(e+="?ad_od=0"),r.default.addPtag("7155.11.32")):"jxwxapp"==this.env?(e="/pages/couponcenter/index",r.default.addPtag("7155.11.52")):(e="https://wqs.jd.com/sns/202008/28/couponcenter/index.html",r.default.addPtag("7155.11.52")),n.default.isXCX)if(/^\/?pages/.test(e)){var t=getCurrentPages();t.length>=2&&t[t.length-2]&&t[t.length-2].route&&t[t.length-2].route.indexOf("pages/couponcenter/index")>=0?this.$goto("","navigateBack"):this.$goto(e)}else this.$goto("/pages/h5/index",{url:e});else location.href=n.default.JD.url.getPageUrl(e)},gotoBjxfqPage:function(){r.default.addPtag("7155.11.37"),n.default.isXCX?this.$goto("/pages/h5/index",{url:this.bjxfqhcUrl}):location.href=this.bjxfqhcUrl}}};exports.default=c;
},{isPage:false,isComponent:false,currentFile:'pages/my_pages/coupon_jd/page.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/my_pages/coupon_jd/store.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){if(e&&e.__esModule)return e;var o={};if(null!=e)for(var t in e)Object.prototype.hasOwnProperty.call(e,t)&&(o[t]=e[t]);return o.default=e,o}function o(e){return e&&e.__esModule?e:{default:e}}Object.defineProperty(exports,"__esModule",{value:!0});var t=o(require("../../../common/wxcontext")),n=e(require("./common/model")),r=e(require("./common/utils")),a=e(require("./common/couponTool")),i=e(require("../../../common/toast/toast")),s=o(require("../../../api/Ptag/report_manager_wqvue")),c=require("./common/config"),d=require("../../../common/fe_report/drasdk.js"),u=null,h=[];exports.default=function(){return{state:{env:r.getEnv(),isXCX:t.default.isXCX,scrollTop:0,navHeight:0,isSupportNav:!1,navBarData:{pageKey:"jxwxapp"==r.getEnv()?"coupon_pingou":"coupon",isShowCapsule:!0,title:"优惠券"},maskToggle:!1,currentPage:0,isLoading:!0,firstDataLoaded:!1,allDataLoaded:!1,couponLength:[0,0,0,0],filterLength:[0,0,0,0],couponError:["","","",""],noMorePage:[!1,!1,!1,!1],couponList:[[],[],[],[]],bjxfqList:[],isShowBjxfqhc:!1,bjxfqhcUrl:"",isHideMailInWxapp:0,isConpouCenterScene:!1,isHideBaiTiaoInJxWxapp:0,differenceTime:0,mode:"normal",isSelectAll:!1,isShowWxcard:!0,isJklmode:!1,isShowDaojiaUse:!0,launchJxAppPlan:"contact",sourceTye:"",exchangeCouponUrl:""},actions:{selectItem:function(e){var o=e.tabIndex,t=e.couponid;if(!e.isselected&&this.selectedCount>=c.BATCH_DELETE_COUNT)return i.show({icon:i.ICON.NONE,content:"一次批量删除最多"+c.BATCH_DELETE_COUNT+"张优惠券，请分批进行操作哦。"});if(-1==o){var n=this.bjxfqList.findIndex(function(e){return e.couponid==t});this.$set(this.bjxfqList,n,Object.assign({},this.bjxfqList[n],{isSelected:!this.bjxfqList[n].isSelected}))}else this.renderList[o].forEach(function(e,o){e.couponid==t&&Object.assign(e,{isSelected:!e.isSelected})}),this.renderCoupon(0)},loadData:function(e){var o=this,r=this;if(t.default.isXCX){var i=getApp();i.isCouponListNeedRefresh&&delete i.isCouponListNeedRefresh}n.loadCouponData(1,this.sourceTye).then(function(t){if(r.mode="normal",r.isSelectAll=!1,0==t.errorCode){var n=t.coupon,i=((t||{}).extInfo||{}).exchangeCouponUrl;if(i&&(o.exchangeCouponUrl=i),n&&n.curtimestamp){var u=(new Date).getTime();o.differenceTime=1e3*n.curtimestamp-u}var h=1*n.isHideMailInWxapp||0;if("jxwxapp"==r.env||"jdwxapp"==r.env){var l=c.FILTER_TYPES_JDWXAPP_ARR;"jxwxapp"==r.env&&(l=c.FILTER_TYPES_JXWXAPP_ARR),0==h?l.add("mail"):l.delete("mail")}r.isHideMailInWxapp=h;var p=1*n.isHideBaiTiaoInJxWxapp||0;"jxwxapp"==r.env&&(0==p?(c.COUPON_CATE_LIST_JXWXAPP.add(c.COUPON_CATE.baitiao_price),c.COUPON_CATE_LIST_JXWXAPP.add(c.COUPON_CATE.baitiao_rate),c.COUPON_CATE_LIST_JXWXAPP.add(c.COUPON_CATE.pay_price),c.COUPON_CATE_LIST_JXWXAPP.add(c.COUPON_CATE.pay_discount),c.FILTER_TYPES_JXWXAPP_ARR.add("baitiao"),c.FILTER_TYPES_JXWXAPP_ARR.add("pay")):(c.COUPON_CATE_LIST_JXWXAPP.delete(c.COUPON_CATE.baitiao_price),c.COUPON_CATE_LIST_JXWXAPP.delete(c.COUPON_CATE.baitiao_rate),c.COUPON_CATE_LIST_JXWXAPP.delete(c.COUPON_CATE.pay_price),c.COUPON_CATE_LIST_JXWXAPP.delete(c.COUPON_CATE.pay_discount),c.FILTER_TYPES_JXWXAPP_ARR.delete("baitiao"),c.FILTER_TYPES_JXWXAPP_ARR.delete("pay"))),r.isHideBaiTiaoInJxWxapp=p;var f=a.getHandledUseableCoupons(n.useable||[],o.differenceTime,o.isShowDaojiaUse),g=[],C=[],m=[];f.forEach(function(e){if(e.canBeShare){var o=JSON.parse(JSON.stringify(e));o.tabIndex=1,g.push(o)}"北京消费券"==e.businessTagText?(e.tabIndex=-1,C.push(e)):m.push(e)}),r.bjxfqList=C,r.renderList.splice(0,2,m,g),r.couponLength.splice(0,2,f.length,g.length),r.isLoading=!1,r.firstDataLoaded=!0,r.couponError.splice(0,4,"","","",""),!e||1!=e.currentPage&&0!=e.currentPage||(r.currentPage=e.currentPage);try{r.selectComponent("#coupon-filter").resetFilter()}catch(e){console.error(e)}r.renderCoupon(),r.bjxfqList.length&&s.default.addPtag("7155.11.38"),r.$nextTick(function(){r.loadOtherData()})}else if(777!=t.errorCode){try{(0,d.draCustomErrorReport)({opId:2,code:t.code||"-1",subCode:t.errorCode,httpCode:200,message:"~优惠券异常: 获取优化券第一个tab业务数据异常，展示兜底"+t.errMsg})}catch(e){console.error("烛龙上报异常"+e)}var x=t.errMsg;r.isLoading=!1,r.firstDataLoaded=!0,r.couponError.splice(0,2,x,x),r.loadOtherData()}}).catch(function(e){var o=e.code,t=e.message,n=e.detail;try{(0,d.draCustomErrorReport)({opId:2,code:o||"-1",httpCode:n,message:"~优惠券异常: 获取优化券第一个tab数据异常，展示兜底"+t})}catch(e){console.error("烛龙上报异常"+e)}r.isLoading=!1,r.firstDataLoaded=!0,console.error("loadCouponData error:",e)})},loadOtherData:function(){var e=this;n.loadCouponData(6,this.sourceTye).then(function(o){if(0==o.errorCode){var t=o.coupon,n=a.getHandledUsedCoupons(t.used||[]),r=a.getHandledExpiredCoupons(t.expired||[]);e.renderList.splice(2,2,n,r),e.couponLength.splice(2,2,n.length,r.length),e.couponError.splice(2,2,"",""),e.allDataLoaded=!0}else{try{(0,d.draCustomErrorReport)({opId:2,code:o.code||"-1",subCode:o.errorCode,httpCode:200,message:"~优惠券异常: 获取优化券第二个tab业务数据异常，展示兜底"+o.errMsg})}catch(e){console.error("烛龙上报异常"+e)}e.allDataLoaded=!0;var i=o.errMsg;e.couponError.splice(2,2,i,i)}}).catch(function(e){var o=e.code,t=e.message,n=e.detail;try{(0,d.draCustomErrorReport)({opId:2,code:o||"-1",httpCode:n,message:"~优惠券异常: 获取优化券第二个tab数据异常，展示兜底"+t})}catch(e){console.error("烛龙上报异常"+e)}console.error("loadCouponData error:",e)});try{e.selectComponent("#coupon-account").initPage(),e.queryAuthName()}catch(e){console.error(e)}},loadCurrentPageData:function(){var e=this;2==e.currentPage||3==e.currentPage?n.loadCouponData(2==e.currentPage?2:4,this.sourceTye).then(function(o){if(e.lock.deleteCoupon=!1,e.isLoading=!1,0==o.errorCode){var t=o.coupon;if(2==e.currentPage){var n=a.getHandledUsedCoupons(t.used||[]);e.renderList.splice(2,1,n),e.couponLength.splice(2,1,n.length),e.couponError.splice(2,1,"")}else{var r=a.getHandledExpiredCoupons(t.expired||[]);e.renderList.splice(3,1,r),e.couponLength.splice(3,1,r.length),e.couponError.splice(3,1,"")}}else{try{(0,d.draCustomErrorReport)({opId:2,code:o.code||"-1",subCode:o.errorCode,httpCode:200,message:"~优惠券异常: 获取优化券当前tab业务数据异常，展示兜底"+o.errMsg})}catch(e){console.error("烛龙上报异常"+e)}var i=o.errMsg;2==e.currentPage?e.couponError.splice(2,1,i):e.couponError.splice(3,1,i)}e.mode="normal",e.isSelectAll=!1,e.renderCoupon(0)}).catch(function(o){var t=o.code,n=o.message,r=o.detail;try{(0,d.draCustomErrorReport)({opId:2,code:t||"-1",httpCode:r,message:"~优惠券异常: 获取优化券当前tab数据异常，展示兜底。当前页: "+e.currentPage+"。error: "+n})}catch(e){console.error("烛龙上报异常"+e)}e.lock.deleteCoupon=!1,e.isLoading=!1,console.error("loadCurrentPageData error:",o)}):(e.lock.deleteCoupon=!1,e.loadData())},changeSelectCoupon:function(){var e=this;if(this.isSelectAll){var o=!0,t=0;0==this.currentPage&&this.bjxfqList.forEach(function(n,r){r<c.BATCH_DELETE_COUNT?(t++,e.$set(e.bjxfqList,r,Object.assign({},n,{isSelected:!0}))):(o&&(o=!1,i.show({icon:i.ICON.NONE,content:"一次批量删除最多"+c.BATCH_DELETE_COUNT+"张优惠券，请分批进行操作哦。"})),e.$set(e.bjxfqList,r,Object.assign({},n,{isSelected:!1})))});var n=c.BATCH_DELETE_COUNT-t,r=-1;this.renderList[this.currentPage].forEach(function(e,t){e.isFilterShow&&r++,r<n&&e.isFilterShow?Object.assign(e,{isSelected:!0}):e.isFilterShow?(o&&(o=!1,i.show({icon:i.ICON.NONE,content:"一次批量删除最多"+c.BATCH_DELETE_COUNT+"张优惠券，请分批进行操作哦。"})),Object.assign(e,{isSelected:!1})):Object.assign(e,{isSelected:!1})})}else this.bjxfqList.forEach(function(o,t){e.$set(e.bjxfqList,t,Object.assign({},o,{isSelected:!1}))}),this.renderList[this.currentPage].forEach(function(e,o){Object.assign(e,{isSelected:!1})})},turnPage:function(e){var o=e.index;"manage"==this.mode&&(this.mode="normal",this.isSelectAll=!1,this.changeSelectCoupon()),this.currentPage=o,this.$set(this.couponPage,o,0),this.noMorePage.splice(0,4,!1,!1,!1,!1),this.scrollTop=0==this.data.scrollTop?-1:0,this.hideFilterMask(),this.renderCoupon();var t=["7155.11.14","7155.11.15","7155.11.16","7155.11.17"][o];s.default.addPtag(t)},renderCoupon:function(){var e=this,o=arguments.length>0&&void 0!==arguments[0]?arguments[0]:1,n=this.renderList,r=this.couponList,a=this.currentPage,i=this.couponPage,s=this.pageCount,c=this.couponLoading,d=this.noMorePage;if(!t.default.isXCX){n[a]=this.findCountDownCoupon(n[a],a),this.$set(r,a,n[a]);var u=n[a].length;return 0==a&&(u=n[a].filter(function(e){return e.isFilterShow}).length),this.$set(this.filterLength,a,u),c[a]=!1,void(d[a]=!0)}c[a]=!0,i[a]+=o;var h=i[a]*s,l=[];l=0==a?n[a].filter(function(e){return e.isFilterShow}).slice(0,h):n[a].slice(0,h),l=this.findCountDownCoupon(l,a),this.$set(this.couponList,a,l),this.$set(this.filterLength,a,l.length),this.$nextTick().then(function(){e.$set(e.couponLoading,a,!1)}),l.length<h&&this.$set(this.noMorePage,a,!0)},findCountDownCoupon:function(e,o){var t=this;if(this.$clearInterval(u),o>1)return e;var n=[],a=(new Date).getTime()+this.differenceTime;return e.forEach(function(e,o){e.endTime-a<2592e5&&"countdown"===(e=r.updateAlmostTimeoutCouponInfo(e,t.differenceTime)).timeoutStatus&&n.push(o)}),(h=n).length>0&&this.createCouponInterval(),e},createCouponInterval:function(){this.$clearInterval(u),0===h.length||this.currentPage>2||(u=this.$setInterval(this.updateNeedCountdownCoupon.bind(this),6e4))},updateNeedCountdownCoupon:function(){var e=this,o=arguments.length>0&&void 0!==arguments[0]&&arguments[0];if(o&&this.$clearInterval(u),!o||!(0===h.length||this.currentPage>2)){var t=[];h.forEach(function(o){if(e.couponList[e.currentPage].length>o){var n=e.couponList[e.currentPage][o],a=r.updateAlmostTimeoutCouponInfo(n,e.differenceTime);e.$set(e.couponList[e.currentPage],o,a),"countdown"===a.timeoutStatus&&t.push(o)}}),h=t,console.log("要倒计时的数组",h),o&&h.length>0?u=this.$setInterval(this.updateNeedCountdownCoupon.bind(this),6e4):!o&&h.length<=0&&this.$clearInterval(u)}},clearcountDownIndexList:function(){h=[]},queryAuthName:function(){var e=this.env;if("jdwxapp"==e||"jxwxapp"==e||"weixin"==e||"qq"==e){var o=this,a=r.getNowUrl();if(!a)return console.error("queryAuthName：no rurl");var i=t.default.isXCX?533:512;n.authBrigde(a,i).then(function(e){e&&e.retcode>=0&&(o.accountInfo.authNameCode=e&&e.retcode,o.accountInfo.redirect=e&&e.redirect)}).catch(function(e){console.error("authBrigde error:",e)})}},selectFilter:function(e){var o=e.typeIncludeList,t=e.useableStatus,n=e.sortKey;"manage"==this.mode&&(this.isSelectAll=!1,this.changeSelectCoupon()),this.renderList[0].forEach(function(e){e.isFilterShow=(0==o.length||o.indexOf(e.couponTypeNum)>=0)&&(0==t||t==e.useableCouponStatus)}),"asc"==n?this.renderList[0].sort(function(e,o){var t=e.discount-o.discount;return 0==t&&(t=e.useableCouponStatus-o.useableCouponStatus),t}):"desc"==n?this.renderList[0].sort(function(e,o){var t=o.discount-e.discount;return 0==t&&(t=e.useableCouponStatus-o.useableCouponStatus),t}):this.renderList[0].sort(function(e,o){return e.useableCouponStatus-o.useableCouponStatus}),this.maskToggle=!1,this.$set(this.couponPage,0,0),this.scrollTop=0==this.data.scrollTop?-1:0,this.noMorePage.splice(0,4,!1,!1,!1,!1),this.renderCoupon(),s.default.addPtag("7155.11.13")},toggleDetailInfo:function(e){var o=e.tabIndex,n=e.index,r=-1==o?this.bjxfqList[n]:this.couponList[o][n];t.default.isXCX&&"finish"!==r.timeoutStatus&&this.isShowWxcard&&(0==r.tabIndex||1==r.tabIndex||-1==r.tabIndex)&&r.isShowAddWxCardBtn&&1!=r.wxadd&&!r.createWxSjqCardAStatus&&this.addToWxCardXCX(o,n),r.isShowMore=!r.isShowMore},toggleDeleteBtn:function(e){var o=e.tabIndex,t=e.index,n=e.toggle,r=-1==o?this.bjxfqList[t]:this.couponList[o][t];r.isShowDeleteBtn=n,r.isShowDeleteAnimate=!0},deleteCoupon:function(e){var o=this,t=e.tabIndex,r=e.index,a=-1==t?o.bjxfqList[r]:o.couponList[t][r];console.log(this.renderList),o.modal.show({showClose:!0,icon:"icon_warn",content:"您确定要删除该券？",sub:"删除后的优惠券可在电脑端  【我的优惠券-回收站优惠券】中还原",btns:[{name:"取消",type:"noborder"},{name:"删除",type:"noborder",color:"red",cb:function(){o.lock.deleteCoupon||(s.default.addPtag("7155.11.13"),o.lock.deleteCoupon=!0,o.isLoading=!0,(0,d.draCustomInitReport)({opId:4}),n.delCoupon(a.couponid+","+a.coupontype+","+a.couponStyle).then(function(e){if(o.lock.deleteCoupon=!1,o.isLoading=!1,0==e.retcode){if(i.show({icon:i.ICON.SUCCESS,content:"删除成功"}),-1==t){var n=o.bjxfqList.findIndex(function(e){return e.couponid==a.couponid});o.bjxfqList.splice(n,1)}else{var r=o.renderList[t].findIndex(function(e){return e.couponid==a.couponid});o.renderList[t].splice(r,1)}var s=-1==t?0:t;if(o.$set(o.couponLength,s,Math.max(0,o.couponLength[s]-1)),a.canBeShare){var c=0==t||-1==t?1:0,u=o.renderList[c].findIndex(function(e){return e.couponid==a.couponid});if(u>=0&&o.renderList[c].splice(u,1),1==t){var h=o.bjxfqList.findIndex(function(e){return e.couponid==a.couponid});h>=0&&o.bjxfqList.splice(h,1)}o.$set(o.couponLength,c,Math.max(0,o.couponLength[c]-1))}o.renderCoupon(0)}else{try{(0,d.draCustomErrorReport)({opId:4,code:e.code||"-1",subCode:e.retcode,httpCode:200,message:"删除优惠券业务失败。入参："+a.couponid+","+a.coupontype+","+a.couponStyle+"。error: "+e.retmsg})}catch(e){console.error("烛龙上报异常"+e)}i.show({icon:i.ICON.ERROR,content:e.retmsg||"删除失败，请稍后重试~"})}}).catch(function(e){var t=e.code,n=e.message,r=e.detail;try{(0,d.draCustomErrorReport)({opId:4,code:t||"-1",httpCode:r,message:"删除优惠券接口失败。入参："+a.couponid+","+a.coupontype+","+a.couponStyle+"。error: "+n})}catch(e){console.error("烛龙上报异常"+e)}o.lock.deleteCoupon=!1,o.isLoading=!1,console.error("delCoupon error: ",e)}))}}]})},addToWxCardXCX:function(e,o){var t=this,r=this,a=-1==e?this.bjxfqList[o]:this.couponList[e][o];return 1!=a.wxadd&&!r.lock.addWxCard&&(r.lock.addWxCard=!0,r.isLoading=!0,(0,d.draCustomInitReport)({opId:3}),void n.wxsjqaddcard(a).then(function(n){if(r.lock.addWxCard=!1,r.isLoading=!1,0==n.errcode){var i=n.data,s=i.out_request_no,c=i.stock_id,u=i.sign,h=i.send_coupon_merchant;t.$set(t.couponList[e],o,Object.assign(a,{send_coupon_params:[{out_request_no:s,stock_id:c}],sign:u,send_coupon_merchant:h,createWxSjqCardAStatus:"loading"})),t.$setTimeout(function(){var o=-1;t.couponList[e].forEach(function(e,t){e.couponid==a.couponid&&(o=t)}),a.createWxSjqCardAStatus="done",o>=0&&t.$set(t.couponList[e],o,a)},5e3)}else{try{(0,d.draCustomErrorReport)({opId:4,code:n.code||"-1",subCode:n.errcode,httpCode:200,message:"创建卡包业务失败。入参："+a.couponid+","+a.coupontype+","+a.couponStyle+"。error: "+n.errmsg})}catch(e){console.error("烛龙上报异常"+e)}t.$set(t.couponList[e],o,Object.assign(a,{isShowAddWxCardBtn:!1}))}}).catch(function(n){var i=n.code,s=n.message,c=n.detail;try{(0,d.draCustomErrorReport)({opId:3,code:i||"-1",httpCode:c,message:"创建卡包失败。入参："+JSON.stringify(a)+"。error: "+s})}catch(e){console.error("烛龙上报异常"+e)}r.lock.addWxCard=!1,r.isLoading=!1,console.error("addToWxCardXCX error:",n),t.$set(t.couponList[e],o,Object.assign(a,{isShowAddWxCardBtn:!1}))}))},upWxSjqCardAddSucc:function(e){if(e&&e.detail&&"OK"==e.detail.errcode&&e.detail.send_coupon_result&&e.detail.send_coupon_result[0]&&("SUCCESS"==e.detail.send_coupon_result[0].code||"DUPREQUEST"==e.detail.send_coupon_result[0].code)){var o=e.target.dataset,t=o.tabIndex,r=o.index,a=-1==t?this.bjxfqList[r]:this.couponList[t][r];"SUCCESS"==e.detail.send_coupon_result[0].code?n.upWxSjqCardAddSucc({couponid:a.couponid,endtime:Math.round(a.endTime/1e3),batchid:a.batchid,wxcoupon_code:e.detail.send_coupon_result[0].coupon_code,stock_id:e.detail.send_coupon_result[0].stock_id,mchId:a.send_coupon_merchant}):this.modal.show({content:"该券您已经添加到卡券了~"}),this.$set(this.couponList[t],r,Object.assign(a,{wxadd:1}))}else this.modal.show({content:"添加失败，请稍后重试!"})},exchangePzCoupon:function(e){var o="https://h5.m.jd.com/babelDiy/Zeus/482bLtFaAzm9J1bgMig7JSfd8vPc/index.html#/list?couponId="+e.couponid+"&batchId="+e.batchid;t.default.isXCX?(getApp().isCouponListNeedRefresh=!0,this.$goto("/pages/h5/index",{url:o})):location.href=t.default.JD.url.getPageUrl(o)},createShare:function(e){var o=this,t=e.tabIndex,n=e.index,r=-1==t?this.data.bjxfqList[n]:this.data.couponList[t][n];if(1==o.accountInfo.curPinType||2==o.accountInfo.authNameCode||4==o.accountInfo.authNameCode){var a=0;return 3==o.accountInfo.opt&&(a=1),o.showBindDia(a),!1}if(0==o.accountInfo.authNameCode&&o.accountInfo.redirect)return o.showAuthNameDia(),!1;o.modal.show({showClose:!0,icon:o.modal.ICON_WARN,content:"发起赠送后，该券将暂不可用，您可在“已使用”栏下查看赠送或撤回赠送。若在24小时内无人领取或撤回赠送，该券可重新使用",btns:[{name:"去赠送",color:"#e93b3d",cb:function(){o.createShareFn(r)}},{name:"取消",cb:function(){}}],closeCb:function(){}})},showBindDia:function(e){var o=this,t="您好，补全账号信息并完成实名认证后，即可赠送优惠券",n="去补全账号信息";1==e&&(t="您目前登录的是临时账号，转移优惠券等资产到您的正式账号后即可赠送优惠券",n="去转移资产"),o.modal.show({showClose:!0,icon:o.modal.ICON_WARN,content:t,btns:[{name:n,color:"#e93b3d",cb:function(){o.gotoBind()}},{name:"取消",cb:function(){}}]}),s.default.addPtag("7155.11.27")},showAuthNameDia:function(){var e=this;this.modal.show({showClose:!0,icon:e.modal.ICON_WARN,content:"您好，实名认证后即可赠送优惠券",btns:[{name:"去实名",color:"#e93b3d",cb:function(){e.gotoAuthName()}},{name:"取消",cb:function(){}}]}),s.default.addPtag("7155.11.28")},createShareFn:function(e){var o=this;if(o.lock.createShare)return!1;s.default.addPtag("7155.11.12"),o.lock.createShare=!0,o.isLoading=!0,n.createShareUrl({couponid:e.couponid,batchid:e.batchid,discount:e.discount,quota:e.quota}).then(function(t){if(o.lock.createShare=!1,o.isLoading=!1,0==t.errorCode&&t.shareInfo&&t.shareInfo.shareResult){var n=t.shareInfo.shareResult.shareid,r=t.shareInfo.shareResult.link;o.gotoSharePage({couponid:e.couponid,shareid:n,h5shareLink:r}),o.loadData()}else 9002==t.errorCode?o.modal.show({content:"参与赠送的人有点多，先去逛逛吧~"}):9008==t.errorCode?o.showAuthNameDia():9009==t.errorCode?o.showBindDia(0):9011==t.errorCode?o.modal.show({content:"赠送次数已超过上限，明天再来吧~"}):o.modal.show({content:"赠送的人有点多，请稍后再试~"})}).catch(function(e){console.error("createShareUrl error:",e)})},recallShare:function(e){var o=this,t=e.tabIndex,r=e.index,a=-1==t?this.data.bjxfqList[r]:this.data.couponList[t][r],s=this.env;if("jdwxapp"!=s&&"jxwxapp"!=s&&"weixin"!=s&&"qq"!=s)return this.modal.show({content:"请在微信小程序撤销优惠券的赠送"});n.cancelCouponShare({couponid:a.couponid,batchid:a.batchid,discount:a.discount,quota:a.quota}).then(function(e){0==e.errorCode?(i.show({icon:i.ICON.SUCCESS,content:"撤销成功"}),o.loadData({currentPage:0})):9013==e.errorCode?(i.show({icon:i.ICON.WARNING,content:"撤销失败，券被好友领走了"}),o.loadData({currentPage:0})):(o.loadData({currentPage:0}),i.show({icon:i.ICON.ERROR,content:"抱歉，撤销失败，请稍后重试"}))}).catch(function(e){console.error("cancelCouponShare error:",e)})},continueToShare:function(e){var o=this,t=e.tabIndex,r=e.index,a=-1==t?this.data.bjxfqList[r]:this.data.couponList[t][r];n.queryQuanShare(a).then(function(e){0==e.errorCode&&e.shareInfo.shareInfo&&e.shareInfo.shareInfo.shareid?o.gotoSharePage({couponid:a.couponid,shareid:e.shareInfo.shareInfo.shareid,h5shareLink:e.shareInfo.shareInfo.link}):i.show({content:"分享失败，请稍后重试~",duration:3e3})}).catch(function(e){console.error("queryQuanShare error:",e)})},gotoSharePage:function(e){var o=this.env,n=e.couponid,r=e.shareid,a=e.h5shareLink;"jdwxapp"==o||"jxwxapp"==o?(getApp().isCouponListNeedRefresh=!0,this.$goto("/pages/my_pages/coupon_share/coupon_share?couponid="+n+"&shareid="+r)):"weixin"==o||"qq"==o?(this.freshFlag=!0,location.href=t.default.JD.url.getPageUrl(a)):this.modal.show({content:"请在微信小程序进行优惠券的赠送"})},getNavInfo:function(e){this.navHeight=e.detail.navHeight,this.isSupportNav=e.detail.isSupportNav},toggleMask:function(e){this.maskToggle=e.maskToggle,this.setData({maskToggle:e.maskToggle})}}}};
},{isPage:false,isComponent:false,currentFile:'pages/my_pages/coupon_jd/store.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/my_pages/coupon_share/common.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function t(t){if(t&&t.__esModule)return t;var e={};if(null!=t)for(var n in t)Object.prototype.hasOwnProperty.call(t,n)&&(e[n]=t[n]);return e.default=t,e}Object.defineProperty(exports,"__esModule",{value:!0}),exports.getRandomItem=exports.verifyAuthUser=exports.queryBindStatus=exports.SHARE_TEXT=exports.TRANFER_ROLE=void 0;var e=t(require("./userData.js")),n=function(t){return t&&t.__esModule?t:{default:t}}(require("../../../libs/promise.min")),r=t(require("modal/modal")),o={title:"赠送转让规则",tip:["1.1、谁可以赠送优惠券？","转赠人在赠送优惠券前需要通过绑定正式京东账号并开通实名认证，好友是否可以领取优惠券以好友领取时的系统提示为准。","您可在【我的京东-账号管理】中绑定正式京东账号并进行实名认证。","　","1.2、我要怎么赠送优惠券？","您可以在优惠券列表或详情页点击“赠送好友”按钮，发起赠送功能。当您确认这张优惠券要赠送给您的好友时，这张优惠券会被置于赠送中状态，赠送中状态的优惠券不可被使用，赠送中的优惠券在赠送转让列表中展示，在您的好友领取之前，您可以选择撤回赠送或赠送给其他好友。","当您的优惠券被好友接受领取，这张优惠券会置于已赠送状态，已赠送的优惠券不可被您使用，且不可被您撤回，已赠送的优惠券在赠送转让列表中展示。","当您选择将优惠券转赠，但是您的好友在24小时内未领取，优惠券会自动退回您的账户且您可继续使用。优惠券将在待使用列表中展示；如果24小时内优惠券过期且好友未领取，则此优惠券会自动退回您的账户，在已过期列表中展示，不可使用。","　","1.3、哪些券可以赠送？","优惠券列表中有“可赠送”标签的优惠券才可赠送给朋友，具体内容以我的优惠券券面展示标记为准。"],btns:[{name:"确定",color:"#e93b3d"}]},u=["朋友，我熬夜抢的优惠券，送给你啦！","朋友，给你奉上我的优惠好券，不要错过哦！"];exports.TRANFER_ROLE=o,exports.SHARE_TEXT=u,exports.queryBindStatus=function(){var t=this,o=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",u=this.data.bindStatus;return new n.default(function(n,a){u?n(u):e.queryBindStatus(o).then(function(e){t.setData({bindStatus:e}),n(e)}).catch(function(t){r.show({content:t||"请求用户账户信息出错，请重试",btns:[{name:"重试",color:"#e93b3d",cb:function(){this.queryBindStatus(o)}},{name:"取消"}]})})})},exports.verifyAuthUser=function(){var t=this,o=this.data.realNameInfo;return new n.default(function(n,u){o?n(o):e.verifyAuthUser().then(function(e){t.setData({realNameInfo:e}),n(e)}).catch(function(t){r.show({content:t||"实名认证查询出错，请重试",btns:[{name:"重试",color:"#e93b3d",cb:function(){this.verifyAuthUser()}},{name:"取消"}]})})})},exports.getRandomItem=function(t){return t&&t.length?t[Math.ceil(Math.random()*t.length)-1]:null};
},{isPage:false,isComponent:false,currentFile:'pages/my_pages/coupon_share/common.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/my_pages/coupon_share/couponData.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){if(e&&e.__esModule)return e;var o={};if(null!=e)for(var n in e)Object.prototype.hasOwnProperty.call(e,n)&&(o[n]=e[n]);return o.default=e,o}function o(e){if(Array.isArray(e)){for(var o=0,n=Array(e.length);o<e.length;o++)n[o]=e[o];return n}return Array.from(e)}function n(e,o,n,t){return new d.default(function(r,u){h.coupongoods(e,o,n,function(e,o){null==e?r(o):u(e)},t)})}function t(e,o){return new d.default(function(n,r){p.getLoginPromise().then(function(){(0,l.request)({url:"https://wq.jd.com/activeapi/queryjdcouponshareinfo",data:{couponid:e.couponid||""}}).then(function(u){var i=u.body;0==i.errorCode?n(i):2==i.errorCode?p.doLogin().then(function(){t(e,o).then(function(e){n(e)}).catch(function(e){r(e||"查询优惠券分享信息失败，请重试")})}).catch(function(e,o){r(o||"登录出错，请稍后再试")}):r(i.errMsg||"查询优惠券分享信息失败，请重试")}).catch(function(e){r(e.errMsg||"网络请求失败，请稍后再试")})}).catch(function(e,o){r(o||"登录出错，请稍后再试")})})}function r(e,o){return new d.default(function(n,t){p.getLoginPromise().then(function(){(0,l.request)({url:"https://wq.jd.com/activeapi/queryjdcouponshareinfov2",data:{couponid:e.couponid||"",cdkey:e.cdkey||"",shareid:e.shareid||""}}).then(function(u){var i=u.body;0==i.errorCode?(n(i),f.umpBiz({bizid:"636",operation:"10",result:"0",message:"ret: suc"})):2==i.errorCode?p.doLogin().then(function(){r(e,o).then(function(e){n(e)}).catch(function(e){t(e.errMsg||"网络请求失败，请稍后再试")})}).catch(function(e,o){t(o||"登录出错，请稍后再试")}):(t({errMsg:i.errMsg||"查询优惠券分享信息失败，请重试",errorCode:i.errorCode}),f.umpBiz({bizid:"636",operation:"10",result:"1",message:"ret:"+i.errorCode}))}).catch(function(e){t(e.errMsg||"网络请求失败，请稍后再试"),f.umpBiz({bizid:"636",operation:"10",result:"1",message:"fail:"+e.errMsg})})}).catch(function(e,o){t(o||"登录出错，请稍后再试")})})}function u(e){return new d.default(function(o,n){p.getLoginPromise().then(function(){(0,l.request)({url:"https://wq.jd.com/activeapi/createjdcouponsharev2",data:{couponid:e.couponid||"",batchid:e.batchid||"",discount:e.discount||"",quota:e.quota||"",cdkey:e.cdkey||"",envflag:e.envflag||0}}).then(function(t){var r=t.body;0==r.errorCode?(o(r),f.umpBiz({bizid:"636",operation:"6",result:"0",message:"ret: suc"})):2==r.errorCode?p.doLogin().then(function(){u(e).then(function(e){o(e)}).catch(function(e){n(e.errMsg||"网络请求失败，请稍后再试")})}).catch(function(e,o){n(o||"登录出错，请稍后再试")}):(n({errMsg:r.errMsg||"赠送券的人有点多，请稍后再试",errorCode:r.errorCode}),f.umpBiz({bizid:"636",operation:"6",result:"1",message:"ret:"+r.errorCode}))}).catch(function(e){n(e.errMsg||"网络请求失败，请稍后再试"),f.umpBiz({bizid:"636",operation:"6",result:"1",message:"fail:"+e.errMsg})})}).catch(function(e,o){n(o||"登录出错，请稍后再试")})})}function i(e){return new d.default(function(o,n){p.getLoginPromise().then(function(){(0,l.request)({url:"https://wq.jd.com/activeapi/canceljdcouponsharev2",data:{couponid:e.couponid||"",batchid:e.batchid||"",discount:e.discount||"",quota:e.quota||""}}).then(function(t){var r=t.body;0==r.errorCode?(o(r),f.umpBiz({bizid:"636",operation:"7",result:"0",message:"ret: suc"})):2==r.errorCode?p.doLogin().then(function(){i(e).then(function(e){o(e)}).catch(function(e){n(e.errMsg||"网络请求失败，请稍后再试")})}).catch(function(e,o){n(o||"登录出错，请稍后再试")}):(n({errMsg:r.errMsg||"取消优惠券分享失败，请重试",errorCode:r.errorCode}),f.umpBiz({bizid:"636",operation:"7",result:"1",message:"ret:"+r.errorCode}))}).catch(function(e){n(e.errMsg||"网络请求失败，请稍后再试"),f.umpBiz({bizid:"636",operation:"7",result:"1",message:"fail:"+e.errMsg})})}).catch(function(e,o){n(o||"登录出错，请稍后再试")})})}function c(e){return new d.default(function(o,n){p.getLoginPromise().then(function(){(0,l.request)({url:"https://wq.jd.com/activeapi/receivejdcouponsharev2",data:{couponid:e.couponid||"",shareid:e.shareid||""}}).then(function(t){var r=t.body;0==r.errorCode?(o(r),f.umpBiz({bizid:"636",operation:"8",result:"0",message:"ret: suc"})):2==r.errorCode?p.doLogin().then(function(){c(e).then(function(e){o(e)}).catch(function(e){n(e.errMsg||"网络请求失败，请稍后再试")})}).catch(function(e,o){n(o||"登录出错，请稍后再试")}):(n({errMsg:r.errMsg||"接受优惠券分享失败，请重试",errorCode:r.errorCode}),f.umpBiz({bizid:"636",operation:"8",result:"1",message:"ret:"+r.errorCode}))}).catch(function(e){n(e.errMsg||"网络请求失败，请稍后再试"),f.umpBiz({bizid:"636",operation:"8",result:"1",message:"fail:"+e.errMsg})})}).catch(function(e,o){n(o||"登录出错，请稍后再试")})})}function a(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date,o=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"YYYY-MM-DD HH:mm:ss",n={YYYY:e.getFullYear(),MM:("0"+(e.getMonth()+1)).slice(-2),DD:("0"+e.getDate()).slice(-2),HH:("0"+e.getHours()).slice(-2),mm:("0"+e.getMinutes()).slice(-2),ss:("0"+e.getSeconds()).slice(-2),w:["日","一","二","三","四","五","六"][e.getDay()],YY:(""+e.getFullYear()).slice(-2),M:e.getMonth()+1,D:e.getDate(),H:e.getHours(),m:e.getMinutes(),s:e.getSeconds()};return Object.keys(n).forEach(function(e){o=o.replace(e,n[e])}),o}function s(e,o){if(null==o||o<1)return[];for(var n=[],t=0,r=e.length;t<r;)n.push(Array.prototype.slice.call(e,t,t+=o));return n}Object.defineProperty(exports,"__esModule",{value:!0}),exports.handleCoupon=exports.formatDate=exports.getExpiringGood=exports.receiveCouponShare=exports.cancelCouponShare=exports.createShareUrl=exports.queryQuanSharev2=exports.queryQuanShare=exports.handleSocialCoupons=exports.couponsFilter=void 0;var p=e(require("../../../common/login/login.js")),l=require("../coupon_share/request"),d=function(e){return e&&e.__esModule?e:{default:e}}(require("../../../libs/promise.min")),f=e(require("../../../common/fe_report/usability.js")),h=e(require("../../../models/coupon/coupon_model")),m="pingou"==getApp().wxAppName;exports.couponsFilter=function(e){var o=[];return!(e instanceof Array)&&(e=[]),e.forEach(function(e){var n=e.coupontype,t=e.couponStyle;e.isFunCoupon=!1,e.extInfo&&e.extInfo.user_label&&104==e.extInfo.user_label&&(e.isFunCoupon=!0),e.isFamilyCoupon=!1,e.extInfo&&e.extInfo.user_label&&105==e.extInfo.user_label&&!m&&(e.isFamilyCoupon=!0),e.showQuotaArea=!0,e.isPinGouDiscount=!1,e.isNewPingou=!1,e.extInfo&&"[25]"==e.extInfo.limit_organization&&(e.isNewPingou=!0),e.extInfo&&e.extInfo.limit_organization&&"[9]"==e.extInfo.limit_organization?(e.couponTypeNum=6,2==n&&2==t?e.showQuotaArea=!1:0==n&&0==t&&(e.showQuotaArea=!1),3==t&&1==n&&(e.isPinGouDiscount=!0)):0==t&&1==n?e.couponTypeNum=1:3==t&&1==n?e.couponTypeNum=2:0==t&&0==n?(e.couponTypeNum=3,e.showQuotaArea=!1):2==t&&2==n?(e.couponTypeNum=4,e.showQuotaArea=!1):10==t&&10==n?e.couponTypeNum=5:12!=t||300!=n&&301!=n?e.couponTypeNum=12==t&&302==n?8:10==t&&(401==n||402==n)||22==t&&(800==n||801==n)?9:10==t&&403==n||22==t&&802==n?10:28==t?15:0:(e.couponTypeNum=7,300==n&&(e.showQuotaArea=!1)),m?["1","2","3","4","5","6","9","10","15"].indexOf(""+e.couponTypeNum)>=0&&o.push(e):["1","2","3","4","5","6","7","8","9","10","15"].indexOf(""+e.couponTypeNum)>=0&&o.push(e)}),o},exports.handleSocialCoupons=function(e){var n={2:[],10:[],11:[],12:[],13:[],14:[],15:[]},t={10:{conerStyle:"col_yellow",conerStr:"赠送中"},11:{conerStyle:"col_yellow",conerStr:"共享中"},12:{conerStyle:"col_yellow",conerStr:"转让中"},13:{conerStyle:"col_grey",conerStr:"已赠送"},14:{conerStyle:"col_grey",conerStr:"已共享"},15:{conerStyle:"col_grey",conerStr:"已转让"}};return e.forEach(function(e){t[e.state]&&(e.conerStyle=t[e.state].conerStyle,e.conerStr=t[e.state].conerStr,10!=e.state&&11!=e.state&&12!=e.state||(e.disabled=!1)),n[e.state].push(e)}),n[2].sort(function(e,o){return o.createTime-e.createTime}),n[10].sort(function(e,o){var n=parseFloat(e.operateTime);return parseFloat(o.operateTime)-n}),n[13].sort(function(e,o){var n=parseFloat(e.completeTime);return parseFloat(o.completeTime)-n}),[11,12,14,15].forEach(function(e){n[e].sort(function(e,o){var n=parseFloat(e.createTime);return parseFloat(o.createTime)-n})}),[].concat(o(n[2]),o(n[10]),o(n[12]),o(n[11]),o(n[13]),o(n[15]),o(n[14]))},exports.queryQuanShare=t,exports.queryQuanSharev2=r,exports.createShareUrl=u,exports.cancelCouponShare=i,exports.receiveCouponShare=c,exports.getExpiringGood=function(e,o,t,r){return new d.default(function(u,i){n(e,o,t,r).then(function(e){var o=e.splice(0,9),n={};o.forEach(function(e){var o=e.price.toString()||"";e.priceFormat=o.split(".")}),n.goodsNoWrap=o.slice(0,7),n.goods=s(o,3),n.isGoodsLoaded=!0,n.isGoodsError=!1,u(n)}).catch(function(e){i(e)})})},exports.formatDate=a,exports.handleCoupon=function(e){var o={0:"jing",1:"dong",2:"yun",10:"yun",300:"own",301:"own",302:"own"};([2,10].indexOf(e.couponTypeNum)>-1||e.isPinGouDiscount)&&e.discountInfo.info.sort(function(e,o){var n=parseFloat(e.discountRate),t=parseFloat(o.discountRate);return n>t?-1:n==t?0:1}),e.coupontypeStr="",o[e.coupontype]&&(e.coupontypeStr=o[e.coupontype]),9!=e.couponTypeNum&&10!=e.couponTypeNum&&15!=e.couponTypeNum||(e.coupontypeStr="dong"),e.disabled=!0,e.conerStyle="",e.conerStr="",e.isShowGoods=!1,e.isShowDeleteBtn=!1,e.isShowUseBtn=!0,e.isShowDeleteAnimate=!1,e.isShowOperaPanel=!0,e.tabIndex=0,e.isFullPlayform=!0,e.discountInfo.high*=1;var n=[];e.platFormInfo.indexOf("全平台")>-1?n.push("全平台"):(e.platFormInfo&&n.push("限平台("+e.platFormInfo+")"),e.isFullPlayform=!1),2!=e.coupontype&&2==e.isOverlay&&n.push("可叠加"),2==e.areaType&&e.areaDesc&&n.push("限区域"),e.attrTags=n,console.log("coupon",e);var t="";211==e.extInfo.business_label||212==e.extInfo.business_label?t="京享礼金券":1==e.couponTypeNum||2==e.couponTypeNum?(t="东券",e.shopId>0&&(t="店铺"+t)):3==e.couponTypeNum?(t="京券",e.shopId>0&&(t="店铺"+t)):4==e.couponTypeNum?t="运费券":5==e.couponTypeNum?t="快递券":6==e.couponTypeNum?t=1==e.coupontype&&0==e.couponStyle?"东券":0==e.coupontype&&0==e.couponStyle?"京券":3==e.couponStyle&&1==e.coupontype?"东券":2==e.coupontype&&2==e.couponStyle?"拼购运费券":"东券":7==e.couponTypeNum||8==e.couponTypeNum?t="回收券":9==e.couponTypeNum||10==e.couponTypeNum?t="服务券":15==e.couponTypeNum&&(t="东券"),e.typeTag=t,e.beginTime=parseInt(e.beginTime),e.endTime=parseInt(e.endTime),e.createTime=parseInt(e.createTime);var r="YYYY.MM.DD";return 2==e.hourCoupon&&(r="YYYY.MM.DD HH:mm:ss"),e.rangeDate=a(new Date(e.beginTime),r)+"-"+a(new Date(e.endTime),r),e.quota=parseFloat(e.quota),e.discount=parseFloat(e.discount),e};
},{isPage:false,isComponent:false,currentFile:'pages/my_pages/coupon_share/couponData.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/my_pages/coupon_share/grayscale/const.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var e="develop"===(getApp()&&getApp().env)?"https://beta-api.m.jd.com/client.action":"https://api.m.jd.com/client.action";exports.baseApi=e;exports.URL_MAP={"/activeapi/createjdcouponsharev2":{functionId:"createJdCouponShareApplet",url:"/myCoupon/createJdCouponShare"},"/activeapi/canceljdcouponsharev2":{functionId:"cancelJdCouponShareApplet",url:"/myCoupon/cancelJdCouponShare"},"/activeapi/queryjdcouponshareinfov2":{functionId:"queryJdCouponShareInfoApplet",url:"/myCoupon/queryJdCouponShareInfo"},"/activeapi/receivejdcouponsharev2":{functionId:"receiveJdCouponShareApplet",url:"/myCoupon/receiveJdCouponShare"},"/vipplus/LoginBrigdeAuthName":{functionId:"wx_couponBrigdeAuthName"}};
},{isPage:false,isComponent:false,currentFile:'pages/my_pages/coupon_share/grayscale/const.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/my_pages/coupon_share/modal/modal.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function t(t){return"string"==typeof t?t.indexOf("<br>")>0?(t=t.split("<br>")).forEach(function(t){t.trim()}):t=[t.trim()]:"[object Array]"!=Object.prototype.toString.call(t)&&(t=[t]),t}Object.defineProperty(exports,"__esModule",{value:!0}),exports.show=function(){var e=this,o=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},n={showMask:!0,showClose:!1,btns:[{name:"确定",color:"#e93b3d"},{name:"取消"}]};o.tip&&(o.tip=t(o.tip)),o.content&&(o.content=t(o.content));var a=Object.assign({},n,o),i=getCurrentPages();this.page=i[i.length-1],this.page.tapModalBtn=function(t){var o=t.currentTarget.dataset.index,n=!0;a.btns[o].cb&&"function"==typeof a.btns[o].cb&&(n=a.btns[o].cb.call(e.page)),void 0===n&&(n=!0),n&&e.hide()},this.page.tapModalAlert=function(){return!1},this.page.closeModalAlert=function(){"function"==typeof o.closeModalAlert&&o.closeModalAlert(),e.hide()},this.page.setData({modal:a,modalToggle:!0})},exports.hide=function(){this.page.setData({modal:{},modalToggle:!1})};exports.ICON_WAIT="icon_wait",exports.ICON_FAIL="icon_fail",exports.ICON_SUCCESS="icon_success",exports.ICON_WARN="icon_warn";
},{isPage:false,isComponent:false,currentFile:'pages/my_pages/coupon_share/modal/modal.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/my_pages/coupon_share/request.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){var t=Object.create(Object.getPrototypeOf(e));return Object.getOwnPropertyNames(e).forEach(function(o){var r=Object.getOwnPropertyDescriptor(e,o);Object.defineProperty(t,o,r)}),t}function t(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},o=arguments[1],r=e(t),n=r.url,d=/^(?:(?:http(?:s)?:)?\/\/)?([\w-]+(?:\.[\w-]+)+)/,a=n.replace(n.match(d)[0],"");if(s.URL_MAP[a]&&s.URL_MAP[a].functionId){var p=i({},r.data,{bizModelCode:"6",externalLoginType:f.default.isXCX?"1":"8",bizModeClientType:f.default.isXCX?"WxMiniProgram":"M",appId:f.default.isXCX?"wx91d27dbf599dff74":"m91d27dbf599dff74",token:f.default.isXCX?"1999de6cba778f25f29720b0bbf7ff8b":"3852b12f8c4d869b7ed3e2b3c68c9436",tenantCode:f.default.isXCX?"jgminise":"jgm",uuid:(0,u.checkVisitKey)()});r={url:s.baseApi,data:{functionId:s.URL_MAP[a].functionId,appid:f.default.isXCX?"jdmini-wx-search":"jd-cphdeveloper-m",body:JSON.stringify(p),loginType:f.default.isXCX?11:2,uuid:(0,u.checkVisitKey)()},channel:"http-direct",method:r.method}}return new Promise(function(e,t){return(0,c.request)(r,o).then(function(t){e(t)}).catch(function(e){console.log(e,"灰度外接口异常"),t(e)})})}function o(e,t,o){"function"==typeof t&&(o=t);var r={};return"object"===(void 0===t?"undefined":n(t))?Object.assign(r,{data:t},{url:e}):"string"==typeof e?Object.assign(r,{url:e}):Object.assign(r,e),{options:r,cb:o}}function r(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"GET";return function(r,n,i){var c=o(r,n,i),u=c.options,s=c.cb;return u.method=e,t(u,s)}}Object.defineProperty(exports,"__esModule",{value:!0}),exports.del=exports.put=exports.post=exports.get=exports.request=void 0;var n="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e},i=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var o=arguments[t];for(var r in o)Object.prototype.hasOwnProperty.call(o,r)&&(e[r]=o[r])}return e},c=require("../../../common/request/request"),u=require("../../../common/visitkey"),s=require("./grayscale/const"),f=function(e){return e&&e.__esModule?e:{default:e}}(require("../../../common/wxcontext"));t.get=r("GET"),t.post=r("POST"),t.put=r("PUT"),t.del=r("DELETE"),exports.request=t;exports.get=r("GET"),exports.post=r("POST"),exports.put=r("PUT"),exports.del=r("DELETE");
},{isPage:false,isComponent:false,currentFile:'pages/my_pages/coupon_share/request.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/my_pages/coupon_share/userData.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",n=getCurrentPages(),i=n[n.length-1];return new r.default(function(n,r){o.getLoginPromise().then(function(){(0,u.request)({url:"https://wq.jd.com/pinbind/getpinflw",data:{rurl:"/"+i.route,sceneid:t}}).then(function(u){var i=u.body;0==i.errcode?n(i):1001==i.errcode?o.doLogin().then(function(){e(t).then(function(e){n(e)}).catch(function(e){r(e.errMsg||"网络请求失败，请稍后再试")})}).catch(function(e,t){r(t||"登录出错，请稍后再试")}):r(i.errMsg||"查询用户账户状态失败，请重试")}).catch(function(e){r(e.errMsg||"网络请求失败，请稍后再试")})}).catch(function(e,t){r(t||"登录出错，请稍后再试")})})}function t(){return new r.default(function(e,n){o.getLoginPromise().then(function(){(0,u.request)({url:"https://wq.jd.com/vipplus/VerifyAuthUser"}).then(function(r){var u=r.body;13==u.retcode?o.doLogin().then(function(){t().then(function(t){e(t)}).catch(function(e){n(e.errMsg||"网络请求失败，请稍后再试")})}).catch(function(e,t){n(t||"登录出错，请稍后再试")}):e(u)}).catch(function(e){n(e.msg||"网络请求失败，请稍后再试")})}).catch(function(e,t){n(t||"登录出错，请稍后再试")})})}function n(e){var t=getCurrentPages(),u=t[t.length-1];return new r.default(function(t,r){o.getLoginPromise().then(function(){(0,i.request)({url:"https://wq.jd.com/vipplus/LoginBrigdeAuthName",data:{scene:"weixin",bussinessType:e||533,rurl:"/"+u.route}}).then(function(u){var i=u.body;0==i.retcode||45==i.retcode?t(i):13==i.retcode?o.doLogin().then(function(){n(e).then(function(e){t(e)}).catch(function(e){r(e.errMsg||"网络请求失败，请稍后再试")})}).catch(function(e,t){r(t||"登录出错，请稍后再试")}):r("活动太火爆了，请稍后再试~")}).catch(function(e){r(e.errMsg||"网络请求失败，请稍后再试")})}).catch(function(e,t){r(t||"登录出错，请稍后再试")})})}Object.defineProperty(exports,"__esModule",{value:!0}),exports.loginBrigdeAuthName=exports.verifyAuthUser=exports.queryBindStatus=void 0;var r=function(e){return e&&e.__esModule?e:{default:e}}(require("../../../libs/promise.min")),o=function(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var n in e)Object.prototype.hasOwnProperty.call(e,n)&&(t[n]=e[n]);return t.default=e,t}(require("../../../common/login/login.js")),u=require("../../../common/request/request.js"),i=require("./request");exports.queryBindStatus=e,exports.verifyAuthUser=t,exports.loginBrigdeAuthName=n;
},{isPage:false,isComponent:false,currentFile:'pages/my_pages/coupon_share/userData.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/my_pages/ecard/common/utils.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.addUrlParam=function(e,r){var t=e.split("#"),a=t[1];e=t[0];for(var p in r){var s=new RegExp("([?&])"+p+"=[^&]*(&|$)","i");s.test(e)?e=e.replace(s,"$1"+p+"="+r[p]+"$2"):e+=(e.indexOf("?")>-1?"&":"?")+p+"="+r[p]}return a&&(e=e+"#"+a),e=e.replace("http://","https://")};
},{isPage:false,isComponent:false,currentFile:'pages/my_pages/ecard/common/utils.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/my_pages/mid/components/bind-loading/page.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var e={properties:{show:{type:Boolean,default:!1}}};exports.default=e;
},{isPage:false,isComponent:false,currentFile:'pages/my_pages/mid/components/bind-loading/page.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/my_pages/mid/model.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.getAuthToken=exports.getLoginToken=void 0;var e=require("./utils"),o=function(e){return e&&e.__esModule?e:{default:e}}(require("../../../libs/promise.min")),n=require("../../../common/request/request");exports.getLoginToken=function(t){return new o.default(function(o){(0,n.post)({data:t,url:"https://wq.jd.com/mlogin/wxapp/WxAppRiskJmpBack"}).then(function(n){var i=(n||{}).body,r=void 0===i?{}:i;if(0==r.retCode){var u=r.info,p=void 0===u?{}:u;p.pin&&p.wid&&p.skey&&p.maxAge?o({data:{ou:p.ou,pin:p.pin,wid:p.wid,skey:p.skey,jdpin:p.pin,wq_uin:p.wid,wq_skey:p.skey,unionid:p.unionid,open_id:p.wxopenid,wq_unionid:p.unionid,pinStatus:p.pinStatus,wxapp_openid:p.openid},maxAge:isNaN(+p.maxAge)?7200:+p.maxAge}):(o("网络异常，请稍后再试 [70012]"),(0,e.umpLog)(1,998,t))}else{var a=+r.retCode||-7118;o("网络异常，请稍后再试 ["+a+"]"),(0,e.umpLog)(1,a,{code:a,parm:t,message:r.retMsg||""})}}).catch(function(n){o("网络异常，请稍后再试～ [70011]"),(0,e.umpLog)(1,989,{e:(0,e.getErrorMsg)(n),parm:t})})})},exports.getAuthToken=function(t){return new o.default(function(o){(0,n.get)({data:t,url:"https://wq.jd.com/pinbind/GetTokenForWxApp"}).then(function(n){var i=(n||{}).body,r=void 0===i?{}:i;if(0==r.retcode)r.token?o({token:r.token,action:isNaN(+r.action)?977:+r.action}):(o("网络异常，请稍后再试。 [80013]"),(0,e.umpLog)(3,8013,t));else{var u=+r.retcode||-80012;o("网络异常，请稍后再试。 ["+u+"]"),(0,e.umpLog)(3,u,{code:u,parm:t,message:r.retmsg||""})}}).catch(function(n){o("网络异常，请稍后再试！ [80011]"),(0,e.umpLog)(3,989,{e:(0,e.getErrorMsg)(n),parm:t})})})};
},{isPage:false,isComponent:false,currentFile:'pages/my_pages/mid/model.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/my_pages/mid/utils.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){var r="";try{r=JSON.stringify(e).replace(/,/g,";")}catch(e){}return r}function r(e,r){return Object.prototype.toString.call(e)==="[object "+r+"]"}Object.defineProperty(exports,"__esModule",{value:!0}),exports.umpError=exports.umpLog=exports.getErrorMsg=exports.jsonify=exports.isType=void 0;var o=require("../../../common/fe_report/drasdk");exports.isType=r,exports.jsonify=e,exports.getErrorMsg=function(e){return r(e,"Number")||r(e,"String")&&/^\d+$/g.test(e)?{code:e,message:e}:r(e,"Object")?{code:e.code||e.retcode||e.retCode||e.errcode||-100,message:e.message||e.retMsg||e.msg||e.errmsg||"未知错误"}:r(e,"Error")?{code:-101,message:e.message}:{code:-100,message:"未知系统异常"}},exports.umpLog=function(t,s,c){r(c,"Object")&&(c=e(c)),(0,o.draLog)(1,t,s,""+c)},exports.umpError=function(t,s){r(s,"Object")&&(s=e(s)),(0,o.draError)(t,""+s)};
},{isPage:false,isComponent:false,currentFile:'pages/my_pages/mid/utils.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/my_pages/models/account_data.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){return e&&e.__esModule?e:{default:e}}function n(e){if(e&&e.__esModule)return e;var n={};if(null!=e)for(var t in e)Object.prototype.hasOwnProperty.call(e,t)&&(n[t]=e[t]);return n.default=e,n}function t(e){return y.info("accountChange："),new m.default(function(n,o){p.getLoginPromise().then(function(r){g.request.get({url:"https://wq.jd.com/pinbind/switchAccount",data:{fromtype:X,sceneid:621194780,expectPin:f.base64encode(encodeURIComponent(e)),rurl:x,atk:9,flogin:1,flogin_chn:j,flogin_appid:v},ump:{bizId:"558",opId:"4",errBizId:"558",errOpId:"17",reportHook:function(e){return 0==e.retcode||13==e.retcode?{code:0}:{code:e.retcode,message:e.errmsg}}},dataType:h.default.isXCX?"":"jsonp"}).then(function(r){var i=r.body;r.header;13!=i.retcode?0==i.retcode?0==i.retcode&&(h.default.isXCX?(a(i),l.getUserInfo(function(e,t){0==e?(i.wq_skey&&h.default.isXCX&&l.updateUserData({pin:i.flogin_pin,wq_skey:i.wq_skey,pinId:i.flogin_pinId,pinsign:i.flogin_pinsign}),n(i)):n(i)})):n(i)):o({}):p.doLogin().then(function(){n(t(e))}).catch(function(e){o({})})}).catch(function(e){e.code,e.message;o({})})})})}function o(e){y.info("unbindtelandbind:begin");var n={fromtype:X,_t:Math.round(2147483647*Math.random()),flogin:1,flogin_chn:j,flogin_appid:v};return Object.assign(n,e),p.getLoginPromise().then(function(t){return new m.default(function(t,r){g.request.get({url:"https://wq.jd.com/pinbind/UnbindMobileAndReg",data:n,ump:{bizId:"601",opId:"19",errBizId:"601",errOpId:"20",reportHook:function(e){return 0==e.ret||13==e.ret||w[e.ret]?{code:0}:{code:e.ret,message:e.errmsg}}},dataType:h.default.isXCX?"":"jsonp"}).then(function(n){var i=n.body,d=(n.header,i);if(y.info("unbindtelandbind:success"+JSON.stringify(d)),13==d.ret)return p.doLogin().then(function(){t(o(e))}).catch(function(e,n){r({})}),!1;0==d.ret?(d.tips="解绑并重新关联成功了~",a(d),d.wq_skey&&h.default.isXCX&&l.updateUserData({pin:d.flogin_pin,wq_skey:d.wq_skey,pinId:d.flogin_pinId,pinsign:d.flogin_pinsign}),t(d)):(d.tips=w[d.ret]||"解绑并重新关联失败，请稍后再试",r(d))}).catch(function(e){e.code,e.message;y.info("unbindtelandbind:error"),r({})})})})}function r(e,n){y.info("getMsgCode:begin");var t={mobile:f.base64encode(encodeURIComponent(e)),sceneid:11110,_t:Math.random(),msgType:n};return p.getLoginPromise().then(function(o){return new m.default(function(o,i){g.request.get({url:"https://wq.jd.com/user/smsmsg/SendMobileMsg",data:t,ump:{bizId:"601",opId:"8",errBizId:"601",errOpId:"23",reportHook:function(e){return 0==e.retcode||13==e.retcode?{code:0}:{code:e.retcode,message:e.msg}}},dataType:h.default.isXCX?"":"jsonp"}).then(function(t){var d=t.body;t.header;if(y.info("getMsgCode:success"+JSON.stringify(d)),13==d.retcode)return p.doLogin().then(function(){o(r(e,n))}).catch(function(e,n){i({})}),!1;0==d.retcode?(d.tips="获取验证码成功了~",o(d)):i({})}).catch(function(e){e.code,e.message;y.info("getMsgCode:error"),i({})})})})}function i(){var e={_t:Math.random()};return p.getLoginPromise().then(function(n){return new m.default(function(n,t){g.request.get({url:"https://wq.jd.com/pinbind/GetPinState",data:e,ump:{bizId:"601",opId:"9",errBizId:"601",errOpId:"24",reportHook:function(e){return 0==e.ret||13==e.ret?{code:0}:{code:e.ret,message:e.msg}}},dataType:h.default.isXCX?"":"jsonp"}).then(function(e){var o=e.body;e.header;if(y.info("getPinstatus:success"+JSON.stringify(o)),13==o.ret)return p.doLogin().then(function(){n(i())}).catch(function(e,n){t({})}),!1;0==o.ret?(o.type=0==o.state||3==o.state?1:0,n(o)):t({})}).catch(function(e){y.info("getPinstatus:error"),t({ret:41==e?41:-1,msg:"获取失败，请稍候再试"})})})})}function d(){var e={source:5};return p.getLoginPromise().then(function(n){return new m.default(function(n,t){g.request.get({url:"https://wq.jd.com/user/info/PwdIsActive",data:e,ump:{bizId:"903",opId:"29",errBizId:"903",errOpId:"30",reportHook:function(e){return 0==e.retcode||13==e.retcode?{code:0}:{code:e.retcode,message:e.msg}}},dataType:h.default.isXCX?"":"jsonp"}).then(function(e){var o=e.body;e.header;0==o.retcode?n(o):13==o.retcode?p.doLogin().then(function(){n(d())}).catch(function(e){t({})}):n(o)}).catch(function(e){e.code,e.message;t({})})})})}function u(){var e={};return p.getLoginPromise().then(function(n){return new m.default(function(n,t){g.request.get({url:"https://wq.jd.com/vipplus/VerifyAuthUser",data:e,ump:{bizId:"903",opId:"31",errBizId:"903",errOpId:"32",reportHook:function(e){return 0==e.retcode||13==e.retcode?{code:0}:{code:e.retcode,message:e.msg}}},dataType:h.default.isXCX?"":"jsonp"}).then(function(e){var o=e.body;e.header;0==o.retcode?n(o):13==o.retcode?p.doLogin().then(function(){n(u())}).catch(function(e){t({})}):n(o)}).catch(function(e){e.code,e.message;t({})})})})}function c(e,n){var t={scene:"weixin",rurl:e||"/pages/my/index/index",bussinessType:n||538};return p.getLoginPromise().then(function(o){return new m.default(function(o,r){g.request.get({url:"https://wq.jd.com/vipplus/LoginBrigdeAuthName",data:t,ump:{bizId:"903",opId:"33",errBizId:"903",errOpId:"34",reportHook:function(e){return 0==e.retcode||13==e.retcode?{code:0}:{code:e.retcode,message:e.msg}}},dataType:h.default.isXCX?"":"jsonp"}).then(function(t){var i=t.body;t.header;0==i.retcode?o(i):13==i.retcode?p.doLogin().then(function(){o(c(e,n))}).catch(function(e){r({})}):o(i)}).catch(function(e){e.code,e.message;r({})})})})}function s(e){y.info("unbind:begin");var n={fromtype:X,_t:Math.round(2147483647*Math.random()),flogin:1,flogin_chn:j,flogin_appid:v},t={0:"解除关联成功",2:"操作过于频繁，请稍后再试",40:"密码错误",52:"密码过于简单，请重置密码",100:"解除关联，请稍后再试",71:"为了您的账号安全，30天内不可解除账号关联，如有疑问请致电京东客服（400-606-5500转7）。"};return Object.assign(n,e),p.getLoginPromise().then(function(o){return new m.default(function(o,r){g.request.get({url:"https://wq.jd.com/pinbind/unbind",data:n,ump:{bizId:"903",opId:"35",errBizId:"903",errOpId:"36",reportHook:function(e){return 0==e.retcode||13==e.retcode||w[e.retcode]?{code:0}:{code:e.retcode,message:e.errmsg}}},dataType:h.default.isXCX?"":"jsonp"}).then(function(n){var i=n.body,d=(n.header,i);if(y.info("unbind:success"+JSON.stringify(d)),13==d.retcode)return p.doLogin().then(function(){o(s(e))}).catch(function(e,n){r({})}),!1;0==d.retcode?(d.tips="解绑成功了~",a(d),d.wq_skey&&h.default.isXCX&&l.updateUserData({pin:d.flogin_pin,wq_skey:d.wq_skey,pinId:d.flogin_pinId,pinsign:d.flogin_pinsign}),o(d)):(d.tips=t[d.retcode]||"解绑失败了~",o(d))}).catch(function(e){e.code,e.message;y.info("unbind:error"),r({})})})})}function a(e){e.wq_skey&&(e.pin=e.flogin_pin,e.pinsign=e.flogin_pinsign,e.pinId=e.flogin_pinId,I.setCookie({data:{data:{value:e,maxAge:1800}}},!0))}Object.defineProperty(exports,"__esModule",{value:!0}),exports.unbind=exports.authBrigde=exports.judgePayPsw=exports.judgeAuth=exports.unbindtelandbind=exports.changeAccount=exports.judgeIsCalled=exports.GetRsaKeyModulus=exports.getPinStatus=exports.getMsgCode=exports.login=void 0;var p=n(require("../../../common/login/loginv1.js")),f=n(require("../../../common/base64/base64.js")),g=require("../../../common/request/request"),l=n(require("../../../common/userinfo_wqvue")),m=e(require("../../../libs/promise.min.js")),h=e(require("../../../common/wxcontext")),b=require("../../../common/logger.js"),I=n(require("../../../common/cookie-v2/cookie.js")),y=new b.Logger("accountData"),w={2:"您的操作过于频繁，请稍后再试",21:"验证码不正确或已过期",32:"您的京东账号绑定了其他微信账号，请解除关联后再与当前账号关联",100:"关联失败，请稍后再试",20:"验证码错误，请重新输入",40:"您输入的账号或密码错误，请重新输入",41:"该京东账号已在其他微信账号上登录，请退出后重新登录。",42:"您设置的手机已绑定其他京东帐号,请使用已有京东账号直接登录，或更换设置手机号码",43:"您的微信账号已关联其他京东账号，请解除关联后，再绑定当前京东账号",44:"企业账户、商家账户及特殊类型账户暂不支持绑定微信或手Q",50:"密码不符合规则，请重新设置，建议为6-20位字母和数字组合",51:"此手机无效，请重新输入",52:"您设置的密码过于简单，建议为6-20位字母和数字组合",53:"您的京东账号存在风险行为，请联系客服处理（400-606-5500转7)",70:"您的操作过于频繁，请五分钟后再试",90:"关联失败，请稍后再试",71:"30天内只可做一次解绑操作",2001:"您的账号因安全原因被暂时封锁，请将账号和联系方式发至shensu@jd.com，等候处理。"},_="weixin"==h.default.JD.device.scene?"wx":"sq",q="weixin"==h.default.JD.device.scene?"wxae3e8056daea8727":"100273020",x="",j="",v="",X="";if(h.default.isXCX){var C="function"==typeof getCurrentPages?getCurrentPages():[];x=C.length?C[C.length-1].route||C[C.length-1].__route__:"pages/index/index",j="wxapp",v=getApp().appId,X="x"}else x=location.href,j=_,v=q,X=_;exports.login=p,exports.getMsgCode=r,exports.getPinStatus=i,exports.GetRsaKeyModulus=function(){return new m.default(function(e,n){g.request.get({url:"https://wq.jd.com/pinbind/GetRsaKeyModulus",ump:{bizId:"601",opId:"1",errBizId:"601",errOpId:"14",reportHook:function(e){return 0==e.retcode?{code:0}:{code:e.retcode,message:e.msg}}},dataType:h.default.isXCX?"":"jsonp"}).then(function(t){var o=t.body;t.header,0==o.retcode?e(o):n()}).catch(function(e){e.code,e.message,n()})})},exports.judgeIsCalled=function(e,n){return new m.default(function(t,o){g.request.get({url:"https://wq.jd.com/pinbind/pinRegCheckType",dataType:h.default.isXCX?"":"jsonp",data:{mobile:e,index:n},ump:{bizId:"601",opId:"2",errBizId:"601",errOpId:"15",reportHook:function(e){return 0==e.retcode?{code:0}:{code:e.retcode,message:e.msg}}}}).then(function(e){var n=e.body;e.header,0==n.retcode?t(n):o()}).catch(function(e){e.code,e.message,o()})})},exports.changeAccount=t,exports.unbindtelandbind=o,exports.judgeAuth=u,exports.judgePayPsw=d,exports.authBrigde=c,exports.unbind=s;
},{isPage:false,isComponent:false,currentFile:'pages/my_pages/models/account_data.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/my_pages/models/assets_data.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){return e&&e.__esModule?e:{default:e}}function r(){return new c.default(function(e,t){var c={};n.getLoginPromise().then(function(i){o.request.get({url:"https://wq.jd.com/user/info/QueryJDUserOtherPinAssets",data:c,ump:{bizId:"563",opId:"48",errBizId:"563",errOpId:"49",reportHook:function(e){return[0,13].indexOf(e.errcode)>=0?{code:0}:{code:e.errcode,message:e.msg}}},dataType:s.default.isXCX?"":"jsonp"}).then(function(o){var c=o.body;o.header;13==c.errcode?n.doLogin().then(function(){e(r())}).catch(function(e){t(e)}):0==c.errcode?e(c):t({code:c.errcode})}).catch(function(e){var r=e.code,o=e.message;t({code:r,message:o})})}).catch(function(e){t({}),u.error(e)})})}function t(e,r,c){var i={ext:"hj:x",active:e,level:r,t:(new Date).getTime()};n.getLoginPromise().then(function(u){o.request.get({url:"https://wq.jd.com/active/active_draw",data:i,ump:{bizId:"601",opId:"11",errBizId:"601",errOpId:"26",reportHook:function(e){return[0,5,2,147,164,16,179,185].indexOf(e.ret)>=0?{code:0}:{code:e.ret,message:e.retmsg}}},dataType:s.default.isXCX?"":"jsonp"}).then(function(o){var i=o.body;o.header;0==i.ret?c(i):2==i.ret?n.doLogin().then(function(){t(e,r,c)}).catch(function(e){c(i)}):c(i)}).catch(function(e){var r=e.code,t=e.message;c&&c(r,t)})}).catch(function(e){u.error(e)})}Object.defineProperty(exports,"__esModule",{value:!0}),exports.queryOtherPinAssets=exports.drawCoupon=void 0;var o=require("../../../common/request/request.js"),n=function(e){if(e&&e.__esModule)return e;var r={};if(null!=e)for(var t in e)Object.prototype.hasOwnProperty.call(e,t)&&(r[t]=e[t]);return r.default=e,r}(require("../../../common/login/loginv1.js")),c=e(require("../../../libs/promise.min.js")),i=require("../../../common/logger.js"),s=e(require("../../../common/wxcontext")),u=new i.Logger("assetsinfo");exports.drawCoupon=t,exports.queryOtherPinAssets=r;
},{isPage:false,isComponent:false,currentFile:'pages/my_pages/models/assets_data.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/my_pages/models/ecard_data.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){if(e&&e.__esModule)return e;var r={};if(null!=e)for(var t in e)Object.prototype.hasOwnProperty.call(e,t)&&(r[t]=e[t]);return r.default=e,r}function r(e,t,n){return o.getLoginPromise().then(function(){return new i.default(function(i,d){var c={pageNum:e,pageSize:t,validType:n,_t:Math.random()};s.request.get({url:"https://wq.jd.com/user/info/GetGiftCardInfo",data:c}).then(function(e){var t=e.body,n=(e.header,t);if(u("getJDGiftCards.errorCode:"+n.errCode),u("getJDGiftCards.response:"+JSON.stringify(n)),13!=n.errCode){if(0==n.errCode||102==n.errCode)return a.umpBiz({bizid:917,operation:1,result:0,message:"skrrr"}),void i(n);a.umpBiz({bizid:917,operation:1,result:1,message:n.errCode+":"+n.errMsg}),d(new Error("查询用户e卡信息失败"))}else o.doLogin().then(function(){return r(c.pageNum,c.pageSize,c.validType)}).then(i,d)}).catch(function(e){var r=e.code,t=e.message;a.umpBiz({bizid:917,operation:2,result:1,message:r+":"+t}),u("loadEcardData().fail: "+t),d(new Error("查询用户e卡信息失败"))})})})}function t(e){return o.getLoginPromise().then(function(){return new i.default(function(r,n){var i={key:e};s.request.get({url:"https://wq.jd.com/activeapi/batchjdgiftcard",data:i}).then(function(i){var s=i.body,d=(i.header,s);if(u("bindCard().errorCode: "+d.ret),2!=d.ret){if(0==d.ret)return a.umpBiz({bizid:917,operation:3,result:0,message:"skrrr"}),void r({isSuccess:!0,message:""});var c={5:"卡号有误",6:"卡还未激活",7:"该卡已绑定",145:"操作频率过快，请晚点再试。"}[d.ret];c&&a.umpBiz({bizid:917,operation:3,result:0,message:d.ret+":"+d.retmsg}),!c&&a.umpBiz({bizid:917,operation:3,result:1,message:d.ret+":"+d.retmsg}),r({isSuccess:!1,message:c||"绑定失败"})}else o.doLogin().then(function(){return t(e)}).then(r,n)}).catch(function(e){var r=e.code,t=e.message;a.umpBiz({bizid:917,operation:4,result:1,message:r+":"+t}),u("bindCard().errorCode: "+t),n(new Error("绑定京东e卡失败"))})})})}function n(e){var r=arguments;return o.getLoginPromise().then(function(){return new i.default(function(t,i){var d={sceneId:e};s.request.get({url:"https://wq.jd.com/pinbind/getpinflw",data:d}).then(function(e){var s=e.body,d=(e.header,s);return u("getPinFlw().response.errorCode: "+d.errcode),1001===d.errcode?o.doLogin().then(function(){return n.apply(null,r)}).then(t,i):0==d.errcode?(a.umpBiz({bizid:917,operation:5,result:0,message:"skrrr"}),void t(d)):(a.umpBiz({bizid:917,operation:5,result:1,message:d.errcode+":"+d.errmsg}),void i(new Error("查询pin绑定状态失败，请重试")))}).catch(function(e){var r=e.code,t=e.message;a.umpBiz({bizid:917,operation:6,result:1,message:r+":"+t}),u("bindCard().errorCode: "+t),i(new Error("绑定京东e卡失败"))})})})}Object.defineProperty(exports,"__esModule",{value:!0}),exports.switchAccount=exports.getPinFlw=exports.bindCard=exports.getJDGiftCards=void 0;var o=e(require("../../../common/login/login.js")),i=function(e){return e&&e.__esModule?e:{default:e}}(require("../../../libs/promise.min.js")),s=require("../../../common/request/request"),a=e(require("../../../common/fe_report/usability.js")),d=e(require("../../../common/base64/base64")),u=getApp().debug("models/my/ecard");exports.getJDGiftCards=r,exports.bindCard=t,exports.getPinFlw=n,exports.switchAccount=function(e){var r=this;return new i.default(function(t,n){e&&e.expectPin||n("error param"),e.expectPin=d.base64encode(encodeURIComponent(e.expectPin));var i={rurl:"/pages/my_pages/ecard/bind/bind",fromtype:"wx",sceneid:11110,atk:9,flogin_appid:"wxae3e8056daea8727"};Object.assign(i,e),(0,s.get)({url:"https://wq.jd.com/pinbind/switchAccount",data:i,ump:{key:"wq.webmonitor.mjgj.ecard.switchAccount.xcx",bizId:"917",opId:"7",errBizId:"917",errOpId:"8",reportHook:function(e){return 0==e.retcode?{code:0}:{code:e.retcode,message:e.errmsg}}}}).then(function(e){var s=e.body;if(e.header,s){var a=s.retcode;13==a?o.doLogin().then(function(){r.switchAccount(i).then(t,n)}).catch(function(e){n(e)}):0==a?t(0):n(1)}else n(2)}).catch(function(e){n(e)})})};
},{isPage:false,isComponent:false,currentFile:'pages/my_pages/models/ecard_data.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/my_pages/newpay/reportManager.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.reportMeridianPv=exports.reportClick=exports.reportExposure=void 0;var e=function(e){return e&&e.__esModule?e:{default:e}}(require("../../../api/JDReport/JDReport.js")),r=function(){var r=e.default.init();(wx.getLaunchOptionsSync?wx.getLaunchOptionsSync():{}).scene;return r}();exports.reportExposure=function(e){var o=e.eid,p=void 0===o?"":o,a=e.eparam,i=void 0===a?"":a,t=e.pname,d=void 0===t?"":t,n=e.pparam,v=void 0===n?"":n,u=e.ext,x=void 0===u?{}:u,m=e.pageId,s=void 0===m?"W_jdgwxcx_MyJDCouponList":m;r&&r.exposure({eid:p,pageId:s,eparam:i,pname:d,pparam:v,ext:x})},exports.reportClick=function(e){var o=e.eid,p=void 0===o?"":o,a=e.eparam,i=void 0===a?"":a,t=e.pname,d=void 0===t?"":t,n=e.pparam,v=void 0===n?"":n,u=e.ext,x=void 0===u?{}:u,m=e.pageId,s=void 0===m?"W_jdgwxcx_MyJDCouponList":m;r&&r.click({eid:p,pageId:s,eparam:i,pname:d,pparam:v,ext:x})},exports.reportMeridianPv=function(e){var o=e.pageId,p=void 0===o?"":o,a=e.pparam,i=void 0===a?"":a,t=e.url,d=void 0===t?"":t,n=e.urlParam,v=void 0===n?"":n,u=e.loadtime,x=void 0===u?"":u,m=e.pname,s=void 0===m?"":m,c=e.ext,l=void 0===c?{}:c;r&&r.pv({pageId:p,pparam:i,url:d||"pages/my/index/index",urlParam:v,loadtime:x,title:"我京",pname:s,ext:l})};
},{isPage:false,isComponent:false,currentFile:'pages/my_pages/newpay/reportManager.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/my_pages/pay/model.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){return e&&e.__esModule?e:{default:e}}Object.defineProperty(exports,"__esModule",{value:!0}),exports.accountInfo=exports.contractpappay=void 0;var t=require("../../../common/request/request"),r=e(require("../../../libs/promise.min")),o=require("../../../common/logger"),n=e(require("../../../common/wxcontext")),a=function(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var r in e)Object.prototype.hasOwnProperty.call(e,r)&&(t[r]=e[r]);return t.default=e,t}(require("../../../common/fe_report/usability")),u=new o.Logger("my/nonSecretPay");exports.contractpappay=function(){return new r.default(function(e,r){t.request.get({url:"https://wq.jd.com/wxcontractgw/contractpappay",data:{appid:2==n.default.JD.cookie.get("wxapp_type")?"wxca1fe42a16552094":"wx91d27dbf599dff74"}}).then(function(t){var o=t.body,n=(t.header,o.errcode),u=o.data,c=o.msg;0==n?(e(u),a.umpBiz({bizid:"57",operation:26,result:0,message:"ret:suc"})):(r(o),a.umpBiz({bizid:"57",operation:26,result:n,message:c}))}).catch(function(e){a.umpBiz({bizid:"57",operation:26,result:999,message:"ret:fail "+e}),r(e),u.error(e)})})},exports.accountInfo=function(){return new r.default(function(e,r){t.request.get({url:"https://wq.jd.com/pinbind/accountInfo",data:{callback:"test"}}).then(function(t){var o=t.body;t.header,0==o.retcode?e(o):r(o)}).catch(function(e){r(e),u.error(e)})})};
},{isPage:false,isComponent:false,currentFile:'pages/my_pages/pay/model.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/my_pages/silverSetting/model.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.updateSilverInfo=exports.getUpdateSilverInfo=void 0;var e=require("../../../common/request/request"),t=function(e){return e&&e.__esModule?e:{default:e}}(require("../../../common/wxcontext")),n="develop"===(getApp()&&getApp().env)?"https://beta-api.m.jd.com/client.action":"https://api.m.jd.com/client.action",r=function(){var e=["wxapp","weixin","qq"].findIndex(function(e){return e==t.default.JD.device.scene});return-1==e?3:e};exports.getUpdateSilverInfo=function(){return new Promise(function(t,n){e.request.get({url:"queryJdVersion",data:{}}).then(function(e){t(e)}).catch(function(e){n(e)})})},exports.updateSilverInfo=function(t){return new Promise(function(o,i){var u=r()+1;t.channel=u;var c={appid:"jdmini-wx-search",functionId:"operateJdVersion",loginType:11,body:JSON.stringify(t)};e.request.get({url:n,data:c}).then(function(e){o(e)}).catch(function(e){i(e)})})};
},{isPage:false,isComponent:false,currentFile:'pages/my_pages/silverSetting/model.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/my_pages/silverSetting/reportManager.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.reportMeridianPv=exports.reportClick=exports.reportExposure=void 0;var e=function(e){return e&&e.__esModule?e:{default:e}}(require("../../../api/JDReport/JDReport.js")).default.init();exports.reportExposure=function(r){var p=r.eid,o=void 0===p?"":p,a=r.eparam,i=void 0===a?"":a,d=r.pname,t=void 0===d?"":d,v=r.pparam,n=void 0===v?"":v,x=r.ext,m=void 0===x?{}:x,u=r.pageId,s=void 0===u?"W_jdgwxcx_MyJDCouponList":u;e&&e.exposure({eid:o,pageId:s,eparam:i,pname:t,pparam:n,ext:m})},exports.reportClick=function(r){var p=r.eid,o=void 0===p?"":p,a=r.eparam,i=void 0===a?"":a,d=r.pname,t=void 0===d?"":d,v=r.pparam,n=void 0===v?"":v,x=r.ext,m=void 0===x?{}:x,u=r.pageId,s=void 0===u?"W_jdgwxcx_MyJDCouponList":u;e&&e.click({eid:o,pageId:s,eparam:i,pname:t,pparam:n,ext:m})},exports.reportMeridianPv=function(r){var p=r.pageId,o=void 0===p?"":p,a=r.pparam,i=void 0===a?"":a,d=r.url,t=void 0===d?"":d,v=r.urlParam,n=void 0===v?"":v,x=r.loadtime,m=void 0===x?"":x,u=r.pname,s=void 0===u?"":u,l=r.ext,c=void 0===l?{}:l;e&&e.pv({pageId:o,pparam:i,url:t||"pages/my/index/index",urlParam:n,loadtime:m,title:"我京",pname:s,ext:c})};
},{isPage:false,isComponent:false,currentFile:'pages/my_pages/silverSetting/reportManager.js'});$gwx18_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx18_XC_0 || [];
function gz$gwx18_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx18_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx18_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx18_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx18_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx18_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx18_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx18_XC_0=true;
var x=['./pages/my_pages/account/account.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx18_XC_0_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx18_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx18_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/my_pages/account/account.wxml'] = [$gwx18_XC_0, './pages/my_pages/account/account.wxml'];else __wxAppCode__['pages/my_pages/account/account.wxml'] = $gwx18_XC_0( './pages/my_pages/account/account.wxml' );
	;__wxRoute = "pages/my_pages/account/account";__wxRouteBegin = true;__wxAppCurrentFile__="pages/my_pages/account/account.js";define("pages/my_pages/account/account.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../bases/page.js"),r=function(e){if(e&&e.__esModule)return e;var r={};if(null!=e)for(var t in e)Object.prototype.hasOwnProperty.call(e,t)&&(r[t]=e[t]);return r.default=e,r}(require("../../../common/fe_report/usability.js")),t=require("../../../config-api");new e.JDPage({onLoad:function(e){e.rurl=e.rurl||"",e.rurl.match(/^(\/?pages|(?:https?:)?\/\/)/g)?e.returnUrl=e.rurl.replace(/^(?:http:)?\/\//g,"https://"):(e.returnUrl=(0,t.getHomePage)(),e.navBackType="navigateBack"),e.activeid=e.bindactiveid,e.activeLevel=e.bindlevel,e.ptag="138268.7.6",delete e.rurl,delete e.bindactiveid,delete e.bindlevel,r.umpBiz({bizid:"744",operation:1,result:"5",message:"/pages/my_pages/account/account"}),this.$goto("/pages/my_pages/accountv2/index",e,"redirectTo")}});
},{isPage:true,isComponent:true,currentFile:'pages/my_pages/account/account.js'});require("pages/my_pages/account/account.js");$gwx18_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx18_XC_1 || [];
function gz$gwx18_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx18_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx18_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx18_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'mod-bind__account'])
Z([3,'mod-bind__tel--num'])
Z([[7],[3,'showCloseBtn0']])
Z([[7],[3,'showErrTips0']])
Z([3,'mod-bind__tel--account'])
Z([[7],[3,'showCloseBtn1']])
Z([[7],[3,'showErrTips1']])
Z([[6],[[7],[3,'env']],[3,'isXCX']])
Z([3,'onFailure'])
Z([3,'onJcapCancel'])
Z([3,'onJcapLoad'])
Z([3,'onSuccess'])
Z([3,'myJcapPlugin'])
Z([3,'master'])
Z([[7],[3,'sessionId']])
Z([[10],[[7],[3,'toast']]])
Z([3,'toast'])
})(__WXML_GLOBAL__.ops_cached.$gwx18_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx18_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx18_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx18_XC_1=true;
var x=['./pages/my_pages/accountv2/components/account-login/index.wxml','../../../../../common/toast/toast.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx18_XC_1_1()
var cI=e_[x[0]].i
var oJ=_n('view')
_rz(z,oJ,'class',0,e,s,gg)
var aL=_n('view')
_rz(z,aL,'class',1,e,s,gg)
var tM=_v()
_(aL,tM)
if(_oz(z,2,e,s,gg)){tM.wxVkey=1
}
var eN=_v()
_(aL,eN)
if(_oz(z,3,e,s,gg)){eN.wxVkey=1
}
tM.wxXCkey=1
eN.wxXCkey=1
_(oJ,aL)
var bO=_n('view')
_rz(z,bO,'class',4,e,s,gg)
var oP=_v()
_(bO,oP)
if(_oz(z,5,e,s,gg)){oP.wxVkey=1
}
var xQ=_v()
_(bO,xQ)
if(_oz(z,6,e,s,gg)){xQ.wxVkey=1
}
oP.wxXCkey=1
xQ.wxXCkey=1
_(oJ,bO)
var lK=_v()
_(oJ,lK)
if(_oz(z,7,e,s,gg)){lK.wxVkey=1
var oR=_mz(z,'jcap',['bind:onFailure',8,'bind:onJcapCancel',1,'bind:onJcapLoad',2,'bind:onSuccess',3,'id',4,'nev',5,'sessionId',6],[],e,s,gg)
_(lK,oR)
}
lK.wxXCkey=1
lK.wxXCkey=3
_(r,oJ)
_ai(cI,x[1],e_,x[0],102,2)
var fS=_v()
_(r,fS)
var cT=_oz(z,16,e,s,gg)
var hU=_gd(x[0],cT,e_,d_)
if(hU){
var oV=_1z(z,15,e,s,gg) || {}
var cur_globalf=gg.f
fS.wxXCkey=3
hU(oV,oV,fS,gg)
gg.f=cur_globalf
}
else _w(cT,x[0],103,14)
cI.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx18_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx18_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/my_pages/accountv2/components/account-login/index.wxml'] = [$gwx18_XC_1, './pages/my_pages/accountv2/components/account-login/index.wxml'];else __wxAppCode__['pages/my_pages/accountv2/components/account-login/index.wxml'] = $gwx18_XC_1( './pages/my_pages/accountv2/components/account-login/index.wxml' );
	;__wxRoute = "pages/my_pages/accountv2/components/account-login/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/my_pages/accountv2/components/account-login/index.js";define("pages/my_pages/accountv2/components/account-login/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=function(e){return e&&e.__esModule?e:{default:e}}(require("./page"));new(require("../../../../../common/wqvue/indexv1.2").WqComponent)(e.default,"account-login");
},{isPage:false,isComponent:true,currentFile:'pages/my_pages/accountv2/components/account-login/index.js'});require("pages/my_pages/accountv2/components/account-login/index.js");$gwx18_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx18_XC_2 || [];
function gz$gwx18_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx18_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx18_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx18_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showAlert']])
Z([[7],[3,'customService']])
})(__WXML_GLOBAL__.ops_cached.$gwx18_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx18_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx18_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx18_XC_2=true;
var x=['./pages/my_pages/accountv2/components/bind-alert/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx18_XC_2_1()
var oX=_v()
_(r,oX)
if(_oz(z,0,e,s,gg)){oX.wxVkey=1
var lY=_v()
_(oX,lY)
if(_oz(z,1,e,s,gg)){lY.wxVkey=1
}
lY.wxXCkey=1
}
oX.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx18_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx18_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/my_pages/accountv2/components/bind-alert/index.wxml'] = [$gwx18_XC_2, './pages/my_pages/accountv2/components/bind-alert/index.wxml'];else __wxAppCode__['pages/my_pages/accountv2/components/bind-alert/index.wxml'] = $gwx18_XC_2( './pages/my_pages/accountv2/components/bind-alert/index.wxml' );
	;__wxRoute = "pages/my_pages/accountv2/components/bind-alert/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/my_pages/accountv2/components/bind-alert/index.js";define("pages/my_pages/accountv2/components/bind-alert/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=function(e){return e&&e.__esModule?e:{default:e}}(require("./page"));new(require("../../../../../common/wqvue/indexv1.2").WqComponent)(e.default,"bind-alert");
},{isPage:false,isComponent:true,currentFile:'pages/my_pages/accountv2/components/bind-alert/index.js'});require("pages/my_pages/accountv2/components/bind-alert/index.js");$gwx18_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx18_XC_3 || [];
function gz$gwx18_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx18_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx18_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx18_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'mod-bind__coupon'])
Z([[2,'==='],[[6],[[7],[3,'coupon']],[3,'type']],[1,0]])
Z([[6],[[7],[3,'coupon']],[3,'subtitle']])
Z([[7],[3,'showCouponText']])
})(__WXML_GLOBAL__.ops_cached.$gwx18_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx18_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx18_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx18_XC_3=true;
var x=['./pages/my_pages/accountv2/components/bind-coupon/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx18_XC_3_1()
var t1=_n('view')
_rz(z,t1,'class',0,e,s,gg)
var e2=_v()
_(t1,e2)
if(_oz(z,1,e,s,gg)){e2.wxVkey=1
var o4=_v()
_(e2,o4)
if(_oz(z,2,e,s,gg)){o4.wxVkey=1
}
o4.wxXCkey=1
}
var b3=_v()
_(t1,b3)
if(_oz(z,3,e,s,gg)){b3.wxVkey=1
}
e2.wxXCkey=1
b3.wxXCkey=1
_(r,t1)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx18_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx18_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/my_pages/accountv2/components/bind-coupon/index.wxml'] = [$gwx18_XC_3, './pages/my_pages/accountv2/components/bind-coupon/index.wxml'];else __wxAppCode__['pages/my_pages/accountv2/components/bind-coupon/index.wxml'] = $gwx18_XC_3( './pages/my_pages/accountv2/components/bind-coupon/index.wxml' );
	;__wxRoute = "pages/my_pages/accountv2/components/bind-coupon/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/my_pages/accountv2/components/bind-coupon/index.js";define("pages/my_pages/accountv2/components/bind-coupon/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=function(e){return e&&e.__esModule?e:{default:e}}(require("./page"));new(require("../../../../../common/wqvue/indexv1.2").WqComponent)(e.default,"bind-coupon");
},{isPage:false,isComponent:true,currentFile:'pages/my_pages/accountv2/components/bind-coupon/index.js'});require("pages/my_pages/accountv2/components/bind-coupon/index.js");$gwx18_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx18_XC_4 || [];
function gz$gwx18_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx18_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx18_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx18_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
})(__WXML_GLOBAL__.ops_cached.$gwx18_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx18_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx18_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx18_XC_4=true;
var x=['./pages/my_pages/accountv2/components/bind-loading/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx18_XC_4_1()
var o6=_v()
_(r,o6)
if(_oz(z,0,e,s,gg)){o6.wxVkey=1
}
o6.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx18_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx18_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/my_pages/accountv2/components/bind-loading/index.wxml'] = [$gwx18_XC_4, './pages/my_pages/accountv2/components/bind-loading/index.wxml'];else __wxAppCode__['pages/my_pages/accountv2/components/bind-loading/index.wxml'] = $gwx18_XC_4( './pages/my_pages/accountv2/components/bind-loading/index.wxml' );
	;__wxRoute = "pages/my_pages/accountv2/components/bind-loading/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/my_pages/accountv2/components/bind-loading/index.js";define("pages/my_pages/accountv2/components/bind-loading/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=function(e){return e&&e.__esModule?e:{default:e}}(require("./page"));new(require("../../../../../common/wqvue/indexv1.2").WqComponent)(e.default,"bind-loading");
},{isPage:false,isComponent:true,currentFile:'pages/my_pages/accountv2/components/bind-loading/index.js'});require("pages/my_pages/accountv2/components/bind-loading/index.js");$gwx18_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx18_XC_5 || [];
function gz$gwx18_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx18_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx18_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx18_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showScene']])
})(__WXML_GLOBAL__.ops_cached.$gwx18_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx18_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx18_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx18_XC_5=true;
var x=['./pages/my_pages/accountv2/components/bind-scene/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx18_XC_5_1()
var c8=_v()
_(r,c8)
if(_oz(z,0,e,s,gg)){c8.wxVkey=1
}
c8.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx18_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx18_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/my_pages/accountv2/components/bind-scene/index.wxml'] = [$gwx18_XC_5, './pages/my_pages/accountv2/components/bind-scene/index.wxml'];else __wxAppCode__['pages/my_pages/accountv2/components/bind-scene/index.wxml'] = $gwx18_XC_5( './pages/my_pages/accountv2/components/bind-scene/index.wxml' );
	;__wxRoute = "pages/my_pages/accountv2/components/bind-scene/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/my_pages/accountv2/components/bind-scene/index.js";define("pages/my_pages/accountv2/components/bind-scene/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=function(e){return e&&e.__esModule?e:{default:e}}(require("./page"));new(require("../../../../../common/wqvue/indexv1.2").WqComponent)(e.default,"bind-scene");
},{isPage:false,isComponent:true,currentFile:'pages/my_pages/accountv2/components/bind-scene/index.js'});require("pages/my_pages/accountv2/components/bind-scene/index.js");$gwx18_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx18_XC_6 || [];
function gz$gwx18_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx18_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx18_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx18_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'searchText']])
})(__WXML_GLOBAL__.ops_cached.$gwx18_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx18_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx18_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx18_XC_6=true;
var x=['./pages/my_pages/accountv2/components/blocknumber-selector/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx18_XC_6_1()
var o0=_v()
_(r,o0)
if(_oz(z,0,e,s,gg)){o0.wxVkey=1
}
o0.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx18_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx18_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/my_pages/accountv2/components/blocknumber-selector/index.wxml'] = [$gwx18_XC_6, './pages/my_pages/accountv2/components/blocknumber-selector/index.wxml'];else __wxAppCode__['pages/my_pages/accountv2/components/blocknumber-selector/index.wxml'] = $gwx18_XC_6( './pages/my_pages/accountv2/components/blocknumber-selector/index.wxml' );
	;__wxRoute = "pages/my_pages/accountv2/components/blocknumber-selector/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/my_pages/accountv2/components/blocknumber-selector/index.js";define("pages/my_pages/accountv2/components/blocknumber-selector/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=function(e){return e&&e.__esModule?e:{default:e}}(require("./page"));new(require("../../../../../common/wqvue/indexv1.2").WqComponent)(e.default,"blocknumber-selector");
},{isPage:false,isComponent:true,currentFile:'pages/my_pages/accountv2/components/blocknumber-selector/index.js'});require("pages/my_pages/accountv2/components/blocknumber-selector/index.js");$gwx18_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx18_XC_7 || [];
function gz$gwx18_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx18_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx18_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx18_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'mod-bind__msg-container'])
Z([[2,'!'],[[7],[3,'sucStatus']]])
Z([[7],[3,'isHelpShow']])
})(__WXML_GLOBAL__.ops_cached.$gwx18_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx18_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx18_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx18_XC_7=true;
var x=['./pages/my_pages/accountv2/components/help-alert/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx18_XC_7_1()
var oBB=_n('view')
_rz(z,oBB,'class',0,e,s,gg)
var lCB=_v()
_(oBB,lCB)
if(_oz(z,1,e,s,gg)){lCB.wxVkey=1
}
var aDB=_v()
_(oBB,aDB)
if(_oz(z,2,e,s,gg)){aDB.wxVkey=1
}
lCB.wxXCkey=1
aDB.wxXCkey=1
_(r,oBB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx18_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx18_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/my_pages/accountv2/components/help-alert/index.wxml'] = [$gwx18_XC_7, './pages/my_pages/accountv2/components/help-alert/index.wxml'];else __wxAppCode__['pages/my_pages/accountv2/components/help-alert/index.wxml'] = $gwx18_XC_7( './pages/my_pages/accountv2/components/help-alert/index.wxml' );
	;__wxRoute = "pages/my_pages/accountv2/components/help-alert/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/my_pages/accountv2/components/help-alert/index.js";define("pages/my_pages/accountv2/components/help-alert/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=function(e){return e&&e.__esModule?e:{default:e}}(require("./page"));new(require("../../../../../common/wqvue/indexv1.2").WqComponent)(e.default,"help-alert");
},{isPage:false,isComponent:true,currentFile:'pages/my_pages/accountv2/components/help-alert/index.js'});require("pages/my_pages/accountv2/components/help-alert/index.js");$gwx18_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx18_XC_8 || [];
function gz$gwx18_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx18_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx18_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx18_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isHorizontal']])
})(__WXML_GLOBAL__.ops_cached.$gwx18_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx18_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx18_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx18_XC_8=true;
var x=['./pages/my_pages/accountv2/components/horizontal-tips/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx18_XC_8_1()
var eFB=_v()
_(r,eFB)
if(_oz(z,0,e,s,gg)){eFB.wxVkey=1
}
eFB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx18_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx18_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/my_pages/accountv2/components/horizontal-tips/index.wxml'] = [$gwx18_XC_8, './pages/my_pages/accountv2/components/horizontal-tips/index.wxml'];else __wxAppCode__['pages/my_pages/accountv2/components/horizontal-tips/index.wxml'] = $gwx18_XC_8( './pages/my_pages/accountv2/components/horizontal-tips/index.wxml' );
	;__wxRoute = "pages/my_pages/accountv2/components/horizontal-tips/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/my_pages/accountv2/components/horizontal-tips/index.js";define("pages/my_pages/accountv2/components/horizontal-tips/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=function(e){return e&&e.__esModule?e:{default:e}}(require("./page"));new(require("../../../../../common/wqvue/indexv1.2").WqComponent)(e.default,"horizontal-tips");
},{isPage:false,isComponent:true,currentFile:'pages/my_pages/accountv2/components/horizontal-tips/index.js'});require("pages/my_pages/accountv2/components/horizontal-tips/index.js");$gwx18_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx18_XC_9 || [];
function gz$gwx18_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx18_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx18_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx18_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'sucStatus']])
Z([3,'mod-bind__status'])
Z([[7],[3,'couponObj']])
Z([[7],[3,'isIgnorePsdSet']])
Z([[7],[3,'cgiswicher']])
})(__WXML_GLOBAL__.ops_cached.$gwx18_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx18_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx18_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx18_XC_9=true;
var x=['./pages/my_pages/accountv2/components/log-status/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx18_XC_9_1()
var oHB=_v()
_(r,oHB)
if(_oz(z,0,e,s,gg)){oHB.wxVkey=1
var xIB=_n('view')
_rz(z,xIB,'class',1,e,s,gg)
var fKB=_n('bind-coupon')
_rz(z,fKB,'couponObj',2,e,s,gg)
_(xIB,fKB)
var oJB=_v()
_(xIB,oJB)
if(_oz(z,3,e,s,gg)){oJB.wxVkey=1
}
var cLB=_n('success-resource')
_rz(z,cLB,'cgiswicher',4,e,s,gg)
_(xIB,cLB)
oJB.wxXCkey=1
_(oHB,xIB)
}
oHB.wxXCkey=1
oHB.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx18_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx18_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/my_pages/accountv2/components/log-status/index.wxml'] = [$gwx18_XC_9, './pages/my_pages/accountv2/components/log-status/index.wxml'];else __wxAppCode__['pages/my_pages/accountv2/components/log-status/index.wxml'] = $gwx18_XC_9( './pages/my_pages/accountv2/components/log-status/index.wxml' );
	;__wxRoute = "pages/my_pages/accountv2/components/log-status/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/my_pages/accountv2/components/log-status/index.js";define("pages/my_pages/accountv2/components/log-status/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=function(e){return e&&e.__esModule?e:{default:e}}(require("./page"));new(require("../../../../../common/wqvue/indexv1.2").WqComponent)(e.default,"log-status");
},{isPage:false,isComponent:true,currentFile:'pages/my_pages/accountv2/components/log-status/index.js'});require("pages/my_pages/accountv2/components/log-status/index.js");$gwx18_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx18_XC_10 || [];
function gz$gwx18_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx18_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx18_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx18_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'mod-bind__num-login'])
Z([[2,'==='],[[7],[3,'mode']],[1,'verify-mobile']])
Z([3,'mod-bind__tel--num'])
Z([a,[3,'mod-bind__tel--input '],[[2,'?:'],[[7],[3,'showErrBg0']],[1,'error-input-bg'],[1,'']]])
Z([3,'showBlockNumberSelector'])
Z([3,'text'])
Z([[2,'!'],[[7],[3,'blockNumberLocked']]])
Z([[7],[3,'showCloseBtn0']])
Z([[7],[3,'showErrTips0']])
Z([3,'mod-bind__tel--verify'])
Z([[7],[3,'showCloseBtn1']])
Z([[7],[3,'showSucTips1']])
Z([[7],[3,'showErrTips1']])
Z([[6],[[7],[3,'env']],[3,'isXCX']])
Z([3,'onFailure'])
Z([3,'onJcapCancel'])
Z([3,'onJcapLoad'])
Z([3,'onSuccess'])
Z([3,'myJcapPlugin'])
Z([3,'master'])
Z([[7],[3,'sessionId']])
Z([[7],[3,'showLoading']])
Z([[10],[[7],[3,'toast']]])
Z([3,'toast'])
Z([[10],[[7],[3,'modal']]])
Z([3,'modal'])
})(__WXML_GLOBAL__.ops_cached.$gwx18_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx18_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx18_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx18_XC_10=true;
var x=['./pages/my_pages/accountv2/components/mobile-login/index.wxml','../../../../../common/toast/toast.wxml','../../../../../common/modal/modal.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx18_XC_10_1()
var oNB=e_[x[0]].i
var cOB=_n('view')
_rz(z,cOB,'class',0,e,s,gg)
var oPB=_v()
_(cOB,oPB)
if(_oz(z,1,e,s,gg)){oPB.wxVkey=1
}
else{oPB.wxVkey=2
var aRB=_n('view')
_rz(z,aRB,'class',2,e,s,gg)
var eTB=_n('view')
_rz(z,eTB,'class',3,e,s,gg)
var oVB=_mz(z,'view',['bindtap',4,'class',1],[],e,s,gg)
var xWB=_v()
_(oVB,xWB)
if(_oz(z,6,e,s,gg)){xWB.wxVkey=1
}
xWB.wxXCkey=1
_(eTB,oVB)
var bUB=_v()
_(eTB,bUB)
if(_oz(z,7,e,s,gg)){bUB.wxVkey=1
}
bUB.wxXCkey=1
_(aRB,eTB)
var tSB=_v()
_(aRB,tSB)
if(_oz(z,8,e,s,gg)){tSB.wxVkey=1
}
tSB.wxXCkey=1
_(oPB,aRB)
}
var oXB=_n('view')
_rz(z,oXB,'class',9,e,s,gg)
var fYB=_v()
_(oXB,fYB)
if(_oz(z,10,e,s,gg)){fYB.wxVkey=1
}
var cZB=_v()
_(oXB,cZB)
if(_oz(z,11,e,s,gg)){cZB.wxVkey=1
}
var h1B=_v()
_(oXB,h1B)
if(_oz(z,12,e,s,gg)){h1B.wxVkey=1
}
fYB.wxXCkey=1
cZB.wxXCkey=1
h1B.wxXCkey=1
_(cOB,oXB)
var lQB=_v()
_(cOB,lQB)
if(_oz(z,13,e,s,gg)){lQB.wxVkey=1
var o2B=_mz(z,'jcap',['bind:onFailure',14,'bind:onJcapCancel',1,'bind:onJcapLoad',2,'bind:onSuccess',3,'id',4,'nev',5,'sessionId',6],[],e,s,gg)
_(lQB,o2B)
}
var c3B=_n('bind-loading')
_rz(z,c3B,'show',21,e,s,gg)
_(cOB,c3B)
oPB.wxXCkey=1
lQB.wxXCkey=1
lQB.wxXCkey=3
_(r,cOB)
_ai(oNB,x[1],e_,x[0],84,2)
var o4B=_v()
_(r,o4B)
var l5B=_oz(z,23,e,s,gg)
var a6B=_gd(x[0],l5B,e_,d_)
if(a6B){
var t7B=_1z(z,22,e,s,gg) || {}
var cur_globalf=gg.f
o4B.wxXCkey=3
a6B(t7B,t7B,o4B,gg)
gg.f=cur_globalf
}
else _w(l5B,x[0],85,14)
_ai(oNB,x[2],e_,x[0],86,2)
var e8B=_v()
_(r,e8B)
var b9B=_oz(z,25,e,s,gg)
var o0B=_gd(x[0],b9B,e_,d_)
if(o0B){
var xAC=_1z(z,24,e,s,gg) || {}
var cur_globalf=gg.f
e8B.wxXCkey=3
o0B(xAC,xAC,e8B,gg)
gg.f=cur_globalf
}
else _w(b9B,x[0],87,14)
oNB.pop()
oNB.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1],x[2]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx18_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx18_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/my_pages/accountv2/components/mobile-login/index.wxml'] = [$gwx18_XC_10, './pages/my_pages/accountv2/components/mobile-login/index.wxml'];else __wxAppCode__['pages/my_pages/accountv2/components/mobile-login/index.wxml'] = $gwx18_XC_10( './pages/my_pages/accountv2/components/mobile-login/index.wxml' );
	;__wxRoute = "pages/my_pages/accountv2/components/mobile-login/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/my_pages/accountv2/components/mobile-login/index.js";define("pages/my_pages/accountv2/components/mobile-login/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=function(e){return e&&e.__esModule?e:{default:e}}(require("./page"));new(require("../../../../../common/wqvue/indexv1.2").WqComponent)(e.default,"mobile-login");
},{isPage:false,isComponent:true,currentFile:'pages/my_pages/accountv2/components/mobile-login/index.js'});require("pages/my_pages/accountv2/components/mobile-login/index.js");$gwx18_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx18_XC_11 || [];
function gz$gwx18_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx18_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx18_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx18_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'mod-bind__psd'])
Z([3,'mod-bind__psd-status'])
Z([[6],[[7],[3,'param']],[3,'mobile']])
Z([[7],[3,'showCloseBtn0']])
Z([[7],[3,'showCloseBtn1']])
Z([[7],[3,'showLoading']])
Z([[7],[3,'showWechatLogin']])
Z([3,'dealVeriBtnClick'])
Z([3,'verify-code'])
Z([[7],[3,'verifyCodeParam']])
})(__WXML_GLOBAL__.ops_cached.$gwx18_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx18_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx18_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx18_XC_11=true;
var x=['./pages/my_pages/accountv2/components/set-password/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx18_XC_11_1()
var fCC=_n('view')
_rz(z,fCC,'class',0,e,s,gg)
var hEC=_n('view')
_rz(z,hEC,'class',1,e,s,gg)
var oFC=_v()
_(hEC,oFC)
if(_oz(z,2,e,s,gg)){oFC.wxVkey=1
}
var cGC=_v()
_(hEC,cGC)
if(_oz(z,3,e,s,gg)){cGC.wxVkey=1
}
var oHC=_v()
_(hEC,oHC)
if(_oz(z,4,e,s,gg)){oHC.wxVkey=1
}
oFC.wxXCkey=1
cGC.wxXCkey=1
oHC.wxXCkey=1
_(fCC,hEC)
var lIC=_n('bind-loading')
_rz(z,lIC,'show',5,e,s,gg)
_(fCC,lIC)
var cDC=_v()
_(fCC,cDC)
if(_oz(z,6,e,s,gg)){cDC.wxVkey=1
var aJC=_mz(z,'verify-code',['binddealVeriBtnClick',7,'id',1,'param',2],[],e,s,gg)
_(cDC,aJC)
}
cDC.wxXCkey=1
cDC.wxXCkey=3
_(r,fCC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx18_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx18_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/my_pages/accountv2/components/set-password/index.wxml'] = [$gwx18_XC_11, './pages/my_pages/accountv2/components/set-password/index.wxml'];else __wxAppCode__['pages/my_pages/accountv2/components/set-password/index.wxml'] = $gwx18_XC_11( './pages/my_pages/accountv2/components/set-password/index.wxml' );
	;__wxRoute = "pages/my_pages/accountv2/components/set-password/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/my_pages/accountv2/components/set-password/index.js";define("pages/my_pages/accountv2/components/set-password/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=function(e){return e&&e.__esModule?e:{default:e}}(require("./page"));new(require("../../../../../common/wqvue/indexv1.2").WqComponent)(e.default,"set-password");
},{isPage:false,isComponent:true,currentFile:'pages/my_pages/accountv2/components/set-password/index.js'});require("pages/my_pages/accountv2/components/set-password/index.js");$gwx18_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx18_XC_12 || [];
function gz$gwx18_XC_12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx18_XC_12_1)return __WXML_GLOBAL__.ops_cached.$gwx18_XC_12_1
__WXML_GLOBAL__.ops_cached.$gwx18_XC_12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'mod-bind__secure'])
Z([[2,'||'],[[7],[3,'needAuth']],[[7],[3,'needSetPsw']]])
Z([[7],[3,'needAuth']])
Z([[7],[3,'needSetPsw']])
Z([[7],[3,'isWxEnv']])
})(__WXML_GLOBAL__.ops_cached.$gwx18_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx18_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx18_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx18_XC_12=true;
var x=['./pages/my_pages/accountv2/components/success-resource/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx18_XC_12_1()
var eLC=_n('view')
_rz(z,eLC,'class',0,e,s,gg)
var bMC=_v()
_(eLC,bMC)
if(_oz(z,1,e,s,gg)){bMC.wxVkey=1
}
var oNC=_v()
_(eLC,oNC)
if(_oz(z,2,e,s,gg)){oNC.wxVkey=1
}
var xOC=_v()
_(eLC,xOC)
if(_oz(z,3,e,s,gg)){xOC.wxVkey=1
}
var oPC=_v()
_(eLC,oPC)
if(_oz(z,4,e,s,gg)){oPC.wxVkey=1
}
bMC.wxXCkey=1
oNC.wxXCkey=1
xOC.wxXCkey=1
oPC.wxXCkey=1
_(r,eLC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx18_XC_12";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx18_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/my_pages/accountv2/components/success-resource/index.wxml'] = [$gwx18_XC_12, './pages/my_pages/accountv2/components/success-resource/index.wxml'];else __wxAppCode__['pages/my_pages/accountv2/components/success-resource/index.wxml'] = $gwx18_XC_12( './pages/my_pages/accountv2/components/success-resource/index.wxml' );
	;__wxRoute = "pages/my_pages/accountv2/components/success-resource/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/my_pages/accountv2/components/success-resource/index.js";define("pages/my_pages/accountv2/components/success-resource/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=function(e){return e&&e.__esModule?e:{default:e}}(require("./page"));new(require("../../../../../common/wqvue/indexv1.2").WqComponent)(e.default,"success-resource");
},{isPage:false,isComponent:true,currentFile:'pages/my_pages/accountv2/components/success-resource/index.js'});require("pages/my_pages/accountv2/components/success-resource/index.js");$gwx18_XC_13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx18_XC_13 || [];
function gz$gwx18_XC_13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx18_XC_13_1)return __WXML_GLOBAL__.ops_cached.$gwx18_XC_13_1
__WXML_GLOBAL__.ops_cached.$gwx18_XC_13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'=='],[[6],[[7],[3,'accountData']],[3,'isShowSwitchAccLaterBtn']],[1,1]])
Z([[10],[[7],[3,'toast']]])
Z([3,'toast'])
})(__WXML_GLOBAL__.ops_cached.$gwx18_XC_13_1);return __WXML_GLOBAL__.ops_cached.$gwx18_XC_13_1
}
__WXML_GLOBAL__.ops_set.$gwx18_XC_13=z;
__WXML_GLOBAL__.ops_init.$gwx18_XC_13=true;
var x=['./pages/my_pages/accountv2/components/switch-account/index.wxml','../../../../../common/toast/toast.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx18_XC_13_1()
var cRC=e_[x[0]].i
var hSC=_v()
_(r,hSC)
if(_oz(z,0,e,s,gg)){hSC.wxVkey=1
}
_ai(cRC,x[1],e_,x[0],32,2)
var oTC=_v()
_(r,oTC)
var cUC=_oz(z,2,e,s,gg)
var oVC=_gd(x[0],cUC,e_,d_)
if(oVC){
var lWC=_1z(z,1,e,s,gg) || {}
var cur_globalf=gg.f
oTC.wxXCkey=3
oVC(lWC,lWC,oTC,gg)
gg.f=cur_globalf
}
else _w(cUC,x[0],33,14)
hSC.wxXCkey=1
cRC.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx18_XC_13";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx18_XC_13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/my_pages/accountv2/components/switch-account/index.wxml'] = [$gwx18_XC_13, './pages/my_pages/accountv2/components/switch-account/index.wxml'];else __wxAppCode__['pages/my_pages/accountv2/components/switch-account/index.wxml'] = $gwx18_XC_13( './pages/my_pages/accountv2/components/switch-account/index.wxml' );
	;__wxRoute = "pages/my_pages/accountv2/components/switch-account/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/my_pages/accountv2/components/switch-account/index.js";define("pages/my_pages/accountv2/components/switch-account/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=function(e){return e&&e.__esModule?e:{default:e}}(require("./page"));new(require("../../../../../common/wqvue/indexv1.2").WqComponent)(e.default,"switch-account");
},{isPage:false,isComponent:true,currentFile:'pages/my_pages/accountv2/components/switch-account/index.js'});require("pages/my_pages/accountv2/components/switch-account/index.js");$gwx18_XC_14=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx18_XC_14 || [];
function gz$gwx18_XC_14_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx18_XC_14_1)return __WXML_GLOBAL__.ops_cached.$gwx18_XC_14_1
__WXML_GLOBAL__.ops_cached.$gwx18_XC_14_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'bindv2__vc-boxer'])
Z([3,'bindv2__vc'])
Z([a,[3,'bindv2__vc-input '],[[2,'?:'],[[7],[3,'errTips']],[1,'err-bg'],[1,'']]])
Z([[7],[3,'showCloseBtn']])
Z([[7],[3,'sendCodeText']])
Z([[7],[3,'showSucTips']])
Z([[7],[3,'showErrTips']])
Z([[7],[3,'showLoading']])
Z([[7],[3,'isXCX']])
Z([3,'onFailure'])
Z([3,'onJcapCancel'])
Z([3,'onJcapLoad'])
Z([3,'onSuccess'])
Z([3,'myJcapPlugin'])
Z([3,'master'])
Z([[7],[3,'sessionId']])
})(__WXML_GLOBAL__.ops_cached.$gwx18_XC_14_1);return __WXML_GLOBAL__.ops_cached.$gwx18_XC_14_1
}
__WXML_GLOBAL__.ops_set.$gwx18_XC_14=z;
__WXML_GLOBAL__.ops_init.$gwx18_XC_14=true;
var x=['./pages/my_pages/accountv2/components/verify-code/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx18_XC_14_1()
var tYC=_n('view')
_rz(z,tYC,'class',0,e,s,gg)
var b1C=_n('view')
_rz(z,b1C,'class',1,e,s,gg)
var o4C=_n('view')
_rz(z,o4C,'class',2,e,s,gg)
var f5C=_v()
_(o4C,f5C)
if(_oz(z,3,e,s,gg)){f5C.wxVkey=1
}
var c6C=_v()
_(o4C,c6C)
if(_oz(z,4,e,s,gg)){c6C.wxVkey=1
}
f5C.wxXCkey=1
c6C.wxXCkey=1
_(b1C,o4C)
var o2C=_v()
_(b1C,o2C)
if(_oz(z,5,e,s,gg)){o2C.wxVkey=1
}
var x3C=_v()
_(b1C,x3C)
if(_oz(z,6,e,s,gg)){x3C.wxVkey=1
}
o2C.wxXCkey=1
x3C.wxXCkey=1
_(tYC,b1C)
var h7C=_n('bind-loading')
_rz(z,h7C,'show',7,e,s,gg)
_(tYC,h7C)
var eZC=_v()
_(tYC,eZC)
if(_oz(z,8,e,s,gg)){eZC.wxVkey=1
var o8C=_mz(z,'jcap',['bind:onFailure',9,'bind:onJcapCancel',1,'bind:onJcapLoad',2,'bind:onSuccess',3,'id',4,'nev',5,'sessionId',6],[],e,s,gg)
_(eZC,o8C)
}
eZC.wxXCkey=1
eZC.wxXCkey=3
_(r,tYC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx18_XC_14";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx18_XC_14();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/my_pages/accountv2/components/verify-code/index.wxml'] = [$gwx18_XC_14, './pages/my_pages/accountv2/components/verify-code/index.wxml'];else __wxAppCode__['pages/my_pages/accountv2/components/verify-code/index.wxml'] = $gwx18_XC_14( './pages/my_pages/accountv2/components/verify-code/index.wxml' );
	;__wxRoute = "pages/my_pages/accountv2/components/verify-code/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/my_pages/accountv2/components/verify-code/index.js";define("pages/my_pages/accountv2/components/verify-code/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=function(e){return e&&e.__esModule?e:{default:e}}(require("./page"));new(require("../../../../../common/wqvue/indexv1.2").WqComponent)(e.default,"verify-code");
},{isPage:false,isComponent:true,currentFile:'pages/my_pages/accountv2/components/verify-code/index.js'});require("pages/my_pages/accountv2/components/verify-code/index.js");$gwx18_XC_15=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx18_XC_15 || [];
function gz$gwx18_XC_15_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx18_XC_15_1)return __WXML_GLOBAL__.ops_cached.$gwx18_XC_15_1
__WXML_GLOBAL__.ops_cached.$gwx18_XC_15_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showWechatLogin']])
Z([3,'dealVeriBtnClick'])
Z([3,'verify-code'])
Z([[7],[3,'verifyCodeParam']])
Z([[10],[[7],[3,'toast']]])
Z([3,'toast'])
Z(z[4])
Z(z[5])
})(__WXML_GLOBAL__.ops_cached.$gwx18_XC_15_1);return __WXML_GLOBAL__.ops_cached.$gwx18_XC_15_1
}
__WXML_GLOBAL__.ops_set.$gwx18_XC_15=z;
__WXML_GLOBAL__.ops_init.$gwx18_XC_15=true;
var x=['./pages/my_pages/accountv2/components/wechat-login/index.wxml','../../../../../common/toast/toast.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx18_XC_15_1()
var o0C=e_[x[0]].i
var lAD=_v()
_(r,lAD)
if(_oz(z,0,e,s,gg)){lAD.wxVkey=1
var aBD=_mz(z,'verify-code',['binddealVeriBtnClick',1,'id',1,'param',2],[],e,s,gg)
_(lAD,aBD)
}
_ai(o0C,x[1],e_,x[0],11,2)
var tCD=_v()
_(r,tCD)
var eDD=_oz(z,5,e,s,gg)
var bED=_gd(x[0],eDD,e_,d_)
if(bED){
var oFD=_1z(z,4,e,s,gg) || {}
var cur_globalf=gg.f
tCD.wxXCkey=3
bED(oFD,oFD,tCD,gg)
gg.f=cur_globalf
}
else _w(eDD,x[0],12,14)
_ai(o0C,x[1],e_,x[0],13,2)
var xGD=_v()
_(r,xGD)
var oHD=_oz(z,7,e,s,gg)
var fID=_gd(x[0],oHD,e_,d_)
if(fID){
var cJD=_1z(z,6,e,s,gg) || {}
var cur_globalf=gg.f
xGD.wxXCkey=3
fID(cJD,cJD,xGD,gg)
gg.f=cur_globalf
}
else _w(oHD,x[0],14,14)
lAD.wxXCkey=1
lAD.wxXCkey=3
o0C.pop()
o0C.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1],x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx18_XC_15";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx18_XC_15();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/my_pages/accountv2/components/wechat-login/index.wxml'] = [$gwx18_XC_15, './pages/my_pages/accountv2/components/wechat-login/index.wxml'];else __wxAppCode__['pages/my_pages/accountv2/components/wechat-login/index.wxml'] = $gwx18_XC_15( './pages/my_pages/accountv2/components/wechat-login/index.wxml' );
	;__wxRoute = "pages/my_pages/accountv2/components/wechat-login/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/my_pages/accountv2/components/wechat-login/index.js";define("pages/my_pages/accountv2/components/wechat-login/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=function(e){return e&&e.__esModule?e:{default:e}}(require("./page"));new(require("../../../../../common/wqvue/indexv1.2").WqComponent)(e.default,"wechat-login");
},{isPage:false,isComponent:true,currentFile:'pages/my_pages/accountv2/components/wechat-login/index.js'});require("pages/my_pages/accountv2/components/wechat-login/index.js");$gwx18_XC_16=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx18_XC_16 || [];
function gz$gwx18_XC_16_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx18_XC_16_1)return __WXML_GLOBAL__.ops_cached.$gwx18_XC_16_1
__WXML_GLOBAL__.ops_cached.$gwx18_XC_16_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'mod-bind__wrapper'])
Z([3,'app'])
Z([3,'mod-bind__container'])
Z([[7],[3,'env']])
Z([[7],[3,'isSetPsd']])
Z([[7],[3,'sucStatus']])
Z([[7],[3,'scene']])
Z([[7],[3,'showScene']])
Z([[7],[3,'isShowMobileLogin']])
Z([3,'showBlockNumberSelector'])
Z([[7],[3,'blockNumber']])
Z([[7],[3,'blockNumberLocked']])
Z([3,'mobile'])
Z(z[3])
Z([3,'mobile-login'])
Z([[6],[[7],[3,'bindObj']],[3,'mode']])
Z([[7],[3,'isShowAccountLogin']])
Z([3,'account'])
Z(z[3])
Z([3,'account-login'])
Z([[7],[3,'isShowWechatLogin']])
Z([[6],[[7],[3,'bindObj']],[3,'code']])
Z([[7],[3,'downgrade']])
Z([[6],[[7],[3,'bindObj']],[3,'encryptedData']])
Z([3,'wechat-login'])
Z([[7],[3,'isSelectProtocal']])
Z([[6],[[7],[3,'bindObj']],[3,'iv']])
Z([[7],[3,'triggerLoginReady']])
Z([[7],[3,'calPolicyAndLoginTypeShow']])
Z([3,'box'])
Z([[2,'||'],[[2,'==='],[[7],[3,'showLogin']],[1,'mobile']],[[2,'==='],[[7],[3,'showLogin']],[1,'wechat']]])
Z([[6],[[7],[3,'env']],[3,'isJxChannel']])
Z(z[31])
Z([[7],[3,'isShowProtocalTip']])
Z([[2,'==='],[[7],[3,'showLogin']],[1,'switchAccount']])
Z([[7],[3,'switchAccountData']])
Z(z[3])
Z([[7],[3,'cgiswicher']])
Z(z[3])
Z([3,'log-status'])
Z([[7],[3,'isIgnorePsdSet']])
Z([[7],[3,'logStatus']])
Z(z[5])
Z([[7],[3,'showLoading']])
Z(z[4])
Z(z[3])
Z([3,'set-password'])
Z([[7],[3,'psdObj']])
Z(z[28])
Z([a,[3,'mod-bind__login '],[[2,'?:'],[[2,'==='],[[7],[3,'showLogin']],[1,'mobile']],[1,'mobile'],[1,'account']]])
Z([3,'loginType'])
Z([[7],[3,'isXCX']])
Z([[6],[[7],[3,'downgrade']],[3,'isDefaultMobileLogin']])
Z([3,'mod-bind__login--methods'])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'isHideWechatLogin']]],[[7],[3,'isXCX']]],[[2,'!=='],[[7],[3,'showLogin']],[1,'wechat']]])
Z(z[21])
Z(z[22])
Z(z[23])
Z(z[24])
Z([1,true])
Z(z[25])
Z(z[26])
Z(z[27])
Z([[2,'&&'],[[2,'!=='],[[7],[3,'showLogin']],[1,'mobile']],[[6],[[7],[3,'downgrade']],[3,'isDefaultMobileLogin']]])
Z([[2,'!=='],[[7],[3,'showLogin']],[1,'account']])
Z([[7],[3,'showAlert']])
Z([[7],[3,'alertType']])
Z([[7],[3,'isHorizontal']])
Z([[7],[3,'isBlockNumberSelectorShow']])
Z([3,'chooseBlockNumber'])
Z([3,'closeBlockNumberSelector'])
Z([[7],[3,'blockNumberGroups']])
Z(z[68])
Z(z[51])
Z([[10],[[7],[3,'toast']]])
Z([3,'toast'])
Z([[10],[[7],[3,'modal']]])
Z([3,'modal'])
})(__WXML_GLOBAL__.ops_cached.$gwx18_XC_16_1);return __WXML_GLOBAL__.ops_cached.$gwx18_XC_16_1
}
__WXML_GLOBAL__.ops_set.$gwx18_XC_16=z;
__WXML_GLOBAL__.ops_init.$gwx18_XC_16=true;
var x=['./pages/my_pages/accountv2/index.wxml','../../../common/toast/toast.wxml','../../../common/modal/modal.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx18_XC_16_1()
var oLD=e_[x[0]].i
var cMD=_mz(z,'view',['class',0,'id',1],[],e,s,gg)
var tQD=_n('view')
_rz(z,tQD,'class',2,e,s,gg)
var hYD=_mz(z,'help-alert',['env',3,'isSetPsd',1,'sucStatus',2],[],e,s,gg)
_(tQD,hYD)
var oZD=_mz(z,'bind-scene',['scene',6,'showScene',1],[],e,s,gg)
_(tQD,oZD)
var eRD=_v()
_(tQD,eRD)
if(_oz(z,8,e,s,gg)){eRD.wxVkey=1
var c1D=_mz(z,'mobile-login',['bind:showblocknumberselector',9,'blockNumber',1,'blockNumberLocked',2,'data-type',3,'env',4,'id',5,'mode',6],[],e,s,gg)
_(eRD,c1D)
}
var bSD=_v()
_(tQD,bSD)
if(_oz(z,16,e,s,gg)){bSD.wxVkey=1
var o2D=_mz(z,'account-login',['data-type',17,'env',1,'id',2],[],e,s,gg)
_(bSD,o2D)
}
var oTD=_v()
_(tQD,oTD)
if(_oz(z,20,e,s,gg)){oTD.wxVkey=1
var l3D=_mz(z,'wechat-login',['code',21,'downgrade',1,'encryptedData',2,'id',3,'isSelectProtocal',4,'iv',5,'triggerBind',6],[],e,s,gg)
_(oTD,l3D)
}
var xUD=_v()
_(tQD,xUD)
if(_oz(z,28,e,s,gg)){xUD.wxVkey=1
var a4D=_n('view')
_rz(z,a4D,'class',29,e,s,gg)
var t5D=_v()
_(a4D,t5D)
if(_oz(z,30,e,s,gg)){t5D.wxVkey=1
var b7D=_v()
_(t5D,b7D)
if(_oz(z,31,e,s,gg)){b7D.wxVkey=1
}
b7D.wxXCkey=1
}
else{t5D.wxVkey=2
var o8D=_v()
_(t5D,o8D)
if(_oz(z,32,e,s,gg)){o8D.wxVkey=1
}
o8D.wxXCkey=1
}
var e6D=_v()
_(a4D,e6D)
if(_oz(z,33,e,s,gg)){e6D.wxVkey=1
}
t5D.wxXCkey=1
e6D.wxXCkey=1
_(xUD,a4D)
}
var oVD=_v()
_(tQD,oVD)
if(_oz(z,34,e,s,gg)){oVD.wxVkey=1
var x9D=_mz(z,'switch-account',['accountData',35,'env',1],[],e,s,gg)
_(oVD,x9D)
}
var o0D=_mz(z,'log-status',['cgiswicher',37,'env',1,'id',2,'isIgnorePsdSet',3,'logStatus',4,'sucStatus',5],[],e,s,gg)
_(tQD,o0D)
var fAE=_n('bind-loading')
_rz(z,fAE,'show',43,e,s,gg)
_(tQD,fAE)
var fWD=_v()
_(tQD,fWD)
if(_oz(z,44,e,s,gg)){fWD.wxVkey=1
var cBE=_mz(z,'set-password',['env',45,'id',1,'param',2],[],e,s,gg)
_(fWD,cBE)
}
var cXD=_v()
_(tQD,cXD)
if(_oz(z,48,e,s,gg)){cXD.wxVkey=1
var hCE=_mz(z,'view',['class',49,'id',1],[],e,s,gg)
var oDE=_v()
_(hCE,oDE)
if(_oz(z,51,e,s,gg)){oDE.wxVkey=1
}
else{oDE.wxVkey=2
var cEE=_v()
_(oDE,cEE)
if(_oz(z,52,e,s,gg)){cEE.wxVkey=1
}
cEE.wxXCkey=1
}
var oFE=_n('view')
_rz(z,oFE,'class',53,e,s,gg)
var lGE=_v()
_(oFE,lGE)
if(_oz(z,54,e,s,gg)){lGE.wxVkey=1
var eJE=_mz(z,'wechat-login',['code',55,'downgrade',1,'encryptedData',2,'id',3,'isBottomIcon',4,'isSelectProtocal',5,'iv',6,'triggerBind',7],[],e,s,gg)
_(lGE,eJE)
}
var aHE=_v()
_(oFE,aHE)
if(_oz(z,63,e,s,gg)){aHE.wxVkey=1
}
var tIE=_v()
_(oFE,tIE)
if(_oz(z,64,e,s,gg)){tIE.wxVkey=1
}
lGE.wxXCkey=1
lGE.wxXCkey=3
aHE.wxXCkey=1
tIE.wxXCkey=1
_(hCE,oFE)
oDE.wxXCkey=1
_(cXD,hCE)
}
eRD.wxXCkey=1
eRD.wxXCkey=3
bSD.wxXCkey=1
bSD.wxXCkey=3
oTD.wxXCkey=1
oTD.wxXCkey=3
xUD.wxXCkey=1
oVD.wxXCkey=1
oVD.wxXCkey=3
fWD.wxXCkey=1
fWD.wxXCkey=3
cXD.wxXCkey=1
cXD.wxXCkey=3
_(cMD,tQD)
var bKE=_mz(z,'bind-alert',['showAlert',65,'type',1],[],e,s,gg)
_(cMD,bKE)
var oLE=_n('horizontal-tips')
_rz(z,oLE,'isHorizontal',67,e,s,gg)
_(cMD,oLE)
var oND=_v()
_(cMD,oND)
if(_oz(z,68,e,s,gg)){oND.wxVkey=1
var xME=_mz(z,'blocknumber-selector',['bindchoose',69,'bindclose',1,'blockNumberGroups',2],[],e,s,gg)
_(oND,xME)
}
var lOD=_v()
_(cMD,lOD)
if(_oz(z,72,e,s,gg)){lOD.wxVkey=1
}
var aPD=_v()
_(cMD,aPD)
if(_oz(z,73,e,s,gg)){aPD.wxVkey=1
}
oND.wxXCkey=1
oND.wxXCkey=3
lOD.wxXCkey=1
aPD.wxXCkey=1
_(r,cMD)
_ai(oLD,x[1],e_,x[0],168,2)
var oNE=_v()
_(r,oNE)
var fOE=_oz(z,75,e,s,gg)
var cPE=_gd(x[0],fOE,e_,d_)
if(cPE){
var hQE=_1z(z,74,e,s,gg) || {}
var cur_globalf=gg.f
oNE.wxXCkey=3
cPE(hQE,hQE,oNE,gg)
gg.f=cur_globalf
}
else _w(fOE,x[0],169,14)
_ai(oLD,x[2],e_,x[0],170,2)
var oRE=_v()
_(r,oRE)
var cSE=_oz(z,77,e,s,gg)
var oTE=_gd(x[0],cSE,e_,d_)
if(oTE){
var lUE=_1z(z,76,e,s,gg) || {}
var cur_globalf=gg.f
oRE.wxXCkey=3
oTE(lUE,lUE,oRE,gg)
gg.f=cur_globalf
}
else _w(cSE,x[0],171,14)
var aVE=_n('privacy-modal')
_(r,aVE)
oLD.pop()
oLD.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1],x[2]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx18_XC_16";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx18_XC_16();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/my_pages/accountv2/index.wxml'] = [$gwx18_XC_16, './pages/my_pages/accountv2/index.wxml'];else __wxAppCode__['pages/my_pages/accountv2/index.wxml'] = $gwx18_XC_16( './pages/my_pages/accountv2/index.wxml' );
	;__wxRoute = "pages/my_pages/accountv2/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/my_pages/accountv2/index.js";define("pages/my_pages/accountv2/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=function(e){return e&&e.__esModule?e:{default:e}}(require("./page"));new(require("../../../common/wqvue/indexv1.2").WqVue)(e.default);
},{isPage:true,isComponent:true,currentFile:'pages/my_pages/accountv2/index.js'});require("pages/my_pages/accountv2/index.js");$gwx18_XC_17=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx18_XC_17 || [];
function gz$gwx18_XC_17_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx18_XC_17_1)return __WXML_GLOBAL__.ops_cached.$gwx18_XC_17_1
__WXML_GLOBAL__.ops_cached.$gwx18_XC_17_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'getNavInfo'])
Z([[7],[3,'navBarData']])
Z([[2,'!'],[[7],[3,'isSupportNav']]])
Z([3,'balance'])
})(__WXML_GLOBAL__.ops_cached.$gwx18_XC_17_1);return __WXML_GLOBAL__.ops_cached.$gwx18_XC_17_1
}
__WXML_GLOBAL__.ops_set.$gwx18_XC_17=z;
__WXML_GLOBAL__.ops_init.$gwx18_XC_17=true;
var x=['./pages/my_pages/balance/balance.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx18_XC_17_1()
var bYE=_mz(z,'nav-bar',['bindgetnavinfo',0,'navBarData',1],[],e,s,gg)
_(r,bYE)
var eXE=_v()
_(r,eXE)
if(_oz(z,2,e,s,gg)){eXE.wxVkey=1
var oZE=_n('quick-nav')
_rz(z,oZE,'wxappPageUrl',3,e,s,gg)
_(eXE,oZE)
}
eXE.wxXCkey=1
eXE.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx18_XC_17";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx18_XC_17();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/my_pages/balance/balance.wxml'] = [$gwx18_XC_17, './pages/my_pages/balance/balance.wxml'];else __wxAppCode__['pages/my_pages/balance/balance.wxml'] = $gwx18_XC_17( './pages/my_pages/balance/balance.wxml' );
	;__wxRoute = "pages/my_pages/balance/balance";__wxRouteBegin = true;__wxAppCurrentFile__="pages/my_pages/balance/balance.js";define("pages/my_pages/balance/balance.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";new(require("../../../bases/page.js").JDPage)({data:{balance:"",navBarData:{pageKey:"balance",isShowCapsule:!0,title:"账户余额"},navHeight:0,isSupportNav:!0},onLoad:function(a){this.setData({balance:a.balance})},getNavInfo:function(a){this.setData({navHeight:a.detail.navHeight,isSupportNav:a.detail.isSupportNav})}});
},{isPage:true,isComponent:true,currentFile:'pages/my_pages/balance/balance.js'});require("pages/my_pages/balance/balance.js");$gwx18_XC_18=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx18_XC_18 || [];
function gz$gwx18_XC_18_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx18_XC_18_1)return __WXML_GLOBAL__.ops_cached.$gwx18_XC_18_1
__WXML_GLOBAL__.ops_cached.$gwx18_XC_18_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[10],[[7],[3,'toast']]])
Z([3,'toast'])
Z([[10],[[7],[3,'modal']]])
Z([3,'modal'])
Z([3,'account_section'])
Z([[2,'=='],[[6],[[7],[3,'assets']],[3,'hasCoupou']],[1,1]])
Z([[2,'=='],[[6],[[7],[3,'assets']],[3,'hasCoupou']],[1,2]])
Z([3,'account_remind'])
Z([[2,'=='],[[7],[3,'source']],[1,1]])
Z([[2,'=='],[[7],[3,'source']],[1,2]])
Z([[2,'!='],[[6],[[7],[3,'user']],[3,'hasotherpin']],[1,1]])
Z([[2,'=='],[[6],[[7],[3,'user']],[3,'hasotherpin']],[1,1]])
Z([3,'mod_btns'])
Z([[2,'=='],[[6],[[7],[3,'assets']],[3,'hasAssets']],[1,1]])
Z([[2,'!='],[[6],[[7],[3,'assets']],[3,'hasAssets']],[1,1]])
Z(z[13])
Z([[2,'||'],[[2,'=='],[[7],[3,'isAuth']],[1,2]],[[2,'=='],[[7],[3,'hasPsw']],[1,2]]])
Z([3,'account_section account_secure'])
Z([[2,'&&'],[[2,'=='],[[7],[3,'isAuth']],[1,2]],[[2,'=='],[[7],[3,'hasPsw']],[1,2]]])
Z([[2,'||'],[[2,'&&'],[[2,'=='],[[7],[3,'isAuth']],[1,2]],[[2,'!='],[[7],[3,'hasPsw']],[1,2]]],[[2,'&&'],[[2,'!='],[[7],[3,'isAuth']],[1,2]],[[2,'=='],[[7],[3,'hasPsw']],[1,2]]]])
})(__WXML_GLOBAL__.ops_cached.$gwx18_XC_18_1);return __WXML_GLOBAL__.ops_cached.$gwx18_XC_18_1
}
__WXML_GLOBAL__.ops_set.$gwx18_XC_18=z;
__WXML_GLOBAL__.ops_init.$gwx18_XC_18=true;
var x=['./pages/my_pages/bindresult/bindresult.wxml','../../../common/toast/toast.wxml','../../../common/modal/modal.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx18_XC_18_1()
var o2E=e_[x[0]].i
_ai(o2E,x[1],e_,x[0],1,1)
var c4E=_v()
_(r,c4E)
var h5E=_oz(z,1,e,s,gg)
var o6E=_gd(x[0],h5E,e_,d_)
if(o6E){
var c7E=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
c4E.wxXCkey=3
o6E(c7E,c7E,c4E,gg)
gg.f=cur_globalf
}
else _w(h5E,x[0],2,14)
_ai(o2E,x[2],e_,x[0],3,2)
var o8E=_v()
_(r,o8E)
var l9E=_oz(z,3,e,s,gg)
var a0E=_gd(x[0],l9E,e_,d_)
if(a0E){
var tAF=_1z(z,2,e,s,gg) || {}
var cur_globalf=gg.f
o8E.wxXCkey=3
a0E(tAF,tAF,o8E,gg)
gg.f=cur_globalf
}
else _w(l9E,x[0],4,14)
var eBF=_n('view')
_rz(z,eBF,'class',4,e,s,gg)
var bCF=_v()
_(eBF,bCF)
if(_oz(z,5,e,s,gg)){bCF.wxVkey=1
}
var oDF=_v()
_(eBF,oDF)
if(_oz(z,6,e,s,gg)){oDF.wxVkey=1
}
var oFF=_n('view')
_rz(z,oFF,'class',7,e,s,gg)
var fGF=_v()
_(oFF,fGF)
if(_oz(z,8,e,s,gg)){fGF.wxVkey=1
}
var cHF=_v()
_(oFF,cHF)
if(_oz(z,9,e,s,gg)){cHF.wxVkey=1
}
var hIF=_v()
_(oFF,hIF)
if(_oz(z,10,e,s,gg)){hIF.wxVkey=1
}
var oJF=_v()
_(oFF,oJF)
if(_oz(z,11,e,s,gg)){oJF.wxVkey=1
}
fGF.wxXCkey=1
cHF.wxXCkey=1
hIF.wxXCkey=1
oJF.wxXCkey=1
_(eBF,oFF)
var cKF=_n('view')
_rz(z,cKF,'class',12,e,s,gg)
var oLF=_v()
_(cKF,oLF)
if(_oz(z,13,e,s,gg)){oLF.wxVkey=1
}
var lMF=_v()
_(cKF,lMF)
if(_oz(z,14,e,s,gg)){lMF.wxVkey=1
}
oLF.wxXCkey=1
lMF.wxXCkey=1
_(eBF,cKF)
var xEF=_v()
_(eBF,xEF)
if(_oz(z,15,e,s,gg)){xEF.wxVkey=1
}
bCF.wxXCkey=1
oDF.wxXCkey=1
xEF.wxXCkey=1
_(r,eBF)
var f3E=_v()
_(r,f3E)
if(_oz(z,16,e,s,gg)){f3E.wxVkey=1
var aNF=_n('view')
_rz(z,aNF,'class',17,e,s,gg)
var tOF=_v()
_(aNF,tOF)
if(_oz(z,18,e,s,gg)){tOF.wxVkey=1
}
var ePF=_v()
_(aNF,ePF)
if(_oz(z,19,e,s,gg)){ePF.wxVkey=1
}
tOF.wxXCkey=1
ePF.wxXCkey=1
_(f3E,aNF)
}
f3E.wxXCkey=1
o2E.pop()
o2E.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1],x[2]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx18_XC_18";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx18_XC_18();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/my_pages/bindresult/bindresult.wxml'] = [$gwx18_XC_18, './pages/my_pages/bindresult/bindresult.wxml'];else __wxAppCode__['pages/my_pages/bindresult/bindresult.wxml'] = $gwx18_XC_18( './pages/my_pages/bindresult/bindresult.wxml' );
	;__wxRoute = "pages/my_pages/bindresult/bindresult";__wxRouteBegin = true;__wxAppCurrentFile__="pages/my_pages/bindresult/bindresult.js";define("pages/my_pages/bindresult/bindresult.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var i in e)Object.prototype.hasOwnProperty.call(e,i)&&(t[i]=e[i]);return t.default=e,t}var t=e(require("../models/account_data")),i=require("../../../bases/page.js"),n=e(require("../../../common/toast/toast")),s=require("../../../api/Ptag/Ptag_utils.js"),a=e(require("../models/assets_data")),r=e(require("../../../common/cookie-v2/cookie.js")),o=521391209,u="/pages/my/index/index",c="",p="",d=1,h="",g=2,l=6,f=0;new i.JDPage({data:{assets:{hasCoupou:0,hasAssets:0},tips:{warmTips:"您可以在|中查看并管理您的京东账号。",assetsTips:"",titleTips:"关联账号成功",assetsBtnTips:"返回",backTips:""},user:{username:"",hasotherpin:0},isAuth:0,hasPsw:0,source:1},onLoad:function(e){o=e.sceneid||o,u=decodeURIComponent(e.rurl||u),c=e.bindactiveid||"",p=e.bindlevel||"",d=e.source||1,h=e.btnTips||"",g=e.unbindtel||2,l=e.frozen>=0?e.frozen:6,f=e.force?e.force:0;try{wx.JD.report.umpBiz({bizid:"558",operation:18,result:0,message:"the views of bindresult page"})}catch(e){}},onReady:function(){},onShow:function(){this.isLogin(),this.speedMark(5).speedReport(),this.init(),this.getCoupou(),this.getOterPinAssets(),this.getPayPsw(),this.getAuth()},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){},init:function(){var e=[{rurl:"pages/my/index/index",backTips:"返回个人中心"},{rurl:"pages/pay/index/index",backTips:"继续结算"},{rurl:"pages/cart/cart/index",backTips:"返回购物车"},{rurl:"pages/cart/cart/cart",backTips:"返回购物车"},{rurl:"pages/coupon/index",backTips:"返回领券中心"},{rurl:"pages/item/detail/detail",backTips:"继续购物"},{rurl:"pages/pingou/item/item",backTips:"继续购物"},{rurl:"pages/order/detail/detail",backTips:"返回订单详情"},{rurl:"pages/my_pages/ecard/bind/bind",backTips:"继续绑卡"},{rurl:"wqs.jd.com/my/accountv2.shtml",backTips:"返回账号管理"}],t=h||(0==u.indexOf(e[0].rurl)||1==u.indexOf(e[0].rurl)?e[0].backTips:0==u.indexOf(e[1].rurl)||1==u.indexOf(e[1].rurl)?e[1].backTips:0==u.indexOf(e[2].rurl)||1==u.indexOf(e[2].rurl)?e[2].backTips:0==u.indexOf(e[3].rurl)||1==u.indexOf(e[3].rurl)?e[3].backTips:0==u.indexOf(e[4].rurl)||1==u.indexOf(e[4].rurl)?e[4].backTips:0==u.indexOf(e[5].rurl)||1==u.indexOf(e[5].rurl)?e[5].backTips:0==u.indexOf(e[6].rurl)||1==u.indexOf(e[6].rurl)?e[6].backTips:0==u.indexOf(e[7].rurl)||1==u.indexOf(e[7].rurl)?e[7].backTips:0==u.indexOf(e[8].rurl)||1==u.indexOf(e[8].rurl)?e[8].backTips:u.indexOf(e[9].rurl)>=0&&u.indexOf(e[9].rurl)<=2?e[9].backTips:"返回");this.setData({"tips.titleTips":1==d?"关联账号成功":"补全信息成功",source:d,"tips.backTips":l>=0&&l<=3?"继续购物":t})},navToH5:function(e){var t=e.currentTarget.dataset.url;this.$goto("/pages/h5/index",{url:t})},navToAuthOrPayPsw:function(){2==this.data.isAuth?this.navToAuth():this.navToPayPsw()},navToAuth:function(){var e=this;t.authBrigde(u,538).then(function(t){var i="https:"+(t.redirect.indexOf("?")>-1?t.redirect+"&ptag=7414.6.10":t.redirect+"?ptag=7414.6.10");0==t.retcode?e.$goto("/pages/h5/index",{url:i}):45==t.retcode?n.show({icon:n.ICON.SUCCESS,content:"您已完成实名认证！",duration:1e3,page:e}):n.show({icon:n.ICON.WARNING,content:"网络错误，请稍后重试~",duration:1e3,page:e})})},navToPayPsw:function(){var e="https://wqs.jd.com/my/payPasswordManage.shtml?pwdflag=3&ptag=7414.6.11&rurl="+(u||"/pages/my/index/index");this.$goto("/pages/h5/index",{url:e})},navToAssetsTranfer:function(){var e=u||"/pages/my/index/index",t="https://wqs.jd.com/my/assetstransfer.shtml?desPin="+this.data.user.username+"&sceneid"+o+"&ptag=7414.6.9&rurl="+e;this.$goto("/pages/h5/index",{url:t})},navToBack:function(){s.PtagUtils.addPtag("7414.6.8"),l>=0&&l<=3||1==f?0==u.indexOf("http://")?this.$goto("/pages/h5/index",{url:u.replace("http","https")},"redirectTo"):0==u.indexOf("//")?this.$goto("/pages/h5/index",{url:"https:"+u},"redirectTo"):0==u.indexOf("https://")?this.$goto("/pages/h5/index",{url:u},"redirectTo"):getCurrentPages().length>1?wx.navigateBack():this.$goto("/pages/index/index"):1==g?wx.navigateBack({delta:2}):getCurrentPages().length>1?wx.navigateBack():this.$goto("/pages/index/index")},isLogin:function(){var e=this;t.getPinStatus().then(function(t){if(1==t.type)e.setData({"user.username":t.curpin},function(){e.speedMark(4)});else{n.show({icon:n.ICON.WARNING,content:"您尚未关联京东账号，请先关联",duration:3e3,page:e});var i=e;setTimeout(function(){i.$goto("/pages/my_pages/account/account")},1e3)}}).catch(function(t){n.show({icon:n.ICON.WARNING,content:"网络出错，请稍后再试",duration:3e3,page:e})})},getCoupou:function(){var e=this;c&&p?a.drawCoupon(c,p,function(t){0==t.ret&&0==t.bingo.bingoret&&0!=t.bingo.bingolevel?e.setData({"assets.hasCoupou":1}):e.setData({"assets.hasCoupou":2}),r.removeCookie(["wq_uin","wq_skey"])}):r.removeCookie(["wq_uin","wq_skey"])},getOterPinAssets:function(){var e=this;a.queryOtherPinAssets().then(function(t){if(0==t.errcode){for(var i=0;i<t.anotherpin.length;i++)if(1==t.pintype[i]){t.jbean=t.jbeannum[i],t.jdcoupon=t.jdcouponnum[i];break}var n=t.anotherpin.length>0&&(t.jbean>=0||t.jdcoupon>=0)?1:0;e.setData({"tips.warmTips":"原临时账号信息可在|中切换并查看。","user.hasotherpin":1==n?1:0});var s=1==n?"原临时账号剩余资产：京豆"+t.jbean+"，优惠券"+t.jdcoupon:"";n=t.anotherpin.length>0&&(t.jbean>0||t.jdcoupon>0)?1:0,e.setData({"tips.assetsTips":s,"assets.hasAssets":n,"tips.assetsBtnTips":n?"转移资产":"返回"})}})},getPayPsw:function(){var e=this;t.judgePayPsw().then(function(t){0==t.definePin&&0==t.isShortPwdActive&&0==t.retcode&&e.setData({hasPsw:2})})},getAuth:function(){var e=this;t.judgeAuth().then(function(t){2==t.status&&0==t.retcode&&e.setData({isAuth:2})})}});
},{isPage:true,isComponent:true,currentFile:'pages/my_pages/bindresult/bindresult.js'});require("pages/my_pages/bindresult/bindresult.js");$gwx18_XC_19=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx18_XC_19 || [];
function gz$gwx18_XC_19_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx18_XC_19_1)return __WXML_GLOBAL__.ops_cached.$gwx18_XC_19_1
__WXML_GLOBAL__.ops_cached.$gwx18_XC_19_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'mod_alert mod_alert_info fixed'])
Z([[6],[[7],[3,'modalInfoData']],[3,'content']])
Z([3,'index'])
Z([3,'dl'])
Z([[6],[[7],[3,'item']],[3,'subTitle']])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'subContent']],[[6],[[6],[[7],[3,'item']],[3,'subContent']],[3,'length']]])
Z([3,'btns'])
Z([[6],[[7],[3,'modalInfoData']],[3,'confirmText']])
Z([[6],[[7],[3,'modalInfoData']],[3,'cancelText']])
})(__WXML_GLOBAL__.ops_cached.$gwx18_XC_19_1);return __WXML_GLOBAL__.ops_cached.$gwx18_XC_19_1
}
__WXML_GLOBAL__.ops_set.$gwx18_XC_19=z;
__WXML_GLOBAL__.ops_init.$gwx18_XC_19=true;
var x=['./pages/my_pages/components/modal-info/modal-info.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx18_XC_19_1()
var oRF=_n('view')
_rz(z,oRF,'class',0,e,s,gg)
var xSF=_v()
_(oRF,xSF)
var oTF=function(cVF,fUF,hWF,gg){
var cYF=_n('view')
_rz(z,cYF,'class',3,cVF,fUF,gg)
var oZF=_v()
_(cYF,oZF)
if(_oz(z,4,cVF,fUF,gg)){oZF.wxVkey=1
}
var l1F=_v()
_(cYF,l1F)
if(_oz(z,5,cVF,fUF,gg)){l1F.wxVkey=1
}
oZF.wxXCkey=1
l1F.wxXCkey=1
_(hWF,cYF)
return hWF
}
xSF.wxXCkey=2
_2z(z,1,oTF,e,s,gg,xSF,'item','index','index')
var a2F=_n('view')
_rz(z,a2F,'class',6,e,s,gg)
var t3F=_v()
_(a2F,t3F)
if(_oz(z,7,e,s,gg)){t3F.wxVkey=1
}
var e4F=_v()
_(a2F,e4F)
if(_oz(z,8,e,s,gg)){e4F.wxVkey=1
}
t3F.wxXCkey=1
e4F.wxXCkey=1
_(oRF,a2F)
_(r,oRF)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx18_XC_19";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx18_XC_19();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/my_pages/components/modal-info/modal-info.wxml'] = [$gwx18_XC_19, './pages/my_pages/components/modal-info/modal-info.wxml'];else __wxAppCode__['pages/my_pages/components/modal-info/modal-info.wxml'] = $gwx18_XC_19( './pages/my_pages/components/modal-info/modal-info.wxml' );
	;__wxRoute = "pages/my_pages/components/modal-info/modal-info";__wxRouteBegin = true;__wxAppCurrentFile__="pages/my_pages/components/modal-info/modal-info.js";define("pages/my_pages/components/modal-info/modal-info.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";new(require("../../../../bases/component").JDComponent)({properties:{modalInfoData:{type:Object,value:{show:!1,title:"",confirmText:"",cancelText:"",content:[{subTitle:"",subContent:[]}]}}},methods:{confirmEve:function(){this.triggerEvent("confirm")},cancelEve:function(){this.triggerEvent("cancel")}}});
},{isPage:false,isComponent:true,currentFile:'pages/my_pages/components/modal-info/modal-info.js'});require("pages/my_pages/components/modal-info/modal-info.js");$gwx18_XC_20=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx18_XC_20 || [];
function gz$gwx18_XC_20_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx18_XC_20_1)return __WXML_GLOBAL__.ops_cached.$gwx18_XC_20_1
__WXML_GLOBAL__.ops_cached.$gwx18_XC_20_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx18_XC_20_1);return __WXML_GLOBAL__.ops_cached.$gwx18_XC_20_1
}
__WXML_GLOBAL__.ops_set.$gwx18_XC_20=z;
__WXML_GLOBAL__.ops_init.$gwx18_XC_20=true;
var x=['./pages/my_pages/coupon/coupon.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx18_XC_20_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx18_XC_20";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx18_XC_20();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/my_pages/coupon/coupon.wxml'] = [$gwx18_XC_20, './pages/my_pages/coupon/coupon.wxml'];else __wxAppCode__['pages/my_pages/coupon/coupon.wxml'] = $gwx18_XC_20( './pages/my_pages/coupon/coupon.wxml' );
	;__wxRoute = "pages/my_pages/coupon/coupon";__wxRouteBegin = true;__wxAppCurrentFile__="pages/my_pages/coupon/coupon.js";define("pages/my_pages/coupon/coupon.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){if(e&&e.__esModule)return e;var r={};if(null!=e)for(var o in e)Object.prototype.hasOwnProperty.call(e,o)&&(r[o]=e[o]);return r.default=e,r}var r=e(require("../../../bases/page.js")),o=e(require("../../../common/fe_report/usability.js"));new r.JDPage({onLoad:function(){var e="";try{var r=getCurrentPages();e=r[r.length-2].route}catch(e){console.error(e)}try{o.umpBiz({result:1,message:"path："+e,operation:"24",source:0,bizid:"1359"},9)}catch(e){console.error(e)}this.$goto("/pages/my_pages/coupon_jd/coupon","redirectTo")}});
},{isPage:true,isComponent:true,currentFile:'pages/my_pages/coupon/coupon.js'});require("pages/my_pages/coupon/coupon.js");$gwx18_XC_21=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx18_XC_21 || [];
function gz$gwx18_XC_21_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx18_XC_21_1)return __WXML_GLOBAL__.ops_cached.$gwx18_XC_21_1
__WXML_GLOBAL__.ops_cached.$gwx18_XC_21_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[7],[3,'loading']]])
Z([3,'dj_shop'])
Z([[2,'&&'],[[2,'&&'],[[2,'>'],[[6],[[7],[3,'shopList']],[3,'length']],[1,0]],[[6],[[7],[3,'shopList']],[1,0]]],[[2,'>'],[[6],[[6],[[7],[3,'shopList']],[1,0]],[3,'length']],[1,0]]])
Z([3,'shopListArr'])
Z([[7],[3,'shopList']])
Z([[7],[3,'shopListArr']])
Z([[6],[[7],[3,'item']],[3,'id']])
Z([3,'gotoMendianPage'])
Z([3,'dj_shop_item'])
Z([[6],[[7],[3,'item']],[3,'storeId']])
Z([[6],[[7],[3,'item']],[3,'venderId']])
Z([[6],[[7],[3,'item']],[3,'deliveryTime']])
Z([[2,'&&'],[[2,'&&'],[[2,'>'],[[6],[[7],[3,'outShopList']],[3,'length']],[1,0]],[[6],[[7],[3,'outShopList']],[[2,'-'],[[6],[[7],[3,'outShopList']],[3,'length']],[1,1]]]],[[2,'>'],[[6],[[6],[[7],[3,'outShopList']],[[2,'-'],[[6],[[7],[3,'outShopList']],[3,'length']],[1,1]]],[3,'length']],[1,0]]])
Z(z[12])
Z([[7],[3,'adid']])
Z([[7],[3,'areaid']])
Z([3,'onCloseAddressLayer'])
Z([3,'onSwitchAddress'])
Z([[7],[3,'latitude']])
Z([[7],[3,'longitude']])
Z([[7],[3,'mode']])
Z([[7],[3,'showAddressLayerFlag']])
Z([3,'true'])
Z([3,'ztY2yT7xODa3FbXcY8emngTZIzEfI8HVxM4hVSgg7R/6ikprMmrVtZxY784z/0LoOvfdUZx5yx6GpEigjlj0w2SD9syzXIIfbPJtURkWoqg\x3d'])
})(__WXML_GLOBAL__.ops_cached.$gwx18_XC_21_1);return __WXML_GLOBAL__.ops_cached.$gwx18_XC_21_1
}
__WXML_GLOBAL__.ops_set.$gwx18_XC_21=z;
__WXML_GLOBAL__.ops_init.$gwx18_XC_21=true;
var x=['./pages/my_pages/coupon_daojia_shoplist/coupon_daojia_shoplist.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx18_XC_21_1()
var x7F=_v()
_(r,x7F)
if(_oz(z,0,e,s,gg)){x7F.wxVkey=1
var o8F=_n('view')
var hAG=_n('view')
_rz(z,hAG,'class',1,e,s,gg)
var oBG=_v()
_(hAG,oBG)
if(_oz(z,2,e,s,gg)){oBG.wxVkey=1
var cCG=_v()
_(oBG,cCG)
var oDG=function(aFG,lEG,tGG,gg){
var bIG=_v()
_(tGG,bIG)
var oJG=function(oLG,xKG,fMG,gg){
var hOG=_mz(z,'view',['bindtap',7,'class',1,'data-store-id',2,'data-venderId',3],[],oLG,xKG,gg)
var oPG=_v()
_(hOG,oPG)
if(_oz(z,11,oLG,xKG,gg)){oPG.wxVkey=1
}
oPG.wxXCkey=1
_(fMG,hOG)
return fMG
}
bIG.wxXCkey=2
_2z(z,5,oJG,aFG,lEG,gg,bIG,'item','index','{{item.id}}')
return tGG
}
cCG.wxXCkey=2
_2z(z,4,oDG,e,s,gg,cCG,'shopListArr','index','')
}
else{oBG.wxVkey=2
}
oBG.wxXCkey=1
_(o8F,hAG)
var f9F=_v()
_(o8F,f9F)
if(_oz(z,12,e,s,gg)){f9F.wxVkey=1
}
var c0F=_v()
_(o8F,c0F)
if(_oz(z,13,e,s,gg)){c0F.wxVkey=1
}
f9F.wxXCkey=1
c0F.wxXCkey=1
_(x7F,o8F)
}
var cQG=_mz(z,'AddressLayer',['loadAddressList',-1,'adid',14,'areaid',1,'bind:closeAddress',2,'bind:switchAddress',3,'latitude',4,'longitude',5,'mode',6,'showAddressLayerFlag',7,'showOverseaTabBar',8,'token',9],[],e,s,gg)
_(r,cQG)
x7F.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx18_XC_21";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx18_XC_21();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/my_pages/coupon_daojia_shoplist/coupon_daojia_shoplist.wxml'] = [$gwx18_XC_21, './pages/my_pages/coupon_daojia_shoplist/coupon_daojia_shoplist.wxml'];else __wxAppCode__['pages/my_pages/coupon_daojia_shoplist/coupon_daojia_shoplist.wxml'] = $gwx18_XC_21( './pages/my_pages/coupon_daojia_shoplist/coupon_daojia_shoplist.wxml' );
	;__wxRoute = "pages/my_pages/coupon_daojia_shoplist/coupon_daojia_shoplist";__wxRouteBegin = true;__wxAppCurrentFile__="pages/my_pages/coupon_daojia_shoplist/coupon_daojia_shoplist.js";define("pages/my_pages/coupon_daojia_shoplist/coupon_daojia_shoplist.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var o in e)Object.prototype.hasOwnProperty.call(e,o)&&(t[o]=e[o]);return t.default=e,t}function t(e,t,o){return t in e?Object.defineProperty(e,t,{value:o,enumerable:!0,configurable:!0,writable:!0}):e[t]=o,e}var o=function(){function e(e,t){var o=[],a=!0,i=!1,s=void 0;try{for(var d,r=e[Symbol.iterator]();!(a=(d=r.next()).done)&&(o.push(d.value),!t||o.length!==t);a=!0);}catch(e){i=!0,s=e}finally{try{!a&&r.return&&r.return()}finally{if(i)throw s}}return o}return function(t,o){if(Array.isArray(t))return t;if(Symbol.iterator in Object(t))return e(t,o);throw new TypeError("Invalid attempt to destructure non-iterable instance")}}(),a=require("../../../bases/page.js"),i=e(require("../../../common/user_info")),s=require("../../../common/location_daojia"),d=e(require("./model")),r=e(require("../../../common/fe_report/usability.js")),n=require("../../../common/utils.js"),u=require("./utils.js");new a.JDPage({data:{loading:!0,addressName:"北京朝阳区三环到四环之间",showAddressLayerFlag:!1,shopList:[],outShopList:[],longitude:116.468369,latitude:40.003948,areaid:"1_72_2819_0",adid:0},customData:{venderId:0,batchId:0,couponKind:0,useDimension:0,nowPage:1,isLoadShopList:!1,lock:!1},onShow:function(){var e=wx.getLaunchOptionsSync?wx.getLaunchOptionsSync():{},t=e.path,o=void 0===t?"pages/my_pages/coupon_daojia_shoplist/coupon_daojia_shoplist":t,a=e.query,i=void 0===a?{}:a;u.logUtilIns.pv({pageId:"W_jdgwxcx_CouponPurchase",pname:o,pparam:(0,n.querystr)(i)})},onLoad:function(e){var t=e.venderId,o=void 0===t?0:t,a=e.batchId,i=void 0===a?0:a,s=e.couponKind,d=void 0===s?0:s,r=e.useDimension,n=void 0===r?0:r;this.customData={venderId:o,batchId:i,couponKind:d,useDimension:n},this.initAddress()},onSwitchAddress:function(e){var o=this;console.log("Switch",e.detail);var a=e.detail,i=a.addressName,r=void 0===i?"":i,n=a.areaName,c=void 0===n?"":n,h=a.latitude,p=void 0===h?0:h,l=a.longitude,g=void 0===l?0:l,v=a.areaId,m=void 0===v?0:v,I=a.addressId,L=void 0===I?0:I;if(r||c){var f=c.replace(/_/g,"");this.setData({addressName:r||f})}if(Object.assign(this.customData,{nowPage:1,isLoadShopList:!1}),(0,s.setLocation)({latitude:p,longitude:g,addressId:L,addressName:r,areaId:m,areaName:c}),p&&g){var _=this.customData,S=_.venderId,D=_.batchId,w=_.couponKind,y=_.nowPage;d.shopList({page:y,pageSize:10,venderId:S,batchId:D,longitude:g,latitude:p,couponKind:w},{area:m}).then(function(e){if(0==e.code){var a,i=e.shopList,s=void 0===i?[]:i,d=e.outShopList;e.count>10&&(o.customData.isLoadShopList=!0),o.setData((a={},t(a,"shopList[0]",s),t(a,"outShopList[0]",d),a)),u.logUtilIns.exposure({eid:"W_jdgwxcx_CouponPurchase_StoreExpo",eparam:{shopList:s.map(function(e){return{venderId:e.venderId,storeId:e.storeId}}),batchId:D}})}else o.setData({shopList:[],outShopList:[]})}).catch(function(){o.setData({shopList:[],outShopList:[]})})}else this.setData({shopList:[],outShopList:[]})},onCloseAddressLayer:function(e){console.log(e.detail),this.setData({showAddressLayerFlag:!1})},initAddress:function(){var e=this;(0,s.getLocation)({slientAuth:!0}).then(function(e){throw console.log(e),e}).catch(function(a){console.log(a);var r=a||{},n=r.addressName,c=void 0===n?"":n,h=r.areaId,p=void 0===h?"":h,l=r.addressId,g=void 0===l?0:l,v=r.longitude,m=void 0===v?0:v,I=r.latitude,L=void 0===I?0:I,f=r.areaName,_=void 0===f?"":f;if(!m&&!c&&!_){var S=i.getAddress();c=S.addressName||"",p=S.areaId||"1_72_2819_0",g=S.addressId||0;var D=S.coordinate||"";_=S.areaName||"北京_ 朝阳区_三环到四环之间_";var w=D.split(","),y=o(w,2),b=y[0];m=void 0===b?0:b;var x=y[1];L=void 0===x?0:x;var j=_.replace(/_/g,"");c=c||j,(0,s.setLocation)({latitude:L,longitude:m,addressId:g,addressName:c,areaId:p,areaName:_})}var A=e.customData,P=A.venderId,N=A.batchId,K=A.couponKind;d.shopList({page:1,pageSize:10,venderId:P,batchId:N,longitude:m,latitude:L,couponKind:K},{area:p}).then(function(o){if(e.setData({loading:!1}),o&&0==o.code){var a,i=o.shopList,s=void 0===i?[]:i,d=o.outShopList;o.count>10&&(e.customData.isLoadShopList=!0),e.setData((a={},t(a,"shopList[0]",s),t(a,"outShopList[0]",d),a)),u.logUtilIns.exposure({eid:"W_jdgwxcx_CouponPurchase_StoreExpo",eparam:{shopList:s.map(function(e){return{venderId:e.venderId,storeId:e.storeId}}),batchId:N}})}}),Object.assign(e.customData,{nowPage:1,isLoadShopList:!1}),e.setData({addressName:c,mode:2,showAddressLayerFlag:!1,adid:g,areaid:p,longitude:+m,latitude:+L})})},loadShoplist:function(){var e=this,o=this.customData,a=o.venderId,i=o.batchId,s=o.couponKind,r=o.isLoadShopList,n=o.lock,c=o.nowPage;if(r&&!n){var h=this.data,p=h.longitude,l=void 0===p?0:p,g=h.latitude,v=void 0===g?0:g,m=h.areaid,I=c+1;this.customData.lock=!0,d.shopList({page:I,pageSize:10,venderId:a,batchId:i,longitude:l,latitude:v,couponKind:s},{area:m}).then(function(o){if(e.customData.lock=!1,0==o.code){var a=o.shopList,s=void 0===a?[]:a,d=o.outShopList;o.count<=10*I&&(e.customData.isLoadShopList=!1),e.customData.nowPage+=1,s&&s.length>0&&e.setData(t({},"shopList["+(I-1)+"]",s)),d&&d.length>0&&e.setData(t({},"outShopList["+(I-1)+"]",d)),u.logUtilIns.exposure({eid:"W_jdgwxcx_CouponPurchase_StoreExpo",eparam:{shopList:s.map(function(e){return{venderId:e.venderId,storeId:e.storeId}}),batchId:i}})}}).catch(function(){e.customData.lock=!1})}},toggleShowAddressLayerFlag:function(){this.setData({showAddressLayerFlag:!this.data.showAddressLayerFlag}),u.logUtilIns.click({eid:"W_jdgwxcx_CouponPurchase_ModifyAddress"})},gotoMendianPage:function(e){var t=e.currentTarget.dataset,o=t.venderid,a=t.storeId,i=this.customData,s=i.batchId,d=i.useDimension,n=i.couponKind,c=d&&Array.from(d).reverse(),h=c&&c[12]&&"A"==c[12];3!=n&&1!=n||!h?this.$goto("/pages/mendianStore/pages/index/index",{venderId:o,storeId:a}):this.$goto("/pages/mendianStore/pages/mergeOrder/mergeOrder",{venderId:o,storeId:a,promotionId:s,promotionType:2});try{o&&0!=o&&-1!=o||r.umpBiz({result:1,message:"storeId: "+a+";batchId: "+s,operation:"21",source:0,bizid:"1359"},9)}catch(e){console.error(e)}u.logUtilIns.click({eid:"W_jdgwxcx_CouponPurchase_Store",eparam:{venderId:o,storeId:a}})}});
},{isPage:true,isComponent:true,currentFile:'pages/my_pages/coupon_daojia_shoplist/coupon_daojia_shoplist.js'});require("pages/my_pages/coupon_daojia_shoplist/coupon_daojia_shoplist.js");$gwx18_XC_22=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx18_XC_22 || [];
function gz$gwx18_XC_22_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx18_XC_22_1)return __WXML_GLOBAL__.ops_cached.$gwx18_XC_22_1
__WXML_GLOBAL__.ops_cached.$gwx18_XC_22_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'nomorepage']],[[6],[[7],[3,'accountInfo']],[3,'isShow']]])
Z([[6],[[7],[3,'accountInfo']],[3,'isShowAssetsTransferBtn']])
})(__WXML_GLOBAL__.ops_cached.$gwx18_XC_22_1);return __WXML_GLOBAL__.ops_cached.$gwx18_XC_22_1
}
__WXML_GLOBAL__.ops_set.$gwx18_XC_22=z;
__WXML_GLOBAL__.ops_init.$gwx18_XC_22=true;
var x=['./pages/my_pages/coupon_jd/components/coupon-account/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx18_XC_22_1()
var lSG=_v()
_(r,lSG)
if(_oz(z,0,e,s,gg)){lSG.wxVkey=1
var aTG=_v()
_(lSG,aTG)
if(_oz(z,1,e,s,gg)){aTG.wxVkey=1
}
aTG.wxXCkey=1
}
lSG.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx18_XC_22";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx18_XC_22();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/my_pages/coupon_jd/components/coupon-account/index.wxml'] = [$gwx18_XC_22, './pages/my_pages/coupon_jd/components/coupon-account/index.wxml'];else __wxAppCode__['pages/my_pages/coupon_jd/components/coupon-account/index.wxml'] = $gwx18_XC_22( './pages/my_pages/coupon_jd/components/coupon-account/index.wxml' );
	;__wxRoute = "pages/my_pages/coupon_jd/components/coupon-account/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/my_pages/coupon_jd/components/coupon-account/index.js";define("pages/my_pages/coupon_jd/components/coupon-account/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function o(o){if(o&&o.__esModule)return o;var t={};if(null!=o)for(var n in o)Object.prototype.hasOwnProperty.call(o,n)&&(t[n]=o[n]);return t.default=o,t}function t(o){return o&&o.__esModule?o:{default:o}}var n=require("../../../../../common/wqvue/indexv1.2"),e=t(require("../../../../../common/wxcontext")),c=o(require("../../common/model")),r=o(require("../../../../../common/toast/toast")),i=require("../../common/utils"),s=t(require("../../../../../api/Ptag/report_manager_wqvue")),a={props:{msgList:{type:Array},useablenum:{type:Number},nomorepage:{type:Boolean}},store:function(){return{state:{accountInfo:{opt:-1,targetPin:"",curPinType:0,otherPin:"",otherNick:"",otherPinType:0,isShow:!1,couponNum:0,isShowAssetsTransferBtn:!0,imgurl:"https://img11.360buyimg.com/jdphoto/s120x122_jfs/t5683/191/7076936752/5123/834e5571/596dd62bN7a8affc5.png"}},actions:{}}},data:{env:(0,i.getEnv)()},computed:{},created:function(){},mounted:function(){},methods:{initPage:function(){var o=this,t=this.env;"jxwxapp"!=t&&"jdwxapp"!=t&&"weixin"!=t&&"qq"!=t||c.queryUserInfo(o.useablenum).then(function(t){Object.assign(o.accountInfo,t),o.$root.accountInfo.opt=t.opt,o.$root.accountInfo.curPinType=t.curPinType,c.queryUserAllPinInfo(t.otherPin).then(function(t){t.imgurl&&(o.accountInfo.imgurl=t.imgurl),o.accountInfo.otherNick=t.nick})})},changeAccountEvent:function(){var o=this;c.changeAccount(o.accountInfo.otherPin).then(function(t){0==t.retcode?(r.show({icon:r.ICON.SUCCESS,content:"账号切换成功"}),o.$root.loadData()):r.show({icon:r.ICON.ERROR,content:"账号切换失败，请稍后重试"})}).catch(function(o){r.show({icon:r.ICON.ERROR,content:"账号切换失败，请稍后重试"})}),s.default.addPtag("7155.11.29")},gotoAssetsTransfer:function(){var o=this.accountInfo;e.default.isXCX?(getApp().isCouponListNeedRefresh=!0,this.$goto("/pages/h5/index",{url:"https://wqs.jd.com/my/assetstransfer.shtml?rurl="+encodeURIComponent("/pages/my_pages/coupon/coupon?assetstoast=show")+"&sceneid=521194305&desPin="+o.targetPin+"&curPinType="+o.curPinType})):window.location.href=e.default.JD.url.getPageUrl("https://wqs.jd.com/my/assetstransfer.shtml?rurl="+encodeURIComponent(location.protocol+"//"+location.host+location.pathname+"?assetstoast=show")+"&sceneid=521194305&desPin="+o.targetPin+"&curPinType="+o.curPinType),s.default.addPtag("7155.11.30")},showAccountTipsInfo:function(){0==this.accountInfo.otherPinType?this.$root.modal.show({icon:this.$root.modal.ICON_WARN,content:"该账号是您已绑定的京东账号，已绑定至当前微信账号。切换至该账号后，可查看订单物流信息和使用优惠券、京豆等资产，并可享受完整京东特权。",btns:[{name:"确定",color:"#e93b3d"}]}):this.$root.modal.show({icon:this.$root.modal.ICON_WARN,content:"临时京东账号是微信为您分配的临时账号，该账号仅可用于快捷购物，不可享受完整京东会员特权。",btns:[{name:"确定",color:"#e93b3d"}]})}}};new n.WqComponent(a,"coupon-account");
},{isPage:false,isComponent:true,currentFile:'pages/my_pages/coupon_jd/components/coupon-account/index.js'});require("pages/my_pages/coupon_jd/components/coupon-account/index.js");$gwx18_XC_23=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx18_XC_23 || [];
function gz$gwx18_XC_23_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx18_XC_23_1)return __WXML_GLOBAL__.ops_cached.$gwx18_XC_23_1
__WXML_GLOBAL__.ops_cached.$gwx18_XC_23_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx18_XC_23_1);return __WXML_GLOBAL__.ops_cached.$gwx18_XC_23_1
}
__WXML_GLOBAL__.ops_set.$gwx18_XC_23=z;
__WXML_GLOBAL__.ops_init.$gwx18_XC_23=true;
var x=['./pages/my_pages/coupon_jd/components/coupon-empty/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx18_XC_23_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx18_XC_23";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx18_XC_23();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/my_pages/coupon_jd/components/coupon-empty/index.wxml'] = [$gwx18_XC_23, './pages/my_pages/coupon_jd/components/coupon-empty/index.wxml'];else __wxAppCode__['pages/my_pages/coupon_jd/components/coupon-empty/index.wxml'] = $gwx18_XC_23( './pages/my_pages/coupon_jd/components/coupon-empty/index.wxml' );
	;__wxRoute = "pages/my_pages/coupon_jd/components/coupon-empty/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/my_pages/coupon_jd/components/coupon-empty/index.js";define("pages/my_pages/coupon_jd/components/coupon-empty/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../common/wqvue/indexv1.2"),e={props:{msgList:{type:Array}},store:function(){return{state:{},actions:{}}},data:{},computed:{},created:function(){},methods:{}};new t.WqComponent(e,"coupon-empty");
},{isPage:false,isComponent:true,currentFile:'pages/my_pages/coupon_jd/components/coupon-empty/index.js'});require("pages/my_pages/coupon_jd/components/coupon-empty/index.js");$gwx18_XC_24=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx18_XC_24 || [];
function gz$gwx18_XC_24_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx18_XC_24_1)return __WXML_GLOBAL__.ops_cached.$gwx18_XC_24_1
__WXML_GLOBAL__.ops_cached.$gwx18_XC_24_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx18_XC_24_1);return __WXML_GLOBAL__.ops_cached.$gwx18_XC_24_1
}
__WXML_GLOBAL__.ops_set.$gwx18_XC_24=z;
__WXML_GLOBAL__.ops_init.$gwx18_XC_24=true;
var x=['./pages/my_pages/coupon_jd/components/coupon-error/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx18_XC_24_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx18_XC_24";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx18_XC_24();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/my_pages/coupon_jd/components/coupon-error/index.wxml'] = [$gwx18_XC_24, './pages/my_pages/coupon_jd/components/coupon-error/index.wxml'];else __wxAppCode__['pages/my_pages/coupon_jd/components/coupon-error/index.wxml'] = $gwx18_XC_24( './pages/my_pages/coupon_jd/components/coupon-error/index.wxml' );
	;__wxRoute = "pages/my_pages/coupon_jd/components/coupon-error/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/my_pages/coupon_jd/components/coupon-error/index.js";define("pages/my_pages/coupon_jd/components/coupon-error/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../common/wqvue/indexv1.2"),t=function(e){return e&&e.__esModule?e:{default:e}}(require("../../../../../api/Ptag/report_manager_wqvue")),r={props:{errorMsg:{type:String}},store:function(){return{state:{},actions:{}}},data:{},computed:{},created:function(){},methods:{refresh:function(){this.$root.loadData(),t.default.addPtag("7155.11.31")}}};new e.WqComponent(r,"coupon-error");
},{isPage:false,isComponent:true,currentFile:'pages/my_pages/coupon_jd/components/coupon-error/index.js'});require("pages/my_pages/coupon_jd/components/coupon-error/index.js");$gwx18_XC_25=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx18_XC_25 || [];
function gz$gwx18_XC_25_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx18_XC_25_1)return __WXML_GLOBAL__.ops_cached.$gwx18_XC_25_1
__WXML_GLOBAL__.ops_cached.$gwx18_XC_25_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'filterDetailToggle']])
Z([3,'tabIdx'])
Z([[7],[3,'filterList']])
Z([3,'name'])
Z([[2,'=='],[[7],[3,'filterTabIndex']],[[7],[3,'tabIdx']]])
Z([[2,'=='],[[7],[3,'filterTabIndex']],[1,3]])
})(__WXML_GLOBAL__.ops_cached.$gwx18_XC_25_1);return __WXML_GLOBAL__.ops_cached.$gwx18_XC_25_1
}
__WXML_GLOBAL__.ops_set.$gwx18_XC_25=z;
__WXML_GLOBAL__.ops_init.$gwx18_XC_25=true;
var x=['./pages/my_pages/coupon_jd/components/coupon-filter/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx18_XC_25_1()
var oXG=_v()
_(r,oXG)
if(_oz(z,0,e,s,gg)){oXG.wxVkey=1
var xYG=_n('view')
var f1G=_v()
_(xYG,f1G)
var c2G=function(o4G,h3G,c5G,gg){
var l7G=_v()
_(c5G,l7G)
if(_oz(z,4,o4G,h3G,gg)){l7G.wxVkey=1
}
l7G.wxXCkey=1
return c5G
}
f1G.wxXCkey=2
_2z(z,2,c2G,e,s,gg,f1G,'item','tabIdx','name')
var oZG=_v()
_(xYG,oZG)
if(_oz(z,5,e,s,gg)){oZG.wxVkey=1
}
oZG.wxXCkey=1
_(oXG,xYG)
}
oXG.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx18_XC_25";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx18_XC_25();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/my_pages/coupon_jd/components/coupon-filter/index.wxml'] = [$gwx18_XC_25, './pages/my_pages/coupon_jd/components/coupon-filter/index.wxml'];else __wxAppCode__['pages/my_pages/coupon_jd/components/coupon-filter/index.wxml'] = $gwx18_XC_25( './pages/my_pages/coupon_jd/components/coupon-filter/index.wxml' );
	;__wxRoute = "pages/my_pages/coupon_jd/components/coupon-filter/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/my_pages/coupon_jd/components/coupon-filter/index.js";define("pages/my_pages/coupon_jd/components/coupon-filter/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../common/wqvue/indexv1.2"),t=require("../../common/utils"),i=require("../../common/config"),a=function(e){return e&&e.__esModule?e:{default:e}}(require("../../../../../api/Ptag/report_manager_wqvue")),s=require("../../common/reportManager"),n=(0,t.getEnv)(),r={props:{currentPage:{type:Number},firstDataLoaded:{type:Boolean},isHideMailInWxapp:{type:Number},isHideBaiTiaoInJxWxapp:{type:Number}},store:function(){return{state:{filterDetailToggle:!1,filterTabIndex:0,filterList:[{name:"类型",selectedIndex:0,status:"jxwxapp"==n?i.FILTER_TYPES_JXWXAPP:"jdwxapp"==n?i.FILTER_TYPES_JDWXAPP:i.FILTER_TYPES},{name:"状态",selectedIndex:0,status:i.FILTER_STATE},{name:"优惠力度",selectedIndex:0,status:i.FILTER_DISCOUNT}]},actions:{}}},data:{},watch:{isHideMailInWxapp:function(e,t){1!=e||"jxwxapp"!=n&&"jdwxapp"!=n||(this.filterList[0].status="jxwxapp"==n?i.FILTER_TYPES.filter(function(e){return i.FILTER_TYPES_JXWXAPP_ARR.has(e.key)}):i.FILTER_TYPES.filter(function(e){return i.FILTER_TYPES_JDWXAPP_ARR.has(e.key)}))},isHideBaiTiaoInJxWxapp:function(e,t){1==e&&"jxwxapp"==n&&"jxwxapp"==n&&(this.filterList[0].status=i.FILTER_TYPES.filter(function(e){return i.FILTER_TYPES_JXWXAPP_ARR.has(e.key)}))}},computed:{},created:function(){},methods:{switchFilterTab:function(e){var t=e.currentTarget.dataset.tabIdx;t!=this.filterTabIndex?(this.filterDetailToggle=!0,this.filterTabIndex=t):this.filterDetailToggle=!this.filterDetailToggle,this.$emit("emitEvent",{eventName:"toggleMask",param:{maskToggle:this.filterDetailToggle}});var i=["7155.11.18","7155.11.19","7155.11.20","7155.11.21"][t];a.default.addPtag(i)},resetFilter:function(){this.filterList[0].selectedIndex=0,this.filterList[1].selectedIndex=0,this.filterList[2].selectedIndex=0},selectFilterItem:function(e){var t=e.currentTarget.dataset,i=t.tabIdx,s=t.index;this.filterList[i].selectedIndex=s;var n=this.filterList[0].status[this.filterList[0].selectedIndex].data||[],r=this.filterList[1].status[this.filterList[1].selectedIndex].data||0,l=this.filterList[2].status[this.filterList[2].selectedIndex].key;this.$emit("emitEvent",{eventName:"selectFilter",param:{typeIncludeList:n,useableStatus:r,sortKey:l}}),this.filterDetailToggle=!1,a.default.addPtag("7155.11.25")},gotoExchangeCoupon:function(){this.filterDetailToggle=!1,(0,s.reportClick)({eid:"W_jdgwxcx_MyJDCouponList_topExchangeCode",pageId:"W_jdgwxcx_MyJDCouponList"}),this.$emit("emitEvent",{eventName:"gotoExchangeCoupon"})},showCouponRule:function(){this.filterDetailToggle=!1,this.$emit("emitEvent",{eventName:"toggleMask",param:{maskToggle:!1}}),this.$root.modal.show(i.COUPON_USE_RULE),a.default.addPtag("7155.11.23"),(0,s.reportClick)({eid:"W_jdgwxcx_MyJDCouponList_useRules"})}}};new e.WqComponent(r,"coupon-tab");
},{isPage:false,isComponent:true,currentFile:'pages/my_pages/coupon_jd/components/coupon-filter/index.js'});require("pages/my_pages/coupon_jd/components/coupon-filter/index.js");$gwx18_XC_26=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx18_XC_26 || [];
function gz$gwx18_XC_26_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx18_XC_26_1)return __WXML_GLOBAL__.ops_cached.$gwx18_XC_26_1
__WXML_GLOBAL__.ops_cached.$gwx18_XC_26_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'list']])
Z([3,'couponid'])
Z([[6],[[7],[3,'item']],[3,'isFilterShow']])
Z([3,'touchend'])
Z([3,'touchmove'])
Z([3,'touchstart'])
Z([a,[3,'coupon_item animate '],[[2,'?:'],[[6],[[7],[3,'item']],[3,'isShowDeleteBtn']],[1,'delete'],[1,'']],[3,' '],[[2,'?:'],[[2,'=='],[[7],[3,'mode']],[1,'manage']],[1,'select'],[1,'']]])
Z([[6],[[7],[3,'item']],[3,'batchid']])
Z([[6],[[7],[3,'item']],[3,'conerStr']])
Z([[7],[3,'index']])
Z([[6],[[7],[3,'item']],[3,'tabIndex']])
Z([a,[3,'xcoupon '],[[6],[[7],[3,'item']],[3,'colorClass']],z[6][3],[[2,'?:'],[[6],[[7],[3,'item']],[3,'disabled']],[1,'disabled'],[1,'']]])
Z([3,'gotoUse'])
Z([a,[3,'xcoupon_main '],[[2,'?:'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'=='],[[6],[[7],[3,'item']],[3,'couponTypeNum']],[1,1]],[[6],[[7],[3,'item']],[3,'extInfo']]],[[2,'=='],[[6],[[6],[[7],[3,'item']],[3,'extInfo']],[3,'business_label']],[1,'224']]],[[2,'=='],[[6],[[6],[[7],[3,'item']],[3,'extInfo']],[3,'user_label']],[1,'100-1']]],[1,'plus_coupon'],[1,'']]])
Z(z[7])
Z(z[8])
Z(z[9])
Z(z[10])
Z([[6],[[7],[3,'item']],[3,'businessTagText']])
Z(z[8])
Z([[6],[[7],[3,'item']],[3,'rightTagClass']])
Z([a,[3,'xcoupon_price '],z[13][2]])
Z([[2,'||'],[[2,'||'],[[2,'=='],[[6],[[7],[3,'item']],[3,'couponTypeNum']],[1,2]],[[2,'=='],[[6],[[7],[3,'item']],[3,'couponTypeNum']],[1,10]]],[[2,'=='],[[6],[[7],[3,'item']],[3,'couponTypeNum']],[1,14]]])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'couponTypeNum']],[1,7]])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'couponTypeNum']],[1,8]])
Z([[2,'=='],[[6],[[6],[[6],[[7],[3,'item']],[3,'discountInfo']],[3,'info']],[3,'length']],[1,1]])
Z([[2,'>'],[[6],[[6],[[6],[[7],[3,'item']],[3,'discountInfo']],[3,'info']],[3,'length']],[1,1]])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'couponTypeNum']],[1,12]])
Z([3,'single_range'])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'discount']],[1,'0']])
Z([[2,'!='],[[6],[[7],[3,'item']],[3,'discount']],[1,'0']])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'item']],[3,'extInfo']],[[2,'=='],[[6],[[6],[[7],[3,'item']],[3,'extInfo']],[3,'bt_installment_type']],[1,4]]],[[6],[[6],[[7],[3,'item']],[3,'extInfo']],[3,'bt_installment']]])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'item']],[3,'extInfo']],[[2,'=='],[[6],[[6],[[7],[3,'item']],[3,'extInfo']],[3,'bt_installment_type']],[1,5]]],[[6],[[6],[[7],[3,'item']],[3,'extInfo']],[3,'bt_installment']]])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'item']],[3,'extInfo']],[[2,'=='],[[6],[[6],[[7],[3,'item']],[3,'extInfo']],[3,'bt_installment_type']],[1,6]]],[[6],[[6],[[7],[3,'item']],[3,'extInfo']],[3,'bt_installment']]])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'couponTypeNum']],[1,15]])
Z(z[28])
Z([[2,'>'],[[6],[[7],[3,'item']],[3,'quota']],[1,0]])
Z([[6],[[7],[3,'item']],[3,'mmjHigh']])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'=='],[[6],[[7],[3,'item']],[3,'couponTypeNum']],[1,1]],[[6],[[7],[3,'item']],[3,'extInfo']]],[[2,'=='],[[6],[[6],[[7],[3,'item']],[3,'extInfo']],[3,'business_label']],[1,'224']]],[[2,'=='],[[6],[[6],[[7],[3,'item']],[3,'extInfo']],[3,'user_label']],[1,'100-1']]])
Z(z[36])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'=='],[[6],[[7],[3,'item']],[3,'couponTypeNum']],[1,1]],[[6],[[7],[3,'item']],[3,'extInfo']]],[[2,'=='],[[6],[[6],[[7],[3,'item']],[3,'extInfo']],[3,'business_label']],[1,'224']]],[[2,'=='],[[6],[[6],[[7],[3,'item']],[3,'extInfo']],[3,'user_label']],[1,'118-1']]])
Z(z[36])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'=='],[[6],[[7],[3,'item']],[3,'couponTypeNum']],[1,16]],[[6],[[7],[3,'item']],[3,'extInfo']]],[[2,'=='],[[6],[[6],[[7],[3,'item']],[3,'extInfo']],[3,'business_label']],[1,'233']]],[[2,'=='],[[6],[[6],[[7],[3,'item']],[3,'extInfo']],[3,'user_label']],[1,'100-1']]])
Z(z[36])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'=='],[[6],[[7],[3,'item']],[3,'couponTypeNum']],[1,17]],[[6],[[7],[3,'item']],[3,'extInfo']]],[[2,'=='],[[6],[[6],[[7],[3,'item']],[3,'extInfo']],[3,'business_label']],[1,'233']]],[[2,'=='],[[6],[[6],[[7],[3,'item']],[3,'extInfo']],[3,'user_label']],[1,'118-1']]])
Z(z[36])
Z(z[36])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'=='],[[7],[3,'mode']],[1,'manage']],[[2,'=='],[[6],[[7],[3,'item']],[3,'shareCouponFlag']],[1,1]]],[[2,'=='],[[6],[[7],[3,'item']],[3,'coupontype']],[1,2]]],[[6],[[7],[3,'item']],[3,'extInfo']]],[[2,'||'],[[2,'=='],[[6],[[6],[[7],[3,'item']],[3,'extInfo']],[3,'user_label']],[1,'100-1']],[[2,'=='],[[6],[[6],[[7],[3,'item']],[3,'extInfo']],[3,'user_label']],[1,'100-2']]]])
Z([[6],[[7],[3,'item']],[3,'isShowMore']])
Z([[2,'&&'],[[2,'!=='],[[6],[[7],[3,'item']],[3,'timeoutStatus']],[1,'finish']],[[2,'||'],[[2,'||'],[[2,'&&'],[[2,'||'],[[2,'||'],[[2,'=='],[[6],[[7],[3,'item']],[3,'tabIndex']],[1,0]],[[2,'=='],[[6],[[7],[3,'item']],[3,'tabIndex']],[1,1]]],[[2,'=='],[[6],[[7],[3,'item']],[3,'tabIndex']],[[2,'-'],[1,1]]]],[[2,'||'],[[2,'&&'],[[2,'&&'],[[7],[3,'isShowWxcard']],[[6],[[7],[3,'item']],[3,'isShowAddWxCardBtn']]],[[2,'||'],[[6],[[7],[3,'item']],[3,'sign']],[[2,'=='],[[6],[[7],[3,'item']],[3,'wxadd']],[1,1]]]],[[2,'&&'],[[6],[[7],[3,'item']],[3,'extInfo']],[[2,'=='],[[6],[[6],[[7],[3,'item']],[3,'extInfo']],[3,'business_label']],[1,'600-1']]]]],[[6],[[7],[3,'item']],[3,'canBeShare']]],[[2,'=='],[[6],[[7],[3,'item']],[3,'state']],[1,10]]]])
Z([3,'xcoupon_opera'])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'||'],[[2,'||'],[[2,'=='],[[6],[[7],[3,'item']],[3,'tabIndex']],[1,0]],[[2,'=='],[[6],[[7],[3,'item']],[3,'tabIndex']],[1,1]]],[[2,'=='],[[6],[[7],[3,'item']],[3,'tabIndex']],[[2,'-'],[1,1]]]],[[7],[3,'isShowWxcard']]],[[6],[[7],[3,'item']],[3,'isShowAddWxCardBtn']]],[[2,'||'],[[6],[[7],[3,'item']],[3,'sign']],[[2,'=='],[[6],[[7],[3,'item']],[3,'wxadd']],[1,1]]]])
Z([3,'xcoupon_opera_item'])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'wxadd']],[1,1]])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'sign']],[[2,'=='],[[6],[[7],[3,'item']],[3,'createWxSjqCardAStatus']],[1,'done']]])
Z([3,'upWxSjqCardAddSucc'])
Z(z[7])
Z(z[8])
Z(z[9])
Z(z[10])
Z([[2,'||'],[[6],[[7],[3,'item']],[3,'send_coupon_merchant']],[1,'1509662491']])
Z([[6],[[7],[3,'item']],[3,'send_coupon_params']])
Z([[6],[[7],[3,'item']],[3,'sign']])
Z([[2,'&&'],[[2,'&&'],[[2,'||'],[[2,'||'],[[2,'=='],[[6],[[7],[3,'item']],[3,'tabIndex']],[1,0]],[[2,'=='],[[6],[[7],[3,'item']],[3,'tabIndex']],[1,1]]],[[2,'=='],[[6],[[7],[3,'item']],[3,'tabIndex']],[[2,'-'],[1,1]]]],[[6],[[7],[3,'item']],[3,'extInfo']]],[[2,'=='],[[6],[[6],[[7],[3,'item']],[3,'extInfo']],[3,'business_label']],[1,'600-1']]])
Z([[6],[[7],[3,'item']],[3,'canBeShare']])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'state']],[1,10]])
Z(z[65])
})(__WXML_GLOBAL__.ops_cached.$gwx18_XC_26_1);return __WXML_GLOBAL__.ops_cached.$gwx18_XC_26_1
}
__WXML_GLOBAL__.ops_set.$gwx18_XC_26=z;
__WXML_GLOBAL__.ops_init.$gwx18_XC_26=true;
var x=['./pages/my_pages/coupon_jd/components/coupon-list/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx18_XC_26_1()
var t9G=_v()
_(r,t9G)
var e0G=function(oBH,bAH,xCH,gg){
var fEH=_v()
_(xCH,fEH)
if(_oz(z,2,oBH,bAH,gg)){fEH.wxVkey=1
var cFH=_mz(z,'view',['bind:touchend',3,'bind:touchmove',1,'bind:touchstart',2,'class',3,'data-batchid',4,'data-conerstr',5,'data-index',6,'data-tab-index',7],[],oBH,bAH,gg)
var hGH=_n('view')
_rz(z,hGH,'class',11,oBH,bAH,gg)
var cIH=_mz(z,'view',['bindtap',12,'class',1,'data-batchid',2,'data-conerstr',3,'data-index',4,'data-tab-index',5],[],oBH,bAH,gg)
var oJH=_v()
_(cIH,oJH)
if(_oz(z,18,oBH,bAH,gg)){oJH.wxVkey=1
}
var lKH=_v()
_(cIH,lKH)
if(_oz(z,19,oBH,bAH,gg)){lKH.wxVkey=1
}
var aLH=_v()
_(cIH,aLH)
if(_oz(z,20,oBH,bAH,gg)){aLH.wxVkey=1
}
var eNH=_n('view')
_rz(z,eNH,'class',21,oBH,bAH,gg)
var bOH=_v()
_(eNH,bOH)
if(_oz(z,22,oBH,bAH,gg)){bOH.wxVkey=1
}
else if(_oz(z,23,oBH,bAH,gg)){bOH.wxVkey=2
}
else if(_oz(z,24,oBH,bAH,gg)){bOH.wxVkey=3
var oPH=_v()
_(bOH,oPH)
if(_oz(z,25,oBH,bAH,gg)){oPH.wxVkey=1
}
var xQH=_v()
_(bOH,xQH)
if(_oz(z,26,oBH,bAH,gg)){xQH.wxVkey=1
}
oPH.wxXCkey=1
xQH.wxXCkey=1
}
else if(_oz(z,27,oBH,bAH,gg)){bOH.wxVkey=4
var oRH=_n('view')
_rz(z,oRH,'class',28,oBH,bAH,gg)
var fSH=_v()
_(oRH,fSH)
if(_oz(z,29,oBH,bAH,gg)){fSH.wxVkey=1
}
var cTH=_v()
_(oRH,cTH)
if(_oz(z,30,oBH,bAH,gg)){cTH.wxVkey=1
}
var hUH=_v()
_(oRH,hUH)
if(_oz(z,31,oBH,bAH,gg)){hUH.wxVkey=1
}
var oVH=_v()
_(oRH,oVH)
if(_oz(z,32,oBH,bAH,gg)){oVH.wxVkey=1
}
var cWH=_v()
_(oRH,cWH)
if(_oz(z,33,oBH,bAH,gg)){cWH.wxVkey=1
}
fSH.wxXCkey=1
cTH.wxXCkey=1
hUH.wxXCkey=1
oVH.wxXCkey=1
cWH.wxXCkey=1
_(bOH,oRH)
}
else if(_oz(z,34,oBH,bAH,gg)){bOH.wxVkey=5
var oXH=_n('view')
_rz(z,oXH,'class',35,oBH,bAH,gg)
var lYH=_v()
_(oXH,lYH)
if(_oz(z,36,oBH,bAH,gg)){lYH.wxVkey=1
}
var aZH=_v()
_(oXH,aZH)
if(_oz(z,37,oBH,bAH,gg)){aZH.wxVkey=1
}
lYH.wxXCkey=1
aZH.wxXCkey=1
_(bOH,oXH)
}
else if(_oz(z,38,oBH,bAH,gg)){bOH.wxVkey=6
var t1H=_v()
_(bOH,t1H)
if(_oz(z,39,oBH,bAH,gg)){t1H.wxVkey=1
}
t1H.wxXCkey=1
}
else if(_oz(z,40,oBH,bAH,gg)){bOH.wxVkey=7
var e2H=_v()
_(bOH,e2H)
if(_oz(z,41,oBH,bAH,gg)){e2H.wxVkey=1
}
e2H.wxXCkey=1
}
else if(_oz(z,42,oBH,bAH,gg)){bOH.wxVkey=8
var b3H=_v()
_(bOH,b3H)
if(_oz(z,43,oBH,bAH,gg)){b3H.wxVkey=1
}
b3H.wxXCkey=1
}
else if(_oz(z,44,oBH,bAH,gg)){bOH.wxVkey=9
var o4H=_v()
_(bOH,o4H)
if(_oz(z,45,oBH,bAH,gg)){o4H.wxVkey=1
}
o4H.wxXCkey=1
}
else{bOH.wxVkey=10
var x5H=_v()
_(bOH,x5H)
if(_oz(z,46,oBH,bAH,gg)){x5H.wxVkey=1
}
x5H.wxXCkey=1
}
bOH.wxXCkey=1
_(cIH,eNH)
var tMH=_v()
_(cIH,tMH)
if(_oz(z,47,oBH,bAH,gg)){tMH.wxVkey=1
}
oJH.wxXCkey=1
lKH.wxXCkey=1
aLH.wxXCkey=1
tMH.wxXCkey=1
_(hGH,cIH)
var oHH=_v()
_(hGH,oHH)
if(_oz(z,48,oBH,bAH,gg)){oHH.wxVkey=1
var o6H=_v()
_(oHH,o6H)
if(_oz(z,49,oBH,bAH,gg)){o6H.wxVkey=1
var f7H=_n('view')
_rz(z,f7H,'class',50,oBH,bAH,gg)
var c8H=_v()
_(f7H,c8H)
if(_oz(z,51,oBH,bAH,gg)){c8H.wxVkey=1
var lCI=_n('view')
_rz(z,lCI,'class',52,oBH,bAH,gg)
var aDI=_v()
_(lCI,aDI)
if(_oz(z,53,oBH,bAH,gg)){aDI.wxVkey=1
}
else if(_oz(z,54,oBH,bAH,gg)){aDI.wxVkey=2
var tEI=_mz(z,'send-coupon',['bindcustomevent',55,'data-batchid',1,'data-conerstr',2,'data-index',3,'data-tab-index',4,'send_coupon_merchant',5,'send_coupon_params',6,'sign',7],[],oBH,bAH,gg)
_(aDI,tEI)
}
else{aDI.wxVkey=3
}
aDI.wxXCkey=1
aDI.wxXCkey=3
_(c8H,lCI)
}
var h9H=_v()
_(f7H,h9H)
if(_oz(z,63,oBH,bAH,gg)){h9H.wxVkey=1
}
var o0H=_v()
_(f7H,o0H)
if(_oz(z,64,oBH,bAH,gg)){o0H.wxVkey=1
}
var cAI=_v()
_(f7H,cAI)
if(_oz(z,65,oBH,bAH,gg)){cAI.wxVkey=1
}
var oBI=_v()
_(f7H,oBI)
if(_oz(z,66,oBH,bAH,gg)){oBI.wxVkey=1
}
c8H.wxXCkey=1
c8H.wxXCkey=3
h9H.wxXCkey=1
o0H.wxXCkey=1
cAI.wxXCkey=1
oBI.wxXCkey=1
_(o6H,f7H)
}
o6H.wxXCkey=1
o6H.wxXCkey=3
}
oHH.wxXCkey=1
oHH.wxXCkey=3
_(cFH,hGH)
_(fEH,cFH)
}
fEH.wxXCkey=1
fEH.wxXCkey=3
return xCH
}
t9G.wxXCkey=4
_2z(z,0,e0G,e,s,gg,t9G,'item','index','couponid')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx18_XC_26";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx18_XC_26();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/my_pages/coupon_jd/components/coupon-list/index.wxml'] = [$gwx18_XC_26, './pages/my_pages/coupon_jd/components/coupon-list/index.wxml'];else __wxAppCode__['pages/my_pages/coupon_jd/components/coupon-list/index.wxml'] = $gwx18_XC_26( './pages/my_pages/coupon_jd/components/coupon-list/index.wxml' );
	;__wxRoute = "pages/my_pages/coupon_jd/components/coupon-list/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/my_pages/coupon_jd/components/coupon-list/index.js";define("pages/my_pages/coupon_jd/components/coupon-list/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){return e&&e.__esModule?e:{default:e}}var t=require("../../../../../common/wqvue/indexv1.2"),a=require("../../common/utils"),n=e(require("../../../../../api/Ptag/report_manager_wqvue")),o=e(require("../../../../../common/wxcontext")),r=require("../../common/config"),i=function(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var a in e)Object.prototype.hasOwnProperty.call(e,a)&&(t[a]=e[a]);return t.default=e,t}(require("../../../../../common/toast/toast")),c=require("../../../../../common/base64/base64"),d=require("../../common/reportManager"),s=require("../../grayscale/const"),u="",p={props:{list:{type:Array},mode:{type:String},isShowWxcard:{type:Boolean,default:!1},isJklmode:{type:Boolean,default:!1}},store:function(){return{state:{appParam:"openapp.jdpingou://virtual?params="+encodeURIComponent(JSON.stringify({category:"jump",des:"m",url:r.LINK.PINGOU_H5_HOME,msf_type:"click"}))},actions:{}}},data:{env:(0,a.getEnv)(),touch:{}},computed:{},created:function(){},methods:{upWxSjqCardAddSucc:function(e){if(console.log("upWxSjqCardAddSucc",e),e.currentTarget&&e.currentTarget.dataset){var t=e.currentTarget.dataset,a=t.index,n=t.batchid,o=t.conerstr;(0,d.reportClick)({eid:"W_jdgwxcx_MyJDCouponList_wechatWallet",eparam:{batchId:n,couponPos:a,label_name:o}})}this.$emit("emitEvent",{eventName:"upWxSjqCardAddSucc",param:e})},openApp:function(){$.immediateOpenApp({downloadChannel:"jx_couponlist",moduleName:"jx_couponlist",rdLink:89,inteneUrlParams:{des:"m",url:u},downAppURl:"https://wq.jd.com/webportal/event/29083"}),n.default.addPtag("7155.11.47")},launchAppTap:function(e){var t=this,a=e.currentTarget.dataset,o=a.business_label,r=a.quota,c=a.limitstr,d=a.couponkind,s=a.batchid,p=a.coupontype,l=a.effectivetime;n.default.addPtag("7155.11.43"),u=0==d?"https://so.m.jd.com/list/couponSearch.action?showShop=1&coupon_batch="+s+"&coupon_kind="+d+"&coupon_aggregation=yes&coupon_p="+p+"&coupon_t="+r+"&coupon_s="+encodeURIComponent(c.replace(/满\d+元使用(<br>)?/,""))+"&coupon_d="+l+"&quangoufrom=1":"200-7"==o?"https://prodev.m.jd.com/mall/active/N2p5dHzdwxnAqp182PVJmc5L5Se/index.html":"","weixin"!=this.env&&"qq"!=this.env||(i.show({content:"APP专享券仅限在APP使用，正在尝试为您打开APP",duration:2e3}),this.$setTimeout(function(){t.openApp()},2e3))},launchAppSuccess:function(){n.default.addPtag("7155.11.47")},launchAppError:function(e){var t=e.currentTarget.dataset,a=t.business_label,n=t.coupontypenum,o=t.couponkind,i="200-7"!=a&&0!=o||!r.COUPON_CATE_LIST_mj.some(function(e){return n==e})?"专享券仅限在APP下单使用  打开APP即可使用":this.isJklmode?"专享券仅限APP下单使用 已为您复制口令 打开APP去使用":"请打开京喜APP，进入“我的-优惠券”页面使用";this.$root.modal.show({type:"launchJXAPP",title:i})},gotoUse:function(e){var t=e.currentTarget.dataset,a=t.index,i=t.batchid,c=t.conerstr;(0,d.reportClick)({eid:"W_jdgwxcx_MyJDCouponList_toUse",eparam:{batchId:i,couponPos:a,label_name:c}});var u=e.xcxEvent||e,p=this.list[a];if(p.extInfo&&p.extInfo[94]&&p.extInfo[94].indexOf("QZCMD")>-1)this.$goto("/pages/prewarehouse/pages/index/index",{venderId:"1000458822",bizType:3});else if("finish"!==p.timeoutStatus){var l=p.couponUseUrl;if(p.couponTypeNum==r.COUPON_CATE.mail&&n.default.addPtag("7155.11.41"),!l)return n.default.addPtag("7155.11.2"),!1;console.log("couponUseUrl:",l),7!=p.couponStyle&&8!=p.couponStyle||n.default.addPtag("7155.11.55"),"jxwxapp"==this.env||"jdwxapp"==this.env?l.startsWith("/pages/")?this.$goto(l,{sourceType:s.SOURCE_MAP.COUPONSEARCHWEIXIN}):l.startsWith("https://")?this.$goto("/pages/h5/index",{url:l,sourceType:s.SOURCE_MAP.COUPONSEARCHWEIXIN}):(this.$goto("jxwxapp"==this.env?"/pages/pingou/cate/cate":"/pages/catemarketing/index/index"),console.error("==小程序 conponUseUrl:",l)):l.startsWith("https://")?location.href=o.default.JD.url.getPageUrl(l):(location.href=o.default.JD.url.getPageUrl("https://so.m.jd.com/webportal/channel/m_category"),console.error("==H5 conponUseUrl:",l));var m="7155.11.4";u.target.dataset&&"1"==u.target.dataset.isusebtn&&(m="7155.11.3"),n.default.addPtag(m),-1==p.tabIndex&&n.default.addPtag("7155.11.39")}},toggleDetailInfo:function(e){var t=e.currentTarget.dataset,a=t.tabIndex,o=t.index,r=t.batchid,i=t.conerstr;this.$emit("emitEvent",{eventName:"toggleDetailInfo",param:{tabIndex:a,index:o}}),n.default.addPtag("7155.11.5"),(0,d.reportClick)({eid:"W_jdgwxcx_MyJDCouponList_couponItem",eparam:{batchId:r,couponPos:o,label_name:i}}),(0,d.reportClick)({eid:"W_jdgwxcx_MyJDCouponList_couponDetails",eparam:{batchId:r,couponPos:o,label_name:i}})},touchstart:function(e){var t=e.currentTarget.dataset,a=t.index,n=t.tabIndex,o=t.batchid,r=t.conerstr,i=e.touches[0];this.data.touch={startX:i.clientX,startY:i.clientY,isFirst:!0,index:a,tabIndex:n,batchId:o,conerStr:r}},touchmove:function(e){var t=e.touches[0],a=this.data.touch,n=a.startX,o=a.startY,r=a.isFirst,i=t.clientX-n,c=t.clientY-o;Math.abs(i)<50&&Math.abs(c/i)<Math.tan(30*Math.PI/180)&&r&&(i<0?this.toggleDeleteBtn(!0):this.toggleDeleteBtn(!1),this.data.touch.isFirst=!1)},touchend:function(e){this.data.touch.isFirst=!0},toggleDeleteBtn:function(){var e=arguments.length>0&&void 0!==arguments[0]&&arguments[0],t=this.data.touch,a=t.tabIndex,o=t.index;this.$emit("emitEvent",{eventName:"toggleDeleteBtn",param:{tabIndex:a,index:o,toggle:e}}),n.default.addPtag("7155.11.10")},deleteCoupon:function(e){var t=e.currentTarget.dataset,a=t.tabIndex,o=t.index,r=t.batchid,c=t.conerstr;t.isShare?i.show({content:"抱歉，家庭副卡用户不支持删除共享账号的PLUS会员运费券",duration:2e3}):this.$emit("emitEvent",{eventName:"deleteCoupon",param:{tabIndex:a,index:o}}),n.default.addPtag("7155.11.11"),(0,d.reportClick)({eid:"W_jdgwxcx_MyJDCouponList_singleDelete",eparam:{batchId:r,label_name:c,couponPos:o}})},exchangePzCoupon:function(e){var t=e.currentTarget.dataset,a=t.couponid,n=t.batchid;this.$emit("emitEvent",{eventName:"exchangePzCoupon",param:{couponid:a,batchid:n}})},createShare:function(e){var t=e.currentTarget.dataset,a=t.tabIndex,o=t.index,r=t.batchid,i=t.conerstr;this.$emit("emitEvent",{eventName:"createShare",param:{tabIndex:a,index:o}}),n.default.addPtag("7155.11.6"),(0,d.reportClick)({eid:"W_jdgwxcx_MyJDCouponList_gift",eparam:{batchId:r,couponPos:o,label_name:i}})},recallShare:function(e){var t=e.currentTarget.dataset,a=t.tabIndex,o=t.index,r=t.batchid;this.$emit("emitEvent",{eventName:"recallShare",param:{tabIndex:a,index:o}}),n.default.addPtag("7155.11.8"),(0,d.reportClick)({eid:"W_jdgwxcx_MyJDCouponList_cancelGift",eparam:{batchId:r}})},continueToShare:function(e){var t=e.currentTarget.dataset,a=t.tabIndex,o=t.index;this.$emit("emitEvent",{eventName:"continueToShare",param:{tabIndex:a,index:o}}),n.default.addPtag("7155.11.7"),(0,d.reportClick)({eid:"W_jdgwxcx_MyJDCouponList_giftToOrther"})},getJxToken:function(e,t,a,n,o){var r={u:"https://wqs.jd.com/wxsq_project/mycoupon_jxappmodal/index.shtml?quota="+encodeURIComponent(t)+"&discount="+encodeURIComponent(e)+"&limitStr="+encodeURIComponent(a)+"&rangeDate="+encodeURIComponent(n)+"&useUrl="+encodeURIComponent(o),w:"80",wh:"90",s:"1"},i=JSON.stringify(r),d="b3Blbmp4Y2I="+(0,c.base64encode)(i);try{var s=getApp().systemInfo.system;return s.toLowerCase().indexOf("ios")>=0&&s.split(" ")[1].split(".")[0]>=14?"21.0复制全部 https://J62ZQFFKQbcnpd "+d:d}catch(e){return d}},selectItem:function(e){var t=e.currentTarget.dataset,a=t.tabIndex,n=t.couponid,o=t.isselected;this.$emit("emitEvent",{eventName:"selectItem",param:{tabIndex:a,couponid:n,isselected:o}})}}};new t.WqComponent(p,"coupon-list");
},{isPage:false,isComponent:true,currentFile:'pages/my_pages/coupon_jd/components/coupon-list/index.js'});require("pages/my_pages/coupon_jd/components/coupon-list/index.js");$gwx18_XC_27=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx18_XC_27 || [];
function gz$gwx18_XC_27_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx18_XC_27_1)return __WXML_GLOBAL__.ops_cached.$gwx18_XC_27_1
__WXML_GLOBAL__.ops_cached.$gwx18_XC_27_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'tabList']])
Z([3,'index'])
Z([[2,'||'],[[2,'!='],[[7],[3,'index']],[1,1]],[[7],[3,'isShowShareTab']]])
Z([3,'turnPage'])
Z([3,'coupon_navbar_tab'])
Z([[7],[3,'index']])
Z([[7],[3,'item']])
Z([[6],[[7],[3,'couponLength']],[[7],[3,'index']]])
})(__WXML_GLOBAL__.ops_cached.$gwx18_XC_27_1);return __WXML_GLOBAL__.ops_cached.$gwx18_XC_27_1
}
__WXML_GLOBAL__.ops_set.$gwx18_XC_27=z;
__WXML_GLOBAL__.ops_init.$gwx18_XC_27=true;
var x=['./pages/my_pages/coupon_jd/components/coupon-tab/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx18_XC_27_1()
var bGI=_v()
_(r,bGI)
var oHI=function(oJI,xII,fKI,gg){
var hMI=_v()
_(fKI,hMI)
if(_oz(z,2,oJI,xII,gg)){hMI.wxVkey=1
var oNI=_mz(z,'view',['bindtap',3,'class',1,'data-index',2,'data-item',3],[],oJI,xII,gg)
var cOI=_v()
_(oNI,cOI)
if(_oz(z,7,oJI,xII,gg)){cOI.wxVkey=1
}
cOI.wxXCkey=1
_(hMI,oNI)
}
hMI.wxXCkey=1
return fKI
}
bGI.wxXCkey=2
_2z(z,0,oHI,e,s,gg,bGI,'item','index','index')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx18_XC_27";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx18_XC_27();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/my_pages/coupon_jd/components/coupon-tab/index.wxml'] = [$gwx18_XC_27, './pages/my_pages/coupon_jd/components/coupon-tab/index.wxml'];else __wxAppCode__['pages/my_pages/coupon_jd/components/coupon-tab/index.wxml'] = $gwx18_XC_27( './pages/my_pages/coupon_jd/components/coupon-tab/index.wxml' );
	;__wxRoute = "pages/my_pages/coupon_jd/components/coupon-tab/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/my_pages/coupon_jd/components/coupon-tab/index.js";define("pages/my_pages/coupon_jd/components/coupon-tab/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../common/wqvue/indexv1.2"),t=require("../../common/reportManager"),a={props:{currentPage:{type:Number},couponLength:{type:Array},allDataLoaded:{type:Boolean},mode:{type:String}},store:function(){return{state:{tabList:["待使用","可赠送","已使用","已过期"],isShowShareTab:!1},actions:{}}},data:{},computed:{},created:function(){},methods:{turnMode:function(){this.$emit("emitEvent",{eventName:"turnMode",param:"normal"==this.mode?"manage":"normal"})},turnPage:function(e){if(this.allDataLoaded){var a=e.currentTarget.dataset,n=a.index,o=a.item;(0,t.reportClick)({eid:"W_jdgwxcx_MyJDCouponList_couponTab",eparam:{tab_name:o}}),this.$emit("emitEvent",{eventName:"turnPage",param:{index:n}})}}}};new e.WqComponent(a,"coupon-tab");
},{isPage:false,isComponent:true,currentFile:'pages/my_pages/coupon_jd/components/coupon-tab/index.js'});require("pages/my_pages/coupon_jd/components/coupon-tab/index.js");$gwx18_XC_28=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx18_XC_28 || [];
function gz$gwx18_XC_28_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx18_XC_28_1)return __WXML_GLOBAL__.ops_cached.$gwx18_XC_28_1
__WXML_GLOBAL__.ops_cached.$gwx18_XC_28_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'modalToggle']])
Z([3,'closeModalAlert'])
Z([a,[3,'modal_alert_container '],[[2,'?:'],[[7],[3,'showMask']],[1,'modal_alert_mask'],[1,'']]])
Z([[2,'=='],[[7],[3,'type']],[1,'launchJXAPP']])
Z([3,'tapModalAlert'])
Z([3,'modal_alert'])
Z([[7],[3,'showClose']])
Z([[7],[3,'title']])
Z([[7],[3,'icon']])
Z([[2,'&&'],[[7],[3,'tip']],[[2,'!='],[[6],[[7],[3,'tip']],[3,'length']],[1,0]]])
Z([[2,'&&'],[[7],[3,'content']],[[2,'!='],[[6],[[7],[3,'content']],[3,'length']],[1,0]]])
Z([[7],[3,'sub']])
})(__WXML_GLOBAL__.ops_cached.$gwx18_XC_28_1);return __WXML_GLOBAL__.ops_cached.$gwx18_XC_28_1
}
__WXML_GLOBAL__.ops_set.$gwx18_XC_28=z;
__WXML_GLOBAL__.ops_init.$gwx18_XC_28=true;
var x=['./pages/my_pages/coupon_jd/components/modal/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx18_XC_28_1()
var lQI=_v()
_(r,lQI)
if(_oz(z,0,e,s,gg)){lQI.wxVkey=1
var aRI=_mz(z,'view',['catchtap',1,'class',1],[],e,s,gg)
var tSI=_v()
_(aRI,tSI)
if(_oz(z,3,e,s,gg)){tSI.wxVkey=1
}
else{tSI.wxVkey=2
var eTI=_mz(z,'view',['catchtap',4,'class',1],[],e,s,gg)
var bUI=_v()
_(eTI,bUI)
if(_oz(z,6,e,s,gg)){bUI.wxVkey=1
}
var oVI=_v()
_(eTI,oVI)
if(_oz(z,7,e,s,gg)){oVI.wxVkey=1
}
var xWI=_v()
_(eTI,xWI)
if(_oz(z,8,e,s,gg)){xWI.wxVkey=1
}
var oXI=_v()
_(eTI,oXI)
if(_oz(z,9,e,s,gg)){oXI.wxVkey=1
}
var fYI=_v()
_(eTI,fYI)
if(_oz(z,10,e,s,gg)){fYI.wxVkey=1
var cZI=_v()
_(fYI,cZI)
if(_oz(z,11,e,s,gg)){cZI.wxVkey=1
}
cZI.wxXCkey=1
}
bUI.wxXCkey=1
oVI.wxXCkey=1
xWI.wxXCkey=1
oXI.wxXCkey=1
fYI.wxXCkey=1
_(tSI,eTI)
}
tSI.wxXCkey=1
_(lQI,aRI)
}
lQI.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx18_XC_28";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx18_XC_28();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/my_pages/coupon_jd/components/modal/index.wxml'] = [$gwx18_XC_28, './pages/my_pages/coupon_jd/components/modal/index.wxml'];else __wxAppCode__['pages/my_pages/coupon_jd/components/modal/index.wxml'] = $gwx18_XC_28( './pages/my_pages/coupon_jd/components/modal/index.wxml' );
	;__wxRoute = "pages/my_pages/coupon_jd/components/modal/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/my_pages/coupon_jd/components/modal/index.js";define("pages/my_pages/coupon_jd/components/modal/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var t=require("../../../../../common/wqvue/indexv1.2"),e=function(t){return t&&t.__esModule?t:{default:t}}(require("../../../../../api/Ptag/report_manager_wqvue")),n={props:{launchJxAppPlan:{type:String}},store:function(){return{state:{modalToggle:!1,showMask:!0,showClose:!0,type:"common",title:"",icon:"",tip:[],content:[],sub:"",btns:[]},actions:{}}},data:{ICON_WAIT:"icon_wait",ICON_FAIL:"icon_fail",ICON_SUCCESS:"icon_success",ICON_WARN:"icon_warn"},methods:{singleStrToMultiLine:function(t){return"string"==typeof t?t.indexOf("<br>")>0?(t=t.split("<br>")).forEach(function(t){t.trim()}):t=[t.trim()]:"[object Array]"!=Object.prototype.toString.call(t)&&(t=[t]),t},show:function(t){var n={type:"common",icon:"",title:"",tip:[],content:[],sub:"",showMask:!0,showClose:!0,btns:[{name:"确定",color:"#e93b3d"}]};(t=Object.assign(n,t)).modalToggle=!0,t.tip=this.singleStrToMultiLine(t.tip),t.content=this.singleStrToMultiLine(t.content),Object.assign(this,t),"launchJXAPP"==t.type&&e.default.addPtagExposure("7155.11.44")},tapModalBtn:function(t){var e=t.currentTarget.dataset.index,n=!0;this.btns[e].cb&&"function"==typeof this.btns[e].cb&&(n=this.btns[e].cb()),void 0===n&&(n=!0),n&&this.hide()},closeModalAlert:function(){"function"==typeof this.closeCb&&this.closeCb(),this.hide()},hide:function(){this.modalToggle=!1,"launchJXAPP"==this.type&&e.default.addPtag("7155.11.46")},tapContact:function(){e.default.addPtag("7155.11.45")}}};exports.default=new t.WqComponent(n,"modal");
},{isPage:false,isComponent:true,currentFile:'pages/my_pages/coupon_jd/components/modal/index.js'});require("pages/my_pages/coupon_jd/components/modal/index.js");$gwx18_XC_29=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx18_XC_29 || [];
function gz$gwx18_XC_29_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx18_XC_29_1)return __WXML_GLOBAL__.ops_cached.$gwx18_XC_29_1
__WXML_GLOBAL__.ops_cached.$gwx18_XC_29_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'height: 100%'])
Z([[10],[[7],[3,'toast']]])
Z([3,'toast'])
Z([3,'modal'])
Z([[7],[3,'launchJxAppPlan']])
Z([3,'getNavInfo'])
Z([[7],[3,'navBarData']])
Z([[2,'?:'],[[7],[3,'isXCX']],[1,'coupon_nav'],[1,'coupon_nav_h5']])
Z([a,[3,'top: '],[[7],[3,'navHeight']],[3,'px ']])
Z([[7],[3,'allDataLoaded']])
Z([3,'listenEvent'])
Z([[7],[3,'couponLength']])
Z([[2,'*'],[[7],[3,'currentPage']],[1,1]])
Z([[7],[3,'mode']])
Z(z[10])
Z(z[12])
Z([[7],[3,'firstDataLoaded']])
Z([3,'coupon-filter'])
Z([[7],[3,'isHideBaiTiaoInJxWxapp']])
Z([[7],[3,'isHideMailInWxapp']])
Z([[7],[3,'isLoading']])
Z([3,'loadNext'])
Z([a,[3,'coupon_list '],[[2,'?:'],[[2,'=='],[[7],[3,'mode']],[1,'manage']],[1,'has_fixed_btn'],[1,'']],[3,'}}']])
Z([1,true])
Z([1,200])
Z([[7],[3,'scrollTop']])
Z(z[23])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'isLoading']]],[[2,'!'],[[6],[[7],[3,'couponError']],[[7],[3,'currentPage']]]]],[[2,'||'],[[2,'&&'],[[2,'&&'],[[2,'=='],[[7],[3,'currentPage']],[1,0]],[[2,'=='],[[6],[[7],[3,'filterLength']],[[7],[3,'currentPage']]],[1,0]]],[[2,'=='],[[6],[[7],[3,'bjxfqList']],[3,'length']],[1,0]]],[[2,'&&'],[[2,'>'],[[7],[3,'currentPage']],[1,0]],[[2,'=='],[[6],[[7],[3,'filterLength']],[[7],[3,'currentPage']]],[1,0]]]]])
Z([[4],[[5],[1,'暂无此类优惠券']]])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isLoading']]],[[6],[[7],[3,'couponError']],[[7],[3,'currentPage']]]])
Z([[6],[[7],[3,'couponError']],[[7],[3,'currentPage']]])
Z([3,'ipx_list_btm'])
Z([3,'panel'])
Z([[2,'||'],[[2,'!='],[[7],[3,'currentPage']],[1,0]],[[2,'!'],[[7],[3,'firstDataLoaded']]]])
Z([[2,'!'],[[2,'!'],[[6],[[7],[3,'bjxfqList']],[3,'length']]]])
Z([3,'bjxfq_mod'])
Z([[7],[3,'isShowBjxfqhc']])
Z([3,'createShare'])
Z([3,'recallShare'])
Z(z[10])
Z([[7],[3,'env']])
Z([[7],[3,'isJklmode']])
Z([[7],[3,'isShowWxcard']])
Z([[7],[3,'bjxfqList']])
Z(z[13])
Z(z[37])
Z(z[38])
Z(z[10])
Z(z[40])
Z(z[41])
Z(z[42])
Z([[6],[[7],[3,'couponList']],[1,0]])
Z(z[13])
Z([[6],[[7],[3,'noMorePage']],[[7],[3,'currentPage']]])
Z([3,'coupon-account'])
Z(z[53])
Z([[6],[[7],[3,'couponLength']],[1,0]])
Z(z[32])
Z([[2,'||'],[[2,'!='],[[7],[3,'currentPage']],[1,1]],[[2,'!'],[[7],[3,'firstDataLoaded']]]])
Z([[2,'!='],[[6],[[7],[3,'couponLength']],[1,1]],[1,0]])
Z(z[37])
Z(z[38])
Z(z[10])
Z(z[42])
Z([[6],[[7],[3,'couponList']],[1,1]])
Z(z[13])
Z(z[38])
Z(z[10])
Z([[6],[[7],[3,'couponList']],[1,2]])
Z(z[13])
Z(z[10])
Z([[6],[[7],[3,'couponList']],[1,3]])
Z(z[13])
Z([[2,'&&'],[[7],[3,'firstDataLoaded']],[[2,'!'],[[6],[[7],[3,'noMorePage']],[[7],[3,'currentPage']]]]])
Z([[2,'=='],[[7],[3,'mode']],[1,'manage']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isSupportNav']]],[[2,'||'],[[2,'||'],[[2,'=='],[[7],[3,'env']],[1,'jxwxapp']],[[2,'=='],[[7],[3,'env']],[1,'jdwxapp']]],[[2,'=='],[[7],[3,'env']],[1,'qq']]]])
Z([1,100])
Z([3,'coupon/list'])
})(__WXML_GLOBAL__.ops_cached.$gwx18_XC_29_1);return __WXML_GLOBAL__.ops_cached.$gwx18_XC_29_1
}
__WXML_GLOBAL__.ops_set.$gwx18_XC_29=z;
__WXML_GLOBAL__.ops_init.$gwx18_XC_29=true;
var x=['./pages/my_pages/coupon_jd/coupon.wxml','../../../common/toast/toast.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx18_XC_29_1()
var o2I=_n('view')
_rz(z,o2I,'style',0,e,s,gg)
var c3I=e_[x[0]].i
_ai(c3I,x[1],e_,x[0],3,6)
var t7I=_v()
_(o2I,t7I)
var e8I=_oz(z,2,e,s,gg)
var b9I=_gd(x[0],e8I,e_,d_)
if(b9I){
var o0I=_1z(z,1,e,s,gg) || {}
var cur_globalf=gg.f
t7I.wxXCkey=3
b9I(o0I,o0I,t7I,gg)
gg.f=cur_globalf
}
else _w(e8I,x[0],4,18)
var xAJ=_mz(z,'modal',['id',3,'launchJxAppPlan',1],[],e,s,gg)
_(o2I,xAJ)
var oBJ=_mz(z,'nav-bar',['bindgetnavinfo',5,'navBarData',1],[],e,s,gg)
_(o2I,oBJ)
var fCJ=_mz(z,'view',['class',7,'style',1],[],e,s,gg)
var cDJ=_mz(z,'coupon-tab',['allDataLoaded',9,'bindemitEvent',1,'couponLength',2,'currentPage',3,'mode',4],[],e,s,gg)
_(fCJ,cDJ)
var hEJ=_mz(z,'coupon-filter',['bindemitEvent',14,'currentPage',1,'firstDataLoaded',2,'id',3,'isHideBaiTiaoInJxWxapp',4,'isHideMailInWxapp',5],[],e,s,gg)
_(fCJ,hEJ)
_(o2I,fCJ)
var o4I=_v()
_(o2I,o4I)
if(_oz(z,20,e,s,gg)){o4I.wxVkey=1
}
var oFJ=_mz(z,'scroll-view',['bindscrolltolower',21,'class',1,'enableBackToTop',2,'lowerThreshold',3,'scrollTop',4,'scrollY',5],[],e,s,gg)
var cGJ=_v()
_(oFJ,cGJ)
if(_oz(z,27,e,s,gg)){cGJ.wxVkey=1
var lIJ=_n('coupon-empty')
_rz(z,lIJ,'msgList',28,e,s,gg)
_(cGJ,lIJ)
}
var oHJ=_v()
_(oFJ,oHJ)
if(_oz(z,29,e,s,gg)){oHJ.wxVkey=1
var aJJ=_n('coupon-error')
_rz(z,aJJ,'errorMsg',30,e,s,gg)
_(oHJ,aJJ)
}
else{oHJ.wxVkey=2
var tKJ=_n('view')
_rz(z,tKJ,'class',31,e,s,gg)
var bMJ=_mz(z,'view',['class',32,'hidden',1],[],e,s,gg)
var oNJ=_v()
_(bMJ,oNJ)
if(_oz(z,34,e,s,gg)){oNJ.wxVkey=1
var oPJ=_n('view')
_rz(z,oPJ,'class',35,e,s,gg)
var fQJ=_v()
_(oPJ,fQJ)
if(_oz(z,36,e,s,gg)){fQJ.wxVkey=1
}
var cRJ=_mz(z,'coupon-list',['bind:createshare',37,'bind:recallshare',1,'bindemitEvent',2,'env',3,'isJklmode',4,'isShowWxcard',5,'list',6,'mode',7],[],e,s,gg)
_(oPJ,cRJ)
fQJ.wxXCkey=1
_(oNJ,oPJ)
}
var hSJ=_mz(z,'coupon-list',['bind:createshare',45,'bind:recallshare',1,'bindemitEvent',2,'env',3,'isJklmode',4,'isShowWxcard',5,'list',6,'mode',7],[],e,s,gg)
_(bMJ,hSJ)
var xOJ=_v()
_(bMJ,xOJ)
if(_oz(z,53,e,s,gg)){xOJ.wxVkey=1
}
var oTJ=_mz(z,'coupon-account',['id',54,'nomorepage',1,'useablenum',2],[],e,s,gg)
_(bMJ,oTJ)
oNJ.wxXCkey=1
oNJ.wxXCkey=3
xOJ.wxXCkey=1
_(tKJ,bMJ)
var cUJ=_mz(z,'view',['class',57,'hidden',1],[],e,s,gg)
var oVJ=_v()
_(cUJ,oVJ)
if(_oz(z,59,e,s,gg)){oVJ.wxVkey=1
}
var lWJ=_mz(z,'coupon-list',['bind:createshare',60,'bind:recallshare',1,'bindemitEvent',2,'isShowWxcard',3,'list',4,'mode',5],[],e,s,gg)
_(cUJ,lWJ)
oVJ.wxXCkey=1
_(tKJ,cUJ)
var aXJ=_mz(z,'coupon-list',['bind:recallshare',66,'bindemitEvent',1,'list',2,'mode',3],[],e,s,gg)
_(tKJ,aXJ)
var tYJ=_mz(z,'coupon-list',['bindemitEvent',70,'list',1,'mode',2],[],e,s,gg)
_(tKJ,tYJ)
var eLJ=_v()
_(tKJ,eLJ)
if(_oz(z,73,e,s,gg)){eLJ.wxVkey=1
}
eLJ.wxXCkey=1
_(oHJ,tKJ)
}
cGJ.wxXCkey=1
cGJ.wxXCkey=3
oHJ.wxXCkey=1
oHJ.wxXCkey=3
oHJ.wxXCkey=3
_(o2I,oFJ)
var l5I=_v()
_(o2I,l5I)
if(_oz(z,74,e,s,gg)){l5I.wxVkey=1
}
var a6I=_v()
_(o2I,a6I)
if(_oz(z,75,e,s,gg)){a6I.wxVkey=1
var eZJ=_mz(z,'quick-nav',['bottom',76,'wxappPageUrl',1],[],e,s,gg)
_(a6I,eZJ)
}
o4I.wxXCkey=1
l5I.wxXCkey=1
a6I.wxXCkey=1
a6I.wxXCkey=3
c3I.pop()
_(r,o2I)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx18_XC_29";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx18_XC_29();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/my_pages/coupon_jd/coupon.wxml'] = [$gwx18_XC_29, './pages/my_pages/coupon_jd/coupon.wxml'];else __wxAppCode__['pages/my_pages/coupon_jd/coupon.wxml'] = $gwx18_XC_29( './pages/my_pages/coupon_jd/coupon.wxml' );
	;__wxRoute = "pages/my_pages/coupon_jd/coupon";__wxRouteBegin = true;__wxAppCurrentFile__="pages/my_pages/coupon_jd/coupon.js";define("pages/my_pages/coupon_jd/coupon.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){return e&&e.__esModule?e:{default:e}}var o=e(require("./page")),n=require("../../../common/wqvue/indexv1.2"),m=e(require("../../../common/wxcontext"));m.default.isXCX||(window.Vue.use(require("@legos/quickNav").default),m.default.JD&&("weixin"==m.default.JD.device.scene||"jdm"==m.default.JD.device.scene||"mobile"==m.default.JD.device.scene?"weixin"==m.default.JD.device.scene?m.default.JD.sendJs("//wq.360buyimg.com/js/common/dest/m_common_merge.min.js",{onLoad:function(){window.$.downloadAppLayerConfigData({tipId:"m_common_tip",downloadAppPlugIn:{M_sourceFrom:"mycoupon",inteneUrl:"openapp.jdmobile://virtual?",inteneUrlParams:{des:"mycoupon",category:"jump"}}});var e={hrederId:"m_common_header",title:"优惠券",sid:"",selectedShortCut:"",isShowShortCutButton:!0};(new window.MCommonHeaderBottom).header(e)}}):m.default.JD.sendJs("//st.360buyimg.com/common/commonH_B/js/m_common_merge2.1.js",{onLoad:function(){try{var e={hrederId:"m_common_header",title:"优惠券",sid:"",selectedShortCut:"",isShowShortCutButton:!0};(new window.MCommonHeaderBottom).header(e)}catch(e){console.log("m_common_merge error:",e)}}}):"qq"==m.default.JD.device.scene&&m.default.JD.sendJs("//wq.360buyimg.com/js/common/dest/wq.imk.downloadPgAppPlugin.min.js"))),new n.WqVue(o.default);
},{isPage:true,isComponent:true,currentFile:'pages/my_pages/coupon_jd/coupon.js'});require("pages/my_pages/coupon_jd/coupon.js");$gwx18_XC_30=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx18_XC_30 || [];
function gz$gwx18_XC_30_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx18_XC_30_1)return __WXML_GLOBAL__.ops_cached.$gwx18_XC_30_1
__WXML_GLOBAL__.ops_cached.$gwx18_XC_30_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[10],[[7],[3,'toast']]])
Z([3,'toast'])
Z([[9],[[8],'modal',[[7],[3,'modal']]],[[8],'modalToggle',[[7],[3,'modalToggle']]]])
Z([3,'modal_alert'])
Z([3,'getNavInfo'])
Z([[7],[3,'nvaBarData']])
Z([[2,'?:'],[[7],[3,'isPinGou']],[1,'jx-container'],[1,'']])
Z([[2,'!'],[[7],[3,'isError']]])
Z([3,'coupon_container'])
Z([[6],[[7],[3,'canNotGet']],[3,'show']])
Z([[2,'!'],[[7],[3,'isPinGou']]])
Z([[6],[[7],[3,'couponStatus']],[3,'isVoid']])
Z(z[10])
Z([[6],[[7],[3,'activeStatus']],[3,'isOver']])
Z([[2,'!'],[[7],[3,'own']]])
Z([[7],[3,'isCouponLoaded']])
Z([a,[3,'xcoupon type_'],[[6],[[7],[3,'coupon']],[3,'coupontypeStr']],[3,' '],[[2,'?:'],[[2,'=='],[[6],[[7],[3,'coupon']],[3,'disabled']],[1,true]],[1,'disabled'],[1,'']]])
Z([3,'xcoupon_main'])
Z([3,'xcoupon_price'])
Z([[2,'=='],[[6],[[7],[3,'coupon']],[3,'couponTypeNum']],[1,2]])
Z([[2,'=='],[[6],[[6],[[6],[[7],[3,'coupon']],[3,'discountInfo']],[3,'info']],[3,'length']],[1,1]])
Z([[2,'*'],[[6],[[12],[[6],[[7],[3,'utils']],[3,'fixedDecimal']],[[5],[[2,'*'],[[6],[[6],[[6],[[6],[[7],[3,'coupon']],[3,'discountInfo']],[3,'info']],[1,0]],[3,'discountRate']],[1,10]]]],[3,'decimal']],[1,1]])
Z([[2,'>'],[[6],[[6],[[6],[[7],[3,'coupon']],[3,'discountInfo']],[3,'info']],[3,'length']],[1,1]])
Z([[6],[[6],[[7],[3,'coupon']],[3,'discountInfo']],[3,'info']])
Z([[7],[3,'index']])
Z([[2,'*'],[[6],[[12],[[6],[[7],[3,'utils']],[3,'fixedDecimal']],[[5],[[2,'*'],[[6],[[7],[3,'item']],[3,'discountRate']],[1,10]]]],[3,'decimal']],[1,1]])
Z([[6],[[7],[3,'coupon']],[3,'isFunCoupon']])
Z([[2,'!'],[[2,'!'],[[6],[[7],[3,'coupon']],[3,'conerStyle']]]])
Z(z[10])
Z([[6],[[7],[3,'activeStatus']],[3,'isCancel']])
Z(z[14])
Z(z[10])
Z([[6],[[7],[3,'activeStatus']],[3,'isGet']])
Z(z[14])
Z(z[15])
Z([a,z[16][1],z[16][2],z[16][3],z[16][4]])
Z(z[17])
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
Z([[6],[[7],[3,'shareInfo']],[3,'isMyget']])
Z(z[15])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[22])
Z(z[23])
Z(z[24])
Z(z[25])
Z(z[26])
Z([[6],[[7],[3,'couponStatus']],[3,'isUsed']])
Z([[6],[[7],[3,'couponStatus']],[3,'isUseable']])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'ticketPurchase']],[3,'isGoodsError']]],[[2,'!'],[[7],[3,'isPinGou']]]])
Z([[6],[[7],[3,'coupon']],[3,'isShowGoods']])
Z([[2,'!'],[[6],[[7],[3,'ticketPurchase']],[3,'isGoodsLoaded']]])
Z([3,'navigateToTicketPurchase'])
Z([3,'coupon_share_moregoods'])
Z([3,'btn'])
Z([3,'i'])
Z([3,'goodsNoWrap'])
Z([[6],[[7],[3,'ticketPurchase']],[3,'goodsNoWrap']])
Z(z[67])
Z([[2,'<'],[[7],[3,'i']],[1,4]])
Z([[2,'!'],[[6],[[7],[3,'couponStatus']],[3,'isUseable']]])
Z(z[15])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[22])
Z(z[23])
Z(z[24])
Z(z[25])
Z(z[26])
Z(z[10])
Z([[6],[[7],[3,'activeStatus']],[3,'isSharing']])
Z(z[14])
Z([[2,'!'],[[6],[[7],[3,'couponStatus']],[3,'isOver']]])
Z(z[15])
Z([a,z[16][1],z[16][2],z[16][3],z[16][4]])
Z(z[17])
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
Z(z[87])
Z(z[15])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[22])
Z(z[23])
Z(z[24])
Z(z[25])
Z(z[26])
Z(z[62])
Z(z[10])
Z(z[8])
Z(z[10])
Z(z[10])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isLoading']]],[[2,'!'],[[7],[3,'isPinGou']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx18_XC_30_1);return __WXML_GLOBAL__.ops_cached.$gwx18_XC_30_1
}
__WXML_GLOBAL__.ops_set.$gwx18_XC_30=z;
__WXML_GLOBAL__.ops_init.$gwx18_XC_30=true;
var x=['./pages/my_pages/coupon_share/coupon_share.wxml','../../my_pages/coupon_share/coupon/coupon.wxml','../../my_pages/coupon_share/modal/modal.wxml','../../../common/toast/toast.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx18_XC_30_1()
var o2J=e_[x[0]].i
_ai(o2J,x[1],e_,x[0],2,2)
_ai(o2J,x[2],e_,x[0],3,2)
_ai(o2J,x[3],e_,x[0],5,2)
var x3J=_v()
_(r,x3J)
var o4J=_oz(z,1,e,s,gg)
var f5J=_gd(x[0],o4J,e_,d_)
if(f5J){
var c6J=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
x3J.wxXCkey=3
f5J(c6J,c6J,x3J,gg)
gg.f=cur_globalf
}
else _w(o4J,x[0],6,14)
var h7J=_v()
_(r,h7J)
var o8J=_oz(z,3,e,s,gg)
var c9J=_gd(x[0],o8J,e_,d_)
if(c9J){
var o0J=_1z(z,2,e,s,gg) || {}
var cur_globalf=gg.f
h7J.wxXCkey=3
c9J(o0J,o0J,h7J,gg)
gg.f=cur_globalf
}
else _w(o8J,x[0],7,14)
var lAK=_mz(z,'nav-bar',['bindgetnavinfo',4,'navBarData',1],[],e,s,gg)
_(r,lAK)
var aBK=_n('view')
_rz(z,aBK,'class',6,e,s,gg)
var tCK=_v()
_(aBK,tCK)
if(_oz(z,7,e,s,gg)){tCK.wxVkey=1
var bEK=_n('view')
_rz(z,bEK,'class',8,e,s,gg)
var oFK=_v()
_(bEK,oFK)
if(_oz(z,9,e,s,gg)){oFK.wxVkey=1
var xGK=_v()
_(oFK,xGK)
if(_oz(z,10,e,s,gg)){xGK.wxVkey=1
}
xGK.wxXCkey=1
}
else if(_oz(z,11,e,s,gg)){oFK.wxVkey=2
var oHK=_v()
_(oFK,oHK)
if(_oz(z,12,e,s,gg)){oHK.wxVkey=1
}
oHK.wxXCkey=1
}
else if(_oz(z,13,e,s,gg)){oFK.wxVkey=3
var fIK=_v()
_(oFK,fIK)
if(_oz(z,14,e,s,gg)){fIK.wxVkey=1
}
else{fIK.wxVkey=2
var cJK=_v()
_(fIK,cJK)
if(_oz(z,15,e,s,gg)){cJK.wxVkey=1
var oLK=_n('view')
_rz(z,oLK,'class',16,e,s,gg)
var oNK=_n('view')
_rz(z,oNK,'class',17,e,s,gg)
var aPK=_n('view')
_rz(z,aPK,'class',18,e,s,gg)
var tQK=_v()
_(aPK,tQK)
if(_oz(z,19,e,s,gg)){tQK.wxVkey=1
var eRK=_v()
_(tQK,eRK)
if(_oz(z,20,e,s,gg)){eRK.wxVkey=1
var oTK=_v()
_(eRK,oTK)
if(_oz(z,21,e,s,gg)){oTK.wxVkey=1
}
oTK.wxXCkey=1
}
var bSK=_v()
_(tQK,bSK)
if(_oz(z,22,e,s,gg)){bSK.wxVkey=1
var xUK=_v()
_(bSK,xUK)
var oVK=function(cXK,fWK,hYK,gg){
var c1K=_v()
_(hYK,c1K)
if(_oz(z,25,cXK,fWK,gg)){c1K.wxVkey=1
}
c1K.wxXCkey=1
return hYK
}
xUK.wxXCkey=2
_2z(z,23,oVK,e,s,gg,xUK,'item','index','{{index}}')
}
eRK.wxXCkey=1
bSK.wxXCkey=1
}
else{tQK.wxVkey=2
}
tQK.wxXCkey=1
_(oNK,aPK)
var lOK=_v()
_(oNK,lOK)
if(_oz(z,26,e,s,gg)){lOK.wxVkey=1
}
lOK.wxXCkey=1
_(oLK,oNK)
var cMK=_v()
_(oLK,cMK)
if(_oz(z,27,e,s,gg)){cMK.wxVkey=1
}
cMK.wxXCkey=1
_(cJK,oLK)
}
var hKK=_v()
_(fIK,hKK)
if(_oz(z,28,e,s,gg)){hKK.wxVkey=1
}
cJK.wxXCkey=1
hKK.wxXCkey=1
}
fIK.wxXCkey=1
}
else if(_oz(z,29,e,s,gg)){oFK.wxVkey=4
var o2K=_v()
_(oFK,o2K)
if(_oz(z,30,e,s,gg)){o2K.wxVkey=1
}
else{o2K.wxVkey=2
var l3K=_v()
_(o2K,l3K)
if(_oz(z,31,e,s,gg)){l3K.wxVkey=1
}
l3K.wxXCkey=1
}
o2K.wxXCkey=1
}
else if(_oz(z,32,e,s,gg)){oFK.wxVkey=5
var a4K=_v()
_(oFK,a4K)
if(_oz(z,33,e,s,gg)){a4K.wxVkey=1
var t5K=_v()
_(a4K,t5K)
if(_oz(z,34,e,s,gg)){t5K.wxVkey=1
var e6K=_n('view')
_rz(z,e6K,'class',35,e,s,gg)
var o8K=_n('view')
_rz(z,o8K,'class',36,e,s,gg)
var o0K=_n('view')
_rz(z,o0K,'class',37,e,s,gg)
var fAL=_v()
_(o0K,fAL)
if(_oz(z,38,e,s,gg)){fAL.wxVkey=1
var cBL=_v()
_(fAL,cBL)
if(_oz(z,39,e,s,gg)){cBL.wxVkey=1
var oDL=_v()
_(cBL,oDL)
if(_oz(z,40,e,s,gg)){oDL.wxVkey=1
}
oDL.wxXCkey=1
}
var hCL=_v()
_(fAL,hCL)
if(_oz(z,41,e,s,gg)){hCL.wxVkey=1
var cEL=_v()
_(hCL,cEL)
var oFL=function(aHL,lGL,tIL,gg){
var bKL=_v()
_(tIL,bKL)
if(_oz(z,44,aHL,lGL,gg)){bKL.wxVkey=1
}
bKL.wxXCkey=1
return tIL
}
cEL.wxXCkey=2
_2z(z,42,oFL,e,s,gg,cEL,'item','index','{{index}}')
}
cBL.wxXCkey=1
hCL.wxXCkey=1
}
else{fAL.wxVkey=2
}
fAL.wxXCkey=1
_(o8K,o0K)
var x9K=_v()
_(o8K,x9K)
if(_oz(z,45,e,s,gg)){x9K.wxVkey=1
}
x9K.wxXCkey=1
_(e6K,o8K)
var b7K=_v()
_(e6K,b7K)
if(_oz(z,46,e,s,gg)){b7K.wxVkey=1
}
b7K.wxXCkey=1
_(t5K,e6K)
}
t5K.wxXCkey=1
}
else{a4K.wxVkey=2
var oLL=_v()
_(a4K,oLL)
if(_oz(z,47,e,s,gg)){oLL.wxVkey=1
var xML=_v()
_(oLL,xML)
if(_oz(z,48,e,s,gg)){xML.wxVkey=1
var hQL=_n('view')
_rz(z,hQL,'class',49,e,s,gg)
var cSL=_n('view')
_rz(z,cSL,'class',50,e,s,gg)
var oTL=_v()
_(cSL,oTL)
if(_oz(z,51,e,s,gg)){oTL.wxVkey=1
var lUL=_v()
_(oTL,lUL)
if(_oz(z,52,e,s,gg)){lUL.wxVkey=1
var tWL=_v()
_(lUL,tWL)
if(_oz(z,53,e,s,gg)){tWL.wxVkey=1
}
tWL.wxXCkey=1
}
var aVL=_v()
_(oTL,aVL)
if(_oz(z,54,e,s,gg)){aVL.wxVkey=1
var eXL=_v()
_(aVL,eXL)
var bYL=function(x1L,oZL,o2L,gg){
var c4L=_v()
_(o2L,c4L)
if(_oz(z,57,x1L,oZL,gg)){c4L.wxVkey=1
}
c4L.wxXCkey=1
return o2L
}
eXL.wxXCkey=2
_2z(z,55,bYL,e,s,gg,eXL,'item','index','{{index}}')
}
lUL.wxXCkey=1
aVL.wxXCkey=1
}
else{oTL.wxVkey=2
}
oTL.wxXCkey=1
_(hQL,cSL)
var oRL=_v()
_(hQL,oRL)
if(_oz(z,58,e,s,gg)){oRL.wxVkey=1
}
oRL.wxXCkey=1
_(xML,hQL)
}
var oNL=_v()
_(oLL,oNL)
if(_oz(z,59,e,s,gg)){oNL.wxVkey=1
}
var fOL=_v()
_(oLL,fOL)
if(_oz(z,60,e,s,gg)){fOL.wxVkey=1
var h5L=_v()
_(fOL,h5L)
if(_oz(z,61,e,s,gg)){h5L.wxVkey=1
var o6L=_v()
_(h5L,o6L)
if(_oz(z,62,e,s,gg)){o6L.wxVkey=1
var c7L=_v()
_(o6L,c7L)
if(_oz(z,63,e,s,gg)){c7L.wxVkey=1
}
else{c7L.wxVkey=2
var o8L=_mz(z,'view',['bindtap',64,'class',1,'data-clicktype',2],[],e,s,gg)
var l9L=_v()
_(o8L,l9L)
var a0L=function(eBM,tAM,bCM,gg){
var xEM=_v()
_(bCM,xEM)
if(_oz(z,71,eBM,tAM,gg)){xEM.wxVkey=1
}
xEM.wxXCkey=1
return bCM
}
l9L.wxXCkey=2
_2z(z,69,a0L,e,s,gg,l9L,'goodsNoWrap','i','i')
_(c7L,o8L)
}
c7L.wxXCkey=1
}
o6L.wxXCkey=1
}
h5L.wxXCkey=1
}
var cPL=_v()
_(oLL,cPL)
if(_oz(z,72,e,s,gg)){cPL.wxVkey=1
}
xML.wxXCkey=1
oNL.wxXCkey=1
fOL.wxXCkey=1
cPL.wxXCkey=1
}
else{oLL.wxVkey=2
var oFM=_v()
_(oLL,oFM)
if(_oz(z,73,e,s,gg)){oFM.wxVkey=1
var cHM=_n('view')
_rz(z,cHM,'class',74,e,s,gg)
var oJM=_n('view')
_rz(z,oJM,'class',75,e,s,gg)
var cKM=_v()
_(oJM,cKM)
if(_oz(z,76,e,s,gg)){cKM.wxVkey=1
var oLM=_v()
_(cKM,oLM)
if(_oz(z,77,e,s,gg)){oLM.wxVkey=1
var aNM=_v()
_(oLM,aNM)
if(_oz(z,78,e,s,gg)){aNM.wxVkey=1
}
aNM.wxXCkey=1
}
var lMM=_v()
_(cKM,lMM)
if(_oz(z,79,e,s,gg)){lMM.wxVkey=1
var tOM=_v()
_(lMM,tOM)
var ePM=function(oRM,bQM,xSM,gg){
var fUM=_v()
_(xSM,fUM)
if(_oz(z,82,oRM,bQM,gg)){fUM.wxVkey=1
}
fUM.wxXCkey=1
return xSM
}
tOM.wxXCkey=2
_2z(z,80,ePM,e,s,gg,tOM,'item','index','{{index}}')
}
oLM.wxXCkey=1
lMM.wxXCkey=1
}
else{cKM.wxVkey=2
}
cKM.wxXCkey=1
_(cHM,oJM)
var hIM=_v()
_(cHM,hIM)
if(_oz(z,83,e,s,gg)){hIM.wxVkey=1
}
hIM.wxXCkey=1
_(oFM,cHM)
}
var fGM=_v()
_(oLL,fGM)
if(_oz(z,84,e,s,gg)){fGM.wxVkey=1
}
oFM.wxXCkey=1
fGM.wxXCkey=1
}
oLL.wxXCkey=1
}
a4K.wxXCkey=1
}
else if(_oz(z,85,e,s,gg)){oFK.wxVkey=6
var cVM=_v()
_(oFK,cVM)
if(_oz(z,86,e,s,gg)){cVM.wxVkey=1
var hWM=_v()
_(cVM,hWM)
if(_oz(z,87,e,s,gg)){hWM.wxVkey=1
var oXM=_v()
_(hWM,oXM)
if(_oz(z,88,e,s,gg)){oXM.wxVkey=1
var cYM=_n('view')
_rz(z,cYM,'class',89,e,s,gg)
var l1M=_n('view')
_rz(z,l1M,'class',90,e,s,gg)
var t3M=_n('view')
_rz(z,t3M,'class',91,e,s,gg)
var e4M=_v()
_(t3M,e4M)
if(_oz(z,92,e,s,gg)){e4M.wxVkey=1
var b5M=_v()
_(e4M,b5M)
if(_oz(z,93,e,s,gg)){b5M.wxVkey=1
var x7M=_v()
_(b5M,x7M)
if(_oz(z,94,e,s,gg)){x7M.wxVkey=1
}
x7M.wxXCkey=1
}
var o6M=_v()
_(e4M,o6M)
if(_oz(z,95,e,s,gg)){o6M.wxVkey=1
var o8M=_v()
_(o6M,o8M)
var f9M=function(hAN,c0M,oBN,gg){
var oDN=_v()
_(oBN,oDN)
if(_oz(z,98,hAN,c0M,gg)){oDN.wxVkey=1
}
oDN.wxXCkey=1
return oBN
}
o8M.wxXCkey=2
_2z(z,96,f9M,e,s,gg,o8M,'item','index','{{index}}')
}
b5M.wxXCkey=1
o6M.wxXCkey=1
}
else{e4M.wxVkey=2
}
e4M.wxXCkey=1
_(l1M,t3M)
var a2M=_v()
_(l1M,a2M)
if(_oz(z,99,e,s,gg)){a2M.wxVkey=1
}
a2M.wxXCkey=1
_(cYM,l1M)
var oZM=_v()
_(cYM,oZM)
if(_oz(z,100,e,s,gg)){oZM.wxVkey=1
}
oZM.wxXCkey=1
_(oXM,cYM)
}
oXM.wxXCkey=1
}
else{hWM.wxVkey=2
}
hWM.wxXCkey=1
}
else{cVM.wxVkey=2
var lEN=_v()
_(cVM,lEN)
if(_oz(z,101,e,s,gg)){lEN.wxVkey=1
var aFN=_v()
_(lEN,aFN)
if(_oz(z,102,e,s,gg)){aFN.wxVkey=1
var eHN=_n('view')
_rz(z,eHN,'class',103,e,s,gg)
var oJN=_n('view')
_rz(z,oJN,'class',104,e,s,gg)
var xKN=_v()
_(oJN,xKN)
if(_oz(z,105,e,s,gg)){xKN.wxVkey=1
var oLN=_v()
_(xKN,oLN)
if(_oz(z,106,e,s,gg)){oLN.wxVkey=1
var cNN=_v()
_(oLN,cNN)
if(_oz(z,107,e,s,gg)){cNN.wxVkey=1
}
cNN.wxXCkey=1
}
var fMN=_v()
_(xKN,fMN)
if(_oz(z,108,e,s,gg)){fMN.wxVkey=1
var hON=_v()
_(fMN,hON)
var oPN=function(oRN,cQN,lSN,gg){
var tUN=_v()
_(lSN,tUN)
if(_oz(z,111,oRN,cQN,gg)){tUN.wxVkey=1
}
tUN.wxXCkey=1
return lSN
}
hON.wxXCkey=2
_2z(z,109,oPN,e,s,gg,hON,'item','index','{{index}}')
}
oLN.wxXCkey=1
fMN.wxXCkey=1
}
else{xKN.wxVkey=2
}
xKN.wxXCkey=1
_(eHN,oJN)
var bIN=_v()
_(eHN,bIN)
if(_oz(z,112,e,s,gg)){bIN.wxVkey=1
}
bIN.wxXCkey=1
_(aFN,eHN)
}
var tGN=_v()
_(lEN,tGN)
if(_oz(z,113,e,s,gg)){tGN.wxVkey=1
}
aFN.wxXCkey=1
tGN.wxXCkey=1
}
else{lEN.wxVkey=2
var eVN=_v()
_(lEN,eVN)
if(_oz(z,114,e,s,gg)){eVN.wxVkey=1
}
eVN.wxXCkey=1
}
lEN.wxXCkey=1
}
cVM.wxXCkey=1
}
oFK.wxXCkey=1
_(tCK,bEK)
}
else{tCK.wxVkey=2
var bWN=_n('view')
_rz(z,bWN,'class',115,e,s,gg)
var oXN=_v()
_(bWN,oXN)
if(_oz(z,116,e,s,gg)){oXN.wxVkey=1
}
var xYN=_v()
_(bWN,xYN)
if(_oz(z,117,e,s,gg)){xYN.wxVkey=1
}
oXN.wxXCkey=1
xYN.wxXCkey=1
_(tCK,bWN)
}
var eDK=_v()
_(aBK,eDK)
if(_oz(z,118,e,s,gg)){eDK.wxVkey=1
}
tCK.wxXCkey=1
eDK.wxXCkey=1
_(r,aBK)
o2J.pop()
o2J.pop()
o2J.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1],x[2],x[3]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx18_XC_30";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx18_XC_30();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/my_pages/coupon_share/coupon_share.wxml'] = [$gwx18_XC_30, './pages/my_pages/coupon_share/coupon_share.wxml'];else __wxAppCode__['pages/my_pages/coupon_share/coupon_share.wxml'] = $gwx18_XC_30( './pages/my_pages/coupon_share/coupon_share.wxml' );
	;__wxRoute = "pages/my_pages/coupon_share/coupon_share";__wxRouteBegin = true;__wxAppCurrentFile__="pages/my_pages/coupon_share/coupon_share.js";define("pages/my_pages/coupon_share/coupon_share.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function t(t){if(t&&t.__esModule)return t;var e={};if(null!=t)for(var a in t)Object.prototype.hasOwnProperty.call(t,a)&&(e[a]=t[a]);return e.default=t,e}var e=t(require("../../my_pages/coupon_share/couponData.js")),a=require("../../../bases/page.js"),o=t(require("../../../common/fe_helper.js")),i=t(require("../../../common/cookie-v2/cookie.js")),n=require("../../../api/Ptag/Ptag_utils.js"),s=t(require("../../../api/Ptag/Ptag_constants")),r=t(require("../../my_pages/coupon_share/modal/modal")),d=require("../../my_pages/coupon_share/common.js"),u=getApp(),c="pingou"==u.wxAppName;new a.JDPage({data:{navHeight:0,nvaBarData:{pageKey:c?"coupon_pingou":"coupon",isShowCapsule:!0,title:"优惠券"},shareid:null,defaultLogo:"https://img11.360buyimg.com/jdphoto/s160x160_jfs/t15229/260/2120298946/3867/32639856/5a6e8799N68d0fb4f.png",own:0,current:0,coupon:{},modal:{},modalToggle:!1,ticketPurchase:{},bindStatus:null,realNameInfo:null,shareInfo:{isShareLoaded:!1,isShareError:!1},isCouponLoaded:!1,isLoading:!1,isError:!1,couponStatus:{},activeStatus:{},isPinGou:c},showSendRole:function(){r.show(d.TRANFER_ROLE)},receiveCoupon:function(){var t=this,a=this.data.coupon;this.setData({isLoading:!0}),c?n.PtagUtils.addPtag("7211.7.14"):n.PtagUtils.addPtag("7211.6.14"),a.shareid=this.data.shareid,e.receiveCouponShare(a).then(function(e){t.toast.show({icon:t.toast.ICON.SUCCESS,content:"领取成功",duration:2e3}),1!=getCurrentPages().length&&(u.isCouponListNeedRefresh=!0),t.setData({isLoading:!1}),setTimeout(function(){t.fetchData(a.couponid,a.shareid)},3e3)}).catch(function(e){9013==e.errorCode||9012==e.errorCode?t.fetchData(a.couponid,a.shareid):9002==e.errorCode?t.showCommonErrorPage({title:"该券赠送活动已结束，谢谢参与"}):9001==e.errorCode?t.showCommonErrorPage({title:"不要太贪心，您不能再领取该券了"}):t.showCommonErrorPage({title:"领取失败，去领券中心领取更多好券吧"}),t.setData({isLoading:!1})})},recallSend:function(){var t=this,a=this.data,o=a.coupon,i=a.shareid;this.setData({isLoading:!0}),e.cancelCouponShare(o).then(function(e){t.toast.show({icon:t.toast.ICON.SUCCESS,content:"撤销成功",duration:2e3}),1!=getCurrentPages().length&&(u.isCouponListNeedRefresh=!0),t.setData({isLoading:!1}),setTimeout(function(){t.fetchData(o.couponid,i)},3e3)}).catch(function(e){9013==e.errorCode?t.toast.show({content:"撤销失败，券被好友领走了",duration:3e3}):t.toast.show({content:"撤销赠送失败，请稍后再试",duration:3e3}),t.setData({isLoading:!1}),setTimeout(function(){t.fetchData(o.couponid,i)},3e3)})},queryBindStatus:d.queryBindStatus,getExpiringGood:function(){var t=this,a=this.data.coupon;e.getExpiringGood(a.batchid,a.couponKind,a.shopId).then(function(e){e.goodsNoWrap.length>0&&(c?n.PtagUtils.addPtag("7211.7.11"):n.PtagUtils.addPtag(s.MY_COUPON_DETAIL_TICKET_GOODS_EXPOSURE)),c?n.PtagUtils.addPtag("7211.7.16"):n.PtagUtils.addPtag("7211.6.16"),t.setData({ticketPurchase:e})}).catch(function(e){t.setData({ticketPurchase:{isGoodsLoaded:!0,isGoodsError:!0}})})},navigateToTicketPurchase:function(t){var e=this.data.coupon;"link"==t.currentTarget.dataset.clicktype?c?n.PtagUtils.addPtag("7211.7.17"):n.PtagUtils.addPtag("7211.6.17"):c?n.PtagUtils.addPtag("7211.7.15"):n.PtagUtils.addPtag("7211.6.15"),c?this.$goto("/pages/h5/index",{url:"https://wqsou.jd.com/coprsearch/cosearch?coupon_batch="+e.batchid}):this.$goto("/pages/search/subPackages/coupon/coupon",{batch:e.batchid,kind:e.couponKind,startTime:e.beginTime,endTime:e.endTime})},navigateToCouponCenter:function(){this.$goto("/pages/h5/index",{url:"https://coupon.m.jd.com/center/getCouponCenter.action?wxapp_type=1&ad_od=0"})},navigateToMyCoupon:function(){c?n.PtagUtils.addPtag("7211.7.38"):n.PtagUtils.addPtag("7211.6.38"),1==getCurrentPages().length?this.$goto("/pages/my_pages/coupon/coupon","redirectTo"):wx.navigateBack({delta:1})},navigateToSeckill:function(t){var e=t.currentTarget.dataset,a=e.couponKind,o=e.couponType,s=e.batchid,r=i.getCookie("wid");if(c?n.PtagUtils.addPtag("7211.7.33"):n.PtagUtils.addPtag("7211.6.33"),c)this.$goto("/pages/pingou/index/index");else{var d=void 0;if(0==a&&(r&&(r=parseInt(r)),r&&r%2==0)){var u="";return 0==o?u="37070.3.12":1==o&&(u="37070.3.11"),void this.$goto("/pages/h5/index",{url:"https://wqs.jd.com/search/allcate_coupon.shtml?ptag="+u+"&coupon_batch="+s})}0==a&&0==o?d="37070.3.6":0==a&&1==o&&(d="37070.3.1"),this.$goto("/pages/seckill/index/index",{ptag:d||"37070.6.11"})}},goToindex:function(){c?(this.$goto("/pages/pingou/index/index"),n.PtagUtils.addPtag("7211.7.36")):(this.$goto("/pages/index/index"),n.PtagUtils.addPtag("7211.6.36"))},gotoHomePage:function(){c?this.$goto("/pages/pingou/index/index","redirectTo"):this.$goto("/pages/index/index","redirectTo")},showCommonErrorPage:function(t){var e=t.title,a={};a.show=!0,a.title=e||"抱歉，该券的赠送活动已经结束",this.setData({canNotGet:a,isCouponLoaded:!1,isError:!1})},handleQueryError:function(t){var e={};e.show=!0,e.title="抱歉，该券的赠送活动已经结束",this.setData({canNotGet:e,isCouponLoaded:!1,isError:!1})},handleActiveStatus:function(t){var e={isSharing:!1,isGet:!1,isOver:!1,isCancel:!1},a=t.shareInfo.shareInfo.state;return 1==a?e.isSharing=!0:2==a?e.isGet=!0:3==a?e.isOver=!0:4==a&&(e.isCancel=!0),e},handleCouponStatus:function(t){var a=o.getServerTime(),i={isVoid:!1,isUseable:!1,isOver:!1,isUsed:!1,isSharing:!1,isShared:!1};return 0==t.state&&(i.isVoid=!0),2==t.state&&(a>t.endTime?i.isOver=!0:(i.isUseable=!0,t.disabled=!1)),3==t.state&&(i.isUsed=!0,i.time=e.formatDate(new Date(parseInt(t.useTime)),"YYYY.MM.DD HH:mm")),10==t.state&&(i.isSharing=!0),13==t.state&&(i.isShared=!0),i},handleBtnExposure:function(){var t=this.data,e=t.activeStatus,a=t.couponStatus,o=t.own,i=t.coupon;e.isSharing&&o&&!a.isOver&&(c?n.PtagUtils.addPtag("7211.7.13"):n.PtagUtils.addPtag("7211.6.13")),e.isSharing&&o&&!a.isOver&&i.isShowGoods&&(c?n.PtagUtils.addPtag("7211.7.18"):n.PtagUtils.addPtag("7211.6.18"))},handleShareInfo:function(t){var a=t.shareInfo,o=a.shareInfo.state,i={sharepicl:t.sharepicl,sharepin:a.detailList[0].sharePin,sharenick:t.sharenick||"京东用户",receivepicl:t.receivepicl,receivepin:a.detailList[0].receivePin,receivenick:t.receivenick||"京东用户",state:o};return 1==o&&(i.time=e.formatDate(new Date(parseInt(a.shareInfo.beginTime)),"YYYY.MM.DD HH:mm"),i.endTime=e.formatDate(new Date(parseInt(a.shareInfo.endTime)),"YYYY.MM.DD HH:mm")),2==o&&(i.isMyget=t.loginpin==a.detailList[0].receivePin,i.time=e.formatDate(new Date(parseInt(a.detailList[0].updateTime)),"YYYY.MM.DD HH:mm")),i},handleCoupon:function(t){t=e.couponsFilter([t])[0],0!=(t=e.handleCoupon(t)).state&&3!=t.state&&100!=t.state&&(t=e.handleSocialCoupons([t])[0]),t.isFunCoupon=!1,t.extInfo&&t.extInfo.user_label&&104==t.extInfo.user_label&&(t.isFunCoupon=!0);var a=t.coupontype,o=t.couponStyle;return t.couponTypeNum=0==o&&1==a?1:3==o&&1==a?2:0==o&&0==a?3:2==o&&2==a?4:0,0==t.couponKind||1!=t.couponTypeNum&&2!=t.couponTypeNum&&3!=t.couponTypeNum||(t.isShowGoods=!0),t},onShareAppMessage:function(t){var a=this,o=(t.from,t.target,this.data),i=o.coupon,s=o.shareid,r={title:(0,d.getRandomItem)(d.SHARE_TEXT),imageUrl:"https://img12.360buyimg.com/jdphoto/jfs/t1/79456/18/9712/77780/5d7746f8E7ed909a2/e5d9d017dd0f7099.png",path:"/pages/my_pages/coupon_share/coupon_share?couponid="+i.couponid+"&shareid="+s,success:function(){c?n.PtagUtils.addPtag("7211.7.24"):n.PtagUtils.addPtag("7211.6.24"),a.toast.show({icon:a.toast.ICON.SUCCESS,content:"赠送成功，可在我的优惠券-赠送转让栏查看"}),c?n.PtagUtils.addPtag("7211.7.25"):n.PtagUtils.addPtag("7211.6.25")},fail:function(){a.toast.show({icon:a.toast.ICON.SUCCESS,content:"赠送已取消"}),c?n.PtagUtils.addPtag("7211.7.23"):n.PtagUtils.addPtag("7211.6.23")}};return e.createShareUrl({couponid:i.couponid,batchid:i.batchid,discount:i.discount,quota:i.quota,envflag:1}),console.log("share.path================",r.path),r},fetchData:function(t,a){var o=this,i=!1;if(void 0===t||void 0===a)return i=!0,void this.setData({isError:i});e.queryQuanSharev2({couponid:t,shareid:a}).then(function(t){if(console.log("res===============",t),t.coupon){var e=t.own,i=t.coupon;t.shareInfo.shareInfo.shareid||(a=t.shareInfo.shareInfo.shareid),i=o.handleCoupon(i);var n=o.handleActiveStatus(t),s=o.handleCouponStatus(i),r=o.handleShareInfo(t);o.setData({isCouponLoaded:!0,isError:!1,activeStatus:n,couponStatus:s,shareInfo:r,own:e,coupon:i,shareid:a},function(){s.isUseable&&t.own&&i.isShowGoods&&o.getExpiringGood(),o.handleBtnExposure()})}else o.setData({isCouponLoaded:!0,isError:!0})}).catch(function(t){o.handleQueryError(t.errorCode)})},onShow:function(){},onLoad:function(t){var e=t.couponid,a=t.shareid;this.fetchData(e,a)},getNavInfo:function(t){this.setData({navHeight:t.detail.navHeight})}});
},{isPage:true,isComponent:true,currentFile:'pages/my_pages/coupon_share/coupon_share.js'});require("pages/my_pages/coupon_share/coupon_share.js");$gwx18_XC_31=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx18_XC_31 || [];
function gz$gwx18_XC_31_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx18_XC_31_1)return __WXML_GLOBAL__.ops_cached.$gwx18_XC_31_1
__WXML_GLOBAL__.ops_cached.$gwx18_XC_31_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'getNavInfo'])
Z([[7],[3,'navBarData']])
Z([[10],[[7],[3,'toast']]])
Z([3,'toast'])
Z([[6],[[7],[3,'modalInfoData']],[3,'show']])
Z([3,'onConfirm'])
Z([[7],[3,'modalInfoData']])
})(__WXML_GLOBAL__.ops_cached.$gwx18_XC_31_1);return __WXML_GLOBAL__.ops_cached.$gwx18_XC_31_1
}
__WXML_GLOBAL__.ops_set.$gwx18_XC_31=z;
__WXML_GLOBAL__.ops_init.$gwx18_XC_31=true;
var x=['./pages/my_pages/ecard/bind/bind.wxml','../../../../common/toast/toast.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx18_XC_31_1()
var f1N=e_[x[0]].i
_ai(f1N,x[1],e_,x[0],1,1)
var h3N=_mz(z,'nav-bar',['bindgetnavinfo',0,'navBarData',1],[],e,s,gg)
_(r,h3N)
var o4N=_v()
_(r,o4N)
var c5N=_oz(z,3,e,s,gg)
var o6N=_gd(x[0],c5N,e_,d_)
if(o6N){
var l7N=_1z(z,2,e,s,gg) || {}
var cur_globalf=gg.f
o4N.wxXCkey=3
o6N(l7N,l7N,o4N,gg)
gg.f=cur_globalf
}
else _w(c5N,x[0],24,14)
var c2N=_v()
_(r,c2N)
if(_oz(z,4,e,s,gg)){c2N.wxVkey=1
var a8N=_mz(z,'modal-info',['bind:confirm',5,'modalInfoData',1],[],e,s,gg)
_(c2N,a8N)
}
c2N.wxXCkey=1
c2N.wxXCkey=3
f1N.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx18_XC_31";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx18_XC_31();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/my_pages/ecard/bind/bind.wxml'] = [$gwx18_XC_31, './pages/my_pages/ecard/bind/bind.wxml'];else __wxAppCode__['pages/my_pages/ecard/bind/bind.wxml'] = $gwx18_XC_31( './pages/my_pages/ecard/bind/bind.wxml' );
	;__wxRoute = "pages/my_pages/ecard/bind/bind";__wxRouteBegin = true;__wxAppCurrentFile__="pages/my_pages/ecard/bind/bind.js";define("pages/my_pages/ecard/bind/bind.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function t(t){if(t&&t.__esModule)return t;var e={};if(null!=t)for(var n in t)Object.prototype.hasOwnProperty.call(t,n)&&(e[n]=t[n]);return e.default=t,e}function e(t){for(var e=getCurrentPages(),n=0,a=e.length;n<a;n++)if(e[n].__route__==t)return!0}var n=t(require("../../../../common/toast/toast.js")),a=t(require("../../models/ecard_data")),o=require("../../../../bases/page.js"),i=require("../common/utils.js"),r=getApp(),s=r.debug("E卡绑定页"),c=/[\W_]/g;new o.JDPage({data:{cardKey:"",isSubmitting:!1,modalIsShow:!1,navBarData:{pageKey:"ecard_bind",isShowCapsule:!0,title:"绑定礼品卡"},navHeight:0,modalInfoData:{}},modalShow:function(){var t={show:!0,title:"绑定提示",content:[{subTitle:"1、礼品卡密码",subContent:["密码是16位大写英文字母及数字的组合"]},{subTitle:"2、密码获取方式",subContent:["实体卡密码：刮开卡片背面图层即可查看","电子卡密码：订单详情页内查看"]},{subTitle:"3、请在英文输入法下输入卡密码"}],confirmText:"我知道了"};this.setData({modalInfoData:t})},onConfirm:function(){this.setData({modalInfoData:{show:!1}})},handleInput:function(t){var e=t.detail.value.replace(c,"").replace(/....(?=.)/g,"$&-").toUpperCase();return this.setData({cardKey:e}),e},submit:function(){var t=this,n=this;this.data.isSubmitting||(this.data.cardKey.replace(c,"").length<16?this.showErrorToast("请输入16位完整卡密码"):this.data.cardKey.replace(c,"").length>16?this.showErrorToast("请在英文输入法下输入卡密"):(this.setData({isSubmitting:!0}),this.showLoading(),this.validateUserPinState().then(function(o){if(o)return a.bindCard(t.data.cardKey).then(function(a){var o=a.isSuccess,i=a.message;o?wx.showModal({content:"绑定成功",showCancel:!1,success:function(t){t.confirm&&(e("pages/pay/index/index")?(r.event.emit("updateEcard"),wx.navigateBack()):n.$goto("/pages/my_pages/ecard/index/index",{},"redirectTo"))}}):t.showErrorToast(i)})}).catch(function(e){s("submit().error",e),t.showErrorToast("绑定失败，请稍后重试")}).then(function(){t.setData({isSubmitting:!1}),t.hideLoading()})))},validateUserPinState:function(){var t=this;return a.getPinFlw("721194669").then(function(e){var n=e.state;if(0==n)return!0;var a=encodeURIComponent("绑定礼品卡"),o=encodeURIComponent("/pages/my_pages/ecard/bind/bind"),r=encodeURIComponent("721194669");e.url=(0,i.addUrlParam)(e.url,{returnText:a,returnUrl:o,sceneid:r}),3!=n?wx.showModal({content:"您当前登录的是临时京东账号，绑定礼品卡需先登录或注册正式京东账号。",success:function(n){n.confirm&&t.$goto("/pages/h5/index",{url:e.url})}}):wx.showModal({content:"您当前账号为临时京东账号，需切换至正式京东账号。",confirmText:"切换账号",success:function(n){n.confirm&&t.changeAccount(e)}})})},clearTextContent:function(){this.setData({cardKey:""})},showErrorToast:function(t){n.show({icon:n.ICON.ERROR,content:t,duration:2e3})},showLoading:function(){wx.showToast({title:"加载中...",icon:"loading",duration:1e5})},hideLoading:function(){wx.hideToast()},changeAccount:function(t){var e=this,o="";if(t&&Array.isArray(t.otherPin)&&t.otherPin.some(function(t){if(0==t.defaultFlag)return o=t.pin,!0}),!o)return wx.showModal({content:"您当前账号为临时京东账号，需切换至正式京东账号。请至[微信-发现-购物-个人中心-账号管理]切换账号。",success:function(t){}}),!1;a.switchAccount({expectPin:o}).then(function(){n.show({icon:n.ICON.SUCCESS,content:"您已切换至正式京东账号"+o,duration:2e3}),setTimeout(function(){e.$goto("/pages/my_pages/ecard/bind/bind",{},"redirectTo")},800)}).catch(function(t){wx.showModal({content:"您当前账号为临时京东账号，需切换至正式京东账号。请至[微信-发现-购物-个人中心-账号管理]切换账号",success:function(t){}})})},getNavInfo:function(t){this.setData({navHeight:t.detail.navHeight})}});
},{isPage:true,isComponent:true,currentFile:'pages/my_pages/ecard/bind/bind.js'});require("pages/my_pages/ecard/bind/bind.js");$gwx18_XC_32=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx18_XC_32 || [];
function gz$gwx18_XC_32_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx18_XC_32_1)return __WXML_GLOBAL__.ops_cached.$gwx18_XC_32_1
__WXML_GLOBAL__.ops_cached.$gwx18_XC_32_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[10],[[7],[3,'toast']]])
Z([3,'toast'])
Z([3,'getNavInfo'])
Z([[7],[3,'navBarData']])
Z([3,'handleScrollToLower'])
Z([3,'card-list-scroller'])
Z([3,'true'])
Z([3,'100'])
Z([[7],[3,'scrollTop']])
Z(z[6])
Z([a,[3,'margin-top: '],[[7],[3,'navHeight']],[3,'px;']])
Z([3,'ecard_list'])
Z([3,'panel'])
Z([[2,'!='],[[7],[3,'currentPage']],[1,'0']])
Z([[2,'&&'],[[2,'=='],[[6],[[7],[3,'usableCardList']],[3,'length']],[1,0]],[[7],[3,'isAllUsableDataLoaded']]])
Z([[8],'msg',[1,'暂无可用的礼品卡']])
Z([3,'card_zero'])
Z([3,'card'])
Z([[7],[3,'usableCardList']])
Z([3,'id'])
Z([[8],'card',[[7],[3,'card']]])
Z([[2,'?:'],[[2,'||'],[[2,'=='],[[6],[[7],[3,'card']],[3,'type']],[1,'ecard']],[[2,'=='],[[6],[[7],[3,'card']],[3,'type']],[1,'jdcard']]],[1,'ecard_useable_tpl'],[1,'jpcard_useable_tpl']])
Z([[7],[3,'isFetchingUsable']])
Z(z[12])
Z([[2,'!='],[[7],[3,'currentPage']],[1,'1']])
Z([[2,'&&'],[[2,'=='],[[6],[[7],[3,'unusableCardList']],[3,'length']],[1,0]],[[7],[3,'isAllUnusableDataLoaded']]])
Z([[8],'msg',[1,'暂无过期或已使用的礼品卡']])
Z(z[16])
Z(z[17])
Z([[7],[3,'unusableCardList']])
Z(z[19])
Z(z[20])
Z([3,'card_expired_tpl'])
Z([[7],[3,'isFetchingUnusable']])
Z([[7],[3,'error']])
Z([[2,'!'],[[7],[3,'isSupportNav']]])
Z([3,'ecard/list'])
Z([[6],[[7],[3,'modalInfoData']],[3,'show']])
Z([3,'onConfirm'])
Z([[7],[3,'modalInfoData']])
})(__WXML_GLOBAL__.ops_cached.$gwx18_XC_32_1);return __WXML_GLOBAL__.ops_cached.$gwx18_XC_32_1
}
__WXML_GLOBAL__.ops_set.$gwx18_XC_32=z;
__WXML_GLOBAL__.ops_init.$gwx18_XC_32=true;
var x=['./pages/my_pages/ecard/index/index.wxml','../../../../common/toast/toast.wxml','templates/ecard_useable_tpl.wxml','templates/jpcard_useable_tpl.wxml','templates/card_unusable_tpl.wxml','templates/card_zero.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx18_XC_32_1()
var e0N=e_[x[0]].i
_ai(e0N,x[1],e_,x[0],1,1)
_ai(e0N,x[2],e_,x[0],3,2)
_ai(e0N,x[3],e_,x[0],4,2)
_ai(e0N,x[4],e_,x[0],5,2)
_ai(e0N,x[5],e_,x[0],6,2)
var xCO=_v()
_(r,xCO)
var oDO=_oz(z,1,e,s,gg)
var fEO=_gd(x[0],oDO,e_,d_)
if(fEO){
var cFO=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
xCO.wxXCkey=3
fEO(cFO,cFO,xCO,gg)
gg.f=cur_globalf
}
else _w(oDO,x[0],8,14)
var hGO=_mz(z,'nav-bar',['bindgetnavinfo',2,'navBarData',1],[],e,s,gg)
_(r,hGO)
var oHO=_mz(z,'scroll-view',['bindscrolltolower',4,'class',1,'enableBackToTop',2,'lowerThreshold',3,'scrollTop',4,'scrollY',5,'style',6],[],e,s,gg)
var oJO=_n('view')
_rz(z,oJO,'class',11,e,s,gg)
var lKO=_mz(z,'view',['class',12,'hidden',1],[],e,s,gg)
var aLO=_v()
_(lKO,aLO)
if(_oz(z,14,e,s,gg)){aLO.wxVkey=1
var eNO=_v()
_(aLO,eNO)
var bOO=_oz(z,16,e,s,gg)
var oPO=_gd(x[0],bOO,e_,d_)
if(oPO){
var xQO=_1z(z,15,e,s,gg) || {}
var cur_globalf=gg.f
eNO.wxXCkey=3
oPO(xQO,xQO,eNO,gg)
gg.f=cur_globalf
}
else _w(bOO,x[0],39,30)
}
var oRO=_v()
_(lKO,oRO)
var fSO=function(hUO,cTO,oVO,gg){
var oXO=_v()
_(oVO,oXO)
var lYO=_oz(z,21,hUO,cTO,gg)
var aZO=_gd(x[0],lYO,e_,d_)
if(aZO){
var t1O=_1z(z,20,hUO,cTO,gg) || {}
var cur_globalf=gg.f
oXO.wxXCkey=3
aZO(t1O,t1O,oXO,gg)
gg.f=cur_globalf
}
else _w(lYO,x[0],42,30)
return oVO
}
oRO.wxXCkey=2
_2z(z,18,fSO,e,s,gg,oRO,'card','index','id')
var tMO=_v()
_(lKO,tMO)
if(_oz(z,22,e,s,gg)){tMO.wxVkey=1
}
aLO.wxXCkey=1
tMO.wxXCkey=1
_(oJO,lKO)
var e2O=_mz(z,'view',['class',23,'hidden',1],[],e,s,gg)
var b3O=_v()
_(e2O,b3O)
if(_oz(z,25,e,s,gg)){b3O.wxVkey=1
var x5O=_v()
_(b3O,x5O)
var o6O=_oz(z,27,e,s,gg)
var f7O=_gd(x[0],o6O,e_,d_)
if(f7O){
var c8O=_1z(z,26,e,s,gg) || {}
var cur_globalf=gg.f
x5O.wxXCkey=3
f7O(c8O,c8O,x5O,gg)
gg.f=cur_globalf
}
else _w(o6O,x[0],49,30)
}
var h9O=_v()
_(e2O,h9O)
var o0O=function(oBP,cAP,lCP,gg){
var tEP=_v()
_(lCP,tEP)
var eFP=_oz(z,32,oBP,cAP,gg)
var bGP=_gd(x[0],eFP,e_,d_)
if(bGP){
var oHP=_1z(z,31,oBP,cAP,gg) || {}
var cur_globalf=gg.f
tEP.wxXCkey=3
bGP(oHP,oHP,tEP,gg)
gg.f=cur_globalf
}
else _w(eFP,x[0],52,30)
return lCP
}
h9O.wxXCkey=2
_2z(z,29,o0O,e,s,gg,h9O,'card','index','id')
var o4O=_v()
_(e2O,o4O)
if(_oz(z,33,e,s,gg)){o4O.wxVkey=1
}
b3O.wxXCkey=1
o4O.wxXCkey=1
_(oJO,e2O)
_(oHO,oJO)
var cIO=_v()
_(oHO,cIO)
if(_oz(z,34,e,s,gg)){cIO.wxVkey=1
}
cIO.wxXCkey=1
_(r,oHO)
var bAO=_v()
_(r,bAO)
if(_oz(z,35,e,s,gg)){bAO.wxVkey=1
var xIP=_n('quick-nav')
_rz(z,xIP,'wxappPageUrl',36,e,s,gg)
_(bAO,xIP)
}
var oBO=_v()
_(r,oBO)
if(_oz(z,37,e,s,gg)){oBO.wxVkey=1
var oJP=_mz(z,'modal-info',['bind:confirm',38,'modalInfoData',1],[],e,s,gg)
_(oBO,oJP)
}
bAO.wxXCkey=1
bAO.wxXCkey=3
oBO.wxXCkey=1
oBO.wxXCkey=3
e0N.pop()
e0N.pop()
e0N.pop()
e0N.pop()
e0N.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1],x[2],x[3],x[4],x[5]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx18_XC_32";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx18_XC_32();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/my_pages/ecard/index/index.wxml'] = [$gwx18_XC_32, './pages/my_pages/ecard/index/index.wxml'];else __wxAppCode__['pages/my_pages/ecard/index/index.wxml'] = $gwx18_XC_32( './pages/my_pages/ecard/index/index.wxml' );
	;__wxRoute = "pages/my_pages/ecard/index/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/my_pages/ecard/index/index.js";define("pages/my_pages/ecard/index/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){if(e&&e.__esModule)return e;var a={};if(null!=e)for(var t in e)Object.prototype.hasOwnProperty.call(e,t)&&(a[t]=e[t]);return a.default=e,a}function a(e){return"number"==typeof e&&!isNaN(e)}function t(e,a){if(e instanceof Date||(e=new Date(e)),isNaN(e.valueOf()))return"";var t=function(e){return e<10?"0"+e:e};return a.replace(/YYYY/g,e.getFullYear()).replace(/MM/g,t(e.getMonth()+1)).replace(/DD/g,t(e.getDate()))}var n=e(require("../../../../common/toast/toast.js")),s=e(require("../../models/ecard_data")),i=require("../../../../bases/page.js"),r=e(require("../../../../common/fe_helper.js")),o=function(e){return e&&e.__esModule?e:{default:e}}(require("../../../../libs/promise.min")),u=e(require("../../../../api/Ptag/Ptag_constants")),c=require("../../../../api/Ptag/Ptag_utils.js"),d=require("../common/utils.js"),l=getApp().debug("我的E卡");new i.JDPage({data:{currentPage:"0",scrollTop:0,error:null,isInitialDataReady:!1,isFirstLoadReady:!1,isFetchingUsable:!1,isFetchingUnusable:!1,isAllUsableDataLoaded:!1,isAllUnusableDataLoaded:!1,usableCardList:[],unusableCardList:[],usableData:{pageSize:10,nextPage:1,sumCount:""},unusableData:{pageSize:10,nextPage:1,sumCount:""},navBarData:{pageKey:"ecard_list",isShowCapsule:!0,title:"礼品卡"},navHeight:0,isSupportNav:!0,firstShow:!1,modalInfoData:{}},onLoad:function(){this.data.firstShow=!0,this.fetchMoreData(),this.goUse=r.throttle(this.goUse,1500)},onShow:function(){this.data.firstShow||this.$goto("/pages/my_pages/ecard/index/index",{},"redirectTo")},onHide:function(){this.data.firstShow=!1},handleScrollToLower:function(){this.fetchMoreData()},handleClickErrorPanel:function(){this.setData({error:null}),this.fetchMoreData()},changePage:function(e){var a=e.currentTarget.dataset.index;a!=this.data.currentPage&&this.setData({currentPage:a,scrollTop:0}),0==a&&c.PtagUtils.addPtag(u.ECARD_USABLE_TAB),1==a&&c.PtagUtils.addPtag(u.ECARD_INVALID_TAB)},fetchMoreData:function(){var e=this;return o.default.resolve().then(function(){var a=e.data,t="0"===a.currentPage?"usable":"unusable",s=a.isAllUsableDataLoaded,i=a.isAllUnusableDataLoaded,r="usable"==t?s:i;if(!a.error&&!("usable"==t&&a.isFetchingUsable||"unusable"==t&&a.isFetchingUnusable||r)){var u=o.default.resolve();return e.data.isInitialDataReady?("usable"==t&&e.setData({isFetchingUsable:!0}),"unusable"==t&&e.setData({isFetchingUnusable:!0}),u=u.then(function(){return e.fetchMoreCardsData(t)})):(e.setData({isFetchingUsable:!0,isFetchingUnusable:!0}),u=(u=o.default.all([e.fetchMoreCardsData("usable"),e.fetchMoreCardsData("unusable")])).then(function(){e.setData({isInitialDataReady:!0})})),u.catch(function(a){l("fetchMoreData",a),e.setData({error:!0}),n.show({icon:n.ICON.ERROR,content:"获取卡列表失败，请重试",duration:2e3})}).then(function(){e.data.isFirstLoadReady||e.setData({isFetchingUsable:!1,isFetchingUnusable:!1,isAllUsableDataLoaded:e.isAllDataLoaded("usable"),isAllUnusableDataLoaded:e.isAllDataLoaded("unusable"),isFirstLoadReady:!0}),"usable"==t?e.setData({isFetchingUsable:!1,isAllUsableDataLoaded:e.isAllDataLoaded(t)}):"unusable"==t&&e.setData({isFetchingUnusable:!1,isAllUnusableDataLoaded:e.isAllDataLoaded(t)}),e.data.isAllUsableDataLoaded&&e.data.isAllUnusableDataLoaded&&e.speedMark(5).speedReport()})}})},isAllDataLoaded:function(e){var t=this.data,n=t.usableData,s=t.unusableData;return"usable"==e?!a(n.nextPage):"unusable"==e?!a(s.nextPage):""},fetchMoreCardsData:function(e){var t=this;return o.default.resolve().then(function(){var n=t.data,i=n.usableData,r=n.unusableData,o="usable"==e?i:r,u=o.nextPage,c=o.pageSize,d="usable"==e?1:0;if(a(u))return s.getJDGiftCards(u,c,d).then(function(n){t.data.isInitialDataReady||"usable"!=e||t.speedMark(4).speedReport();var s=n.time?new Date(1e3*n.time):new Date,o=function(e,a){return 0==e?"已使用":1==e?"已使用":4==e?"已作废":100==e?"已冻结":a?"已过期":""},d=n.giftCards.map(function(e){var a=new Date(e.endTime.replace(/-/g,"/")),n=s>=a,i={2:"jdcard",3:"ecard",106:"jpcard"}[e.type]||"other";return{id:e.id,type:i,name:t.getCardName(i),expiredTimeDesc:t.getExpiredTimeDesc(e),amount:Number(e.sumAmount).toFixed(2),used:Number(e.usedAmount).toFixed(2),balance:Number(e.sumAmount-e.usedAmount).toFixed(2),isUsable:0==e.state&&!n,isExpired:n,stateText:o(e.state,n),description:e.ableDesc||e.disableDesc||"无相关描述",card:e}}),l=Math.ceil(n.sumCount/c),g=a(l)&&u<l?u+1:null;"usable"==e?t.setData({usableData:Object.assign(i,{nextPage:g,sumCount:"("+Number(n.sumCount)+")"}),usableCardList:t.data.usableCardList.concat(d)},function(){t.data.isInitialDataReady||t.speedMark(5).speedReport()}):"unusable"==e&&t.setData({unusableData:Object.assign(r,{nextPage:g,sumCount:"("+Number(n.sumCount)+")"}),unusableCardList:t.data.unusableCardList.concat(d)})})})},getCardName:function(e){switch(String(e).toLowerCase()){case"ecard":return"京东E卡";case"jdcard":return"京东卡";case"jpcard":return"京品卡";default:return"其他卡"}},getExpiredTimeDesc:function(e){if(e.neverExpire)return"激活时间："+t(new Date(e.activeTime.replace(/-/g,"/")),"YYYY.MM.DD")+"（永久有效）";var a=new Date(e.beginTime.replace(/-/g,"/")),n=new Date(e.endTime.replace(/-/g,"/"));return t(a,"YYYY.MM.DD")+"-"+t(n,"YYYY.MM.DD")+"有效"},navigateToBuyEcard:function(){this.$goto("/pages/h5/index",{url:"https://pro.m.jd.com/mini/active/3eFp9PzqrYV514oE4vCWF1V8xDBa/index.html?wxAppName=jd&ptag=7155.1.263"})},navigateToBindingPage:function(){var e=this;c.PtagUtils.addPtag(u.ECARD_BINDCARD),this.validateUserPinState().then(function(a){a&&e.$goto("/pages/my_pages/ecard/bind/bind")}).catch(function(e){wx.showModal({content:"获取帐号信息失败，请重试。",success:function(e){}})})},validateUserPinState:function(){var e=this;return s.getPinFlw("721194668").then(function(a){var t=a.state;if(0==t)return!0;var n=encodeURIComponent("礼品卡列表"),s=encodeURIComponent("/pages/my_pages/ecard/index/index"),i=encodeURIComponent("721194668");a.url=(0,d.addUrlParam)(a.url,{returnText:n,returnUrl:s,sceneid:i}),3!=t?wx.showModal({content:"您当前登录的是临时京东账号，绑定礼品卡需先登录或注册正式京东账号。",success:function(t){t.confirm&&e.$goto("/pages/h5/index",{url:a.url})}}):wx.showModal({content:"您当前账号为临时京东账号，需切换至正式京东账号。",confirmText:"切换账号",success:function(t){t.confirm&&e.changeAccount(a)}})})},changeAccount:function(e){var a=this,t="";if(e&&Array.isArray(e.otherPin)&&e.otherPin.some(function(e){if(0==e.defaultFlag)return t=e.pin,!0}),!t)return wx.showModal({content:"您当前账号为临时京东账号，需切换至正式京东账号。请至[微信-发现-购物-个人中心-账号管理]切换账号。",success:function(e){}}),!1;s.switchAccount({expectPin:t}).then(function(){n.show({icon:n.ICON.SUCCESS,content:"您已切换至正式京东账号"+t,duration:2e3}),setTimeout(function(){a.$goto("/pages/my_pages/ecard/index/index",{},"redirectTo")},800)}).catch(function(e){wx.showModal({content:"您当前账号为临时京东账号，需切换至正式京东账号。请至[微信-发现-购物-个人中心-账号管理]切换账号",success:function(e){}})})},useHelpTap:function(e){c.PtagUtils.addPtag(u.ECARD_USEHELP);var a={show:!0,title:"使用说明",confirmText:"我知道了",content:[{subContent:["1、京东E卡（以下称“E卡”）指由 北京京东世纪贸易有限公司（“本公司”）发行的，可以在www.jd.com（“本网站”）上购买自营商品（“自营商品”指在商品详情页明确标识为自营的商品，但出版物、虚拟产品、部分团购、预售、及抢购商品、投资金银类、夺宝岛、海囤全球、京东大药房、第三方卖家商品及受国家政策影响、法律另有限制性规定涉及的商品不在此内）或服务以及在7fresh APP、7 fresh门店使用的单用途预付卡，暂不能购买English Site中的商品（en.jd.com）。"]},{subContent:["2、为保障资金安全，使用京东E卡之前必须开启支付密码，开启支付密码位置：”个人中心-账号管理-支付密码管理”中开启支付密码，开启支付密码需实名认证。"]},{subContent:["3、电子卡支付完成后可在我的订单-订单详情自行下载卡号卡密，实体卡支付成功后可通过通过订单详情查询配送和物流轨迹。购买京东E卡可开具电子普通发票，订单付款且完成后，可在提交订单时填写的邮箱中接收。"]},{subContent:["4、订单金额中使用礼品卡支付的部分，将不再开具发票，如需发票可开具零元保修发票。"]},{subContent:["5、使用礼品卡支付商品发生退货时，礼品卡支付部分将退回原礼品卡中，不能直接退还现金。"]},{subContent:["6、京东E卡的其他使用规则以《购卡章程》及京东所公示的内容为准。"]}]};this.setData({modalInfoData:a})},onConfirm:function(){this.setData({modalInfoData:{show:!1}})},goUse:function(e){var a=e.currentTarget.dataset.card.card||{},t="https://wq.jd.com/search/searchco?coupon_batch="+encodeURIComponent(a.cardBrand)+"&isEka=true&ecard_name="+encodeURIComponent(a.cardBrandName)+"&remark="+encodeURIComponent(a.ableDesc||a.disableDesc||"无相关描述")+"&coupon_aggregation=yes&ekaType=1";this.$goto("/pages/h5/index",{url:t},{skipSwitchUrl:!0})},getNavInfo:function(e){this.setData({navHeight:e.detail.navHeight,isSupportNav:e.detail.isSupportNav})}});
},{isPage:true,isComponent:true,currentFile:'pages/my_pages/ecard/index/index.js'});require("pages/my_pages/ecard/index/index.js");$gwx18_XC_33=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx18_XC_33 || [];
function gz$gwx18_XC_33_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx18_XC_33_1)return __WXML_GLOBAL__.ops_cached.$gwx18_XC_33_1
__WXML_GLOBAL__.ops_cached.$gwx18_XC_33_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[10],[[7],[3,'toast']]])
Z([3,'toast'])
Z([[10],[[7],[3,'modal']]])
Z([3,'modal'])
Z([[7],[3,'isshow']])
Z([3,'wx_wrap'])
Z([3,'main'])
Z([[2,'=='],[[7],[3,'fzType']],[1,200]])
Z([3,'account_section account_remind'])
Z([[2,'&&'],[[2,'!='],[[7],[3,'accountType']],[1,3]],[[2,'!='],[[7],[3,'accountType']],[1,4]]])
Z([3,'account_remind_text'])
Z([[2,'=='],[[7],[3,'accountType']],[1,1]])
Z([[7],[3,'alias']])
Z([[2,'=='],[[7],[3,'accountType']],[1,3]])
Z(z[10])
Z(z[12])
Z([[7],[3,'otehrAlias']])
Z([[2,'=='],[[7],[3,'accountType']],[1,1]])
Z([[2,'=='],[[7],[3,'accountType']],[1,4]])
Z(z[12])
Z([3,'account_form'])
Z([3,'padding: 0 0px;'])
Z([3,'mod_btns'])
Z([[2,'&&'],[[2,'!='],[[7],[3,'accountType']],[1,1]],[[2,'!='],[[7],[3,'accountType']],[1,3]]])
Z(z[11])
Z([[2,'=='],[[7],[3,'accountType']],[1,3]])
Z([[2,'||'],[[2,'=='],[[7],[3,'accountType']],[1,1]],[[2,'=='],[[7],[3,'accountType']],[1,3]]])
Z([[2,'&&'],[[2,'&&'],[[2,'!='],[[7],[3,'accountType']],[1,1]],[[2,'!='],[[7],[3,'accountType']],[1,3]]],[[2,'!='],[[7],[3,'accountType']],[1,4]]])
})(__WXML_GLOBAL__.ops_cached.$gwx18_XC_33_1);return __WXML_GLOBAL__.ops_cached.$gwx18_XC_33_1
}
__WXML_GLOBAL__.ops_set.$gwx18_XC_33=z;
__WXML_GLOBAL__.ops_init.$gwx18_XC_33=true;
var x=['./pages/my_pages/frozenaccount/frozenaccount.wxml','../../../common/toast/toast.wxml','../../../common/modal/modal.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx18_XC_33_1()
var cLP=e_[x[0]].i
_ai(cLP,x[1],e_,x[0],1,1)
var oNP=_v()
_(r,oNP)
var cOP=_oz(z,1,e,s,gg)
var oPP=_gd(x[0],cOP,e_,d_)
if(oPP){
var lQP=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
oNP.wxXCkey=3
oPP(lQP,lQP,oNP,gg)
gg.f=cur_globalf
}
else _w(cOP,x[0],2,14)
_ai(cLP,x[2],e_,x[0],3,2)
var aRP=_v()
_(r,aRP)
var tSP=_oz(z,3,e,s,gg)
var eTP=_gd(x[0],tSP,e_,d_)
if(eTP){
var bUP=_1z(z,2,e,s,gg) || {}
var cur_globalf=gg.f
aRP.wxXCkey=3
eTP(bUP,bUP,aRP,gg)
gg.f=cur_globalf
}
else _w(tSP,x[0],4,14)
var hMP=_v()
_(r,hMP)
if(_oz(z,4,e,s,gg)){hMP.wxVkey=1
var oVP=_mz(z,'view',['class',5,'id',1],[],e,s,gg)
var xWP=_v()
_(oVP,xWP)
if(_oz(z,7,e,s,gg)){xWP.wxVkey=1
var oXP=_n('view')
_rz(z,oXP,'class',8,e,s,gg)
var fYP=_v()
_(oXP,fYP)
if(_oz(z,9,e,s,gg)){fYP.wxVkey=1
var c3P=_n('view')
_rz(z,c3P,'class',10,e,s,gg)
var o4P=_v()
_(c3P,o4P)
if(_oz(z,11,e,s,gg)){o4P.wxVkey=1
}
var l5P=_v()
_(c3P,l5P)
if(_oz(z,12,e,s,gg)){l5P.wxVkey=1
}
o4P.wxXCkey=1
l5P.wxXCkey=1
_(fYP,c3P)
}
var cZP=_v()
_(oXP,cZP)
if(_oz(z,13,e,s,gg)){cZP.wxVkey=1
var a6P=_n('view')
_rz(z,a6P,'class',14,e,s,gg)
var t7P=_v()
_(a6P,t7P)
if(_oz(z,15,e,s,gg)){t7P.wxVkey=1
}
var e8P=_v()
_(a6P,e8P)
if(_oz(z,16,e,s,gg)){e8P.wxVkey=1
}
t7P.wxXCkey=1
e8P.wxXCkey=1
_(cZP,a6P)
}
var h1P=_v()
_(oXP,h1P)
if(_oz(z,17,e,s,gg)){h1P.wxVkey=1
}
var o2P=_v()
_(oXP,o2P)
if(_oz(z,18,e,s,gg)){o2P.wxVkey=1
var b9P=_v()
_(o2P,b9P)
if(_oz(z,19,e,s,gg)){b9P.wxVkey=1
}
b9P.wxXCkey=1
}
var o0P=_mz(z,'view',['class',20,'style',1],[],e,s,gg)
var fCQ=_n('view')
_rz(z,fCQ,'class',22,e,s,gg)
var cDQ=_v()
_(fCQ,cDQ)
if(_oz(z,23,e,s,gg)){cDQ.wxVkey=1
}
var hEQ=_v()
_(fCQ,hEQ)
if(_oz(z,24,e,s,gg)){hEQ.wxVkey=1
}
var oFQ=_v()
_(fCQ,oFQ)
if(_oz(z,25,e,s,gg)){oFQ.wxVkey=1
}
cDQ.wxXCkey=1
hEQ.wxXCkey=1
oFQ.wxXCkey=1
_(o0P,fCQ)
var xAQ=_v()
_(o0P,xAQ)
if(_oz(z,26,e,s,gg)){xAQ.wxVkey=1
}
var oBQ=_v()
_(o0P,oBQ)
if(_oz(z,27,e,s,gg)){oBQ.wxVkey=1
}
xAQ.wxXCkey=1
oBQ.wxXCkey=1
_(oXP,o0P)
fYP.wxXCkey=1
cZP.wxXCkey=1
h1P.wxXCkey=1
o2P.wxXCkey=1
_(xWP,oXP)
}
else{xWP.wxVkey=2
}
xWP.wxXCkey=1
_(hMP,oVP)
}
hMP.wxXCkey=1
cLP.pop()
cLP.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1],x[2]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx18_XC_33";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx18_XC_33();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/my_pages/frozenaccount/frozenaccount.wxml'] = [$gwx18_XC_33, './pages/my_pages/frozenaccount/frozenaccount.wxml'];else __wxAppCode__['pages/my_pages/frozenaccount/frozenaccount.wxml'] = $gwx18_XC_33( './pages/my_pages/frozenaccount/frozenaccount.wxml' );
	;__wxRoute = "pages/my_pages/frozenaccount/frozenaccount";__wxRouteBegin = true;__wxAppCurrentFile__="pages/my_pages/frozenaccount/frozenaccount.js";define("pages/my_pages/frozenaccount/frozenaccount.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){if(e&&e.__esModule)return e;var o={};if(null!=e)for(var i in e)Object.prototype.hasOwnProperty.call(e,i)&&(o[i]=e[i]);return o.default=e,o}var o=require("../../../bases/page.js"),i=e(require("../../../common/base64/base64")),n=e(require("../../../common/modal/modal.js")),t=e(require("../models/account_data")),s=e(require("../../../common/toast/toast")),r=require("../../../common/login/login"),a=e(require("../../../common/fe_report/usability.js")),c=require("../../../common/logger.js"),u=require("../../../config-api"),d=e(require("../../../common/cookie-v2/cookie.js")),l=new c.Logger("frozenaccount"),m="",p="",f="",g=5,h="",w=void 0,y=-1,b=d.getCookie("wxapp_type"),C=0==b||1==b?(0,u.getHomePage)():"/pages/pingou/index/index";new o.JDPage({data:{fzType:-1,isshow:!1,accountType:3,indexUrl:C,alias:"",otehrAlias:""},onLoad:function(e){m=e.name?decodeURIComponent(i.base64decode(e.name)):m,p=e.alias?decodeURIComponent(i.base64decode(e.alias)):p,C=e.rurl?0==e.rurl.indexOf("/")?e.rurl:"/"+e.rurl:C,g=e.isDefaultAssets>=0?e.isDefaultAssets:5,h=e.otherPin?decodeURIComponent(i.base64decode(e.otherPin)):h,f=e.otehrAlias?decodeURIComponent(i.base64decode(e.otehrAlias)):f,w=e.data||"",y=e.frozenType||-1,l.info(JSON.stringify(w))},onShow:function(){if(200==y&&5==g)return a.umpBiz({bizid:558,operation:9,result:0,message:"_isDefaultAssets="+g}),void this.$goto(this.data.indexUrl,"redirectTo");this.showContents()},onHide:function(){d.removeCookie(["wq_uin","wq_skey"])},onUnload:function(){d.removeCookie(["wq_uin","wq_skey"])},showContents:function(){this.setData({isshow:!0,accountType:g,alias:p,fzType:y,otehrAlias:3==g?f.indexOf(",")>-1?f.split(",")[0]:f:""}),a.umpBiz({bizid:558,operation:5,result:0,message:""})},jumpTo:function(){4==g?this.$goto(decodeURIComponent(C),"redirectTo"):this.$goto(this.data.indexUrl,"redirectTo")},backTo:function(){this.$goto(this.data.indexUrl,"redirectTo")},unbindPin:function(){this.syncLoginCookies(w);var e={sceneid:521192118,pin:i.base64encode(encodeURIComponent(m)),atk:9,rurl:C},o=this;n.show({title:"登录其他京东账号",content:"将解绑您的微信账号与当前京东账号的关联",maxHeight:"360",align:"center",cancelText:"取消",cancelColor:"#000",confirmText:"继续登录",confirmColor:"#3cc51f",showCancel:!0,success:function(){t.unbind(e).then(function(e){0==e.retcode?(0,r.doLogin)({navigateType:"redirectTo"}).then(function(){}).catch(function(e){}):(d.removeCookie(["wq_uin","wq_skey"]),n.show({title:"",content:e.tips||"网络异常，请稍后重试",success:function(){o.$goto(o.data.indexUrl,"redirectTo")},fail:function(){},complete:function(){}}))})},fail:function(){},complete:function(){}})},login:function(){0==g?(a.umpBiz({bizid:558,operation:6,result:0,message:""}),this.unbindPin()):(a.umpBiz({bizid:558,operation:7,result:0,message:""}),this.$goto("/pages/my_pages/accountv2/index",{returnUrl:C,sceneid:521192480,frozen:2,loginData:w},"redirectTo"))},logout:function(){a.umpBiz({bizid:558,operation:6,result:20,message:"新退出登录"}),this.unbindPin()},change:function(){var e=this,o=h.indexOf(",")>-1?h.split(",")[0]:h;this.syncLoginCookies(w);var i=this;t.changeAccount(o).then(function(o){0==o.retcode?(a.umpBiz({bizid:558,operation:8,result:0,message:""}),s.show({icon:s.ICON.WARNING,content:"切换成功，请继续购物",duration:3e3,page:e}),e.$setTimeout(function(){i.$goto(decodeURIComponent(C),{},"redirectTo")},1e3)):(d.removeCookie(["wq_uin","wq_skey"]),s.show({icon:s.ICON.WARNING,content:"切换账号失败，请继续购物。",duration:3e3,page:e}),e.$setTimeout(function(){i.$goto(e.data.indexUrl,{},"redirectTo")},1e3))})},syncLoginCookies:function(e){try{e.jdpin=e.pin,e.wq_uin=e.wid,e.wq_skey=e.skey,d.setCookie({data:e,defaultExpires:!0},!0)}catch(e){a.umpBiz({bizid:558,operation:16,result:1,message:e+JSON.stringify(getApp().systemInfo)+"个人中心冻结账号页面badjs定位log"})}}});
},{isPage:true,isComponent:true,currentFile:'pages/my_pages/frozenaccount/frozenaccount.js'});require("pages/my_pages/frozenaccount/frozenaccount.js");$gwx18_XC_34=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx18_XC_34 || [];
function gz$gwx18_XC_34_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx18_XC_34_1)return __WXML_GLOBAL__.ops_cached.$gwx18_XC_34_1
__WXML_GLOBAL__.ops_cached.$gwx18_XC_34_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'getNavInfo'])
Z([[7],[3,'navBarData']])
})(__WXML_GLOBAL__.ops_cached.$gwx18_XC_34_1);return __WXML_GLOBAL__.ops_cached.$gwx18_XC_34_1
}
__WXML_GLOBAL__.ops_set.$gwx18_XC_34=z;
__WXML_GLOBAL__.ops_init.$gwx18_XC_34=true;
var x=['./pages/my_pages/guide/guide.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx18_XC_34_1()
var oHQ=_mz(z,'nav-bar',['bindgetnavinfo',0,'navBarData',1],[],e,s,gg)
_(r,oHQ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx18_XC_34";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx18_XC_34();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/my_pages/guide/guide.wxml'] = [$gwx18_XC_34, './pages/my_pages/guide/guide.wxml'];else __wxAppCode__['pages/my_pages/guide/guide.wxml'] = $gwx18_XC_34( './pages/my_pages/guide/guide.wxml' );
	;__wxRoute = "pages/my_pages/guide/guide";__wxRouteBegin = true;__wxAppCurrentFile__="pages/my_pages/guide/guide.js";define("pages/my_pages/guide/guide.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";new(require("../../../bases/page.js").JDPage)({data:{navBarData:{pageKey:"wallet_balance_introduce",isShowCapsule:!0,title:"账户余额"},navHeight:0},getNavInfo:function(a){this.setData({navHeight:a.detail.navHeight})}});
},{isPage:true,isComponent:true,currentFile:'pages/my_pages/guide/guide.js'});require("pages/my_pages/guide/guide.js");$gwx18_XC_35=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx18_XC_35 || [];
function gz$gwx18_XC_35_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx18_XC_35_1)return __WXML_GLOBAL__.ops_cached.$gwx18_XC_35_1
__WXML_GLOBAL__.ops_cached.$gwx18_XC_35_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
})(__WXML_GLOBAL__.ops_cached.$gwx18_XC_35_1);return __WXML_GLOBAL__.ops_cached.$gwx18_XC_35_1
}
__WXML_GLOBAL__.ops_set.$gwx18_XC_35=z;
__WXML_GLOBAL__.ops_init.$gwx18_XC_35=true;
var x=['./pages/my_pages/mid/components/bind-loading/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx18_XC_35_1()
var aJQ=_v()
_(r,aJQ)
if(_oz(z,0,e,s,gg)){aJQ.wxVkey=1
}
aJQ.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx18_XC_35";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx18_XC_35();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/my_pages/mid/components/bind-loading/index.wxml'] = [$gwx18_XC_35, './pages/my_pages/mid/components/bind-loading/index.wxml'];else __wxAppCode__['pages/my_pages/mid/components/bind-loading/index.wxml'] = $gwx18_XC_35( './pages/my_pages/mid/components/bind-loading/index.wxml' );
	;__wxRoute = "pages/my_pages/mid/components/bind-loading/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/my_pages/mid/components/bind-loading/index.js";define("pages/my_pages/mid/components/bind-loading/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=function(e){return e&&e.__esModule?e:{default:e}}(require("./page"));new(require("../../../../../common/wqvue/indexv1.2").WqComponent)(e.default,"bind-loading");
},{isPage:false,isComponent:true,currentFile:'pages/my_pages/mid/components/bind-loading/index.js'});require("pages/my_pages/mid/components/bind-loading/index.js");$gwx18_XC_36=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx18_XC_36 || [];
function gz$gwx18_XC_36_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx18_XC_36_1)return __WXML_GLOBAL__.ops_cached.$gwx18_XC_36_1
__WXML_GLOBAL__.ops_cached.$gwx18_XC_36_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[10],[[7],[3,'modal']]])
Z([3,'modal'])
Z([[10],[[7],[3,'toast']]])
Z([3,'toast'])
Z([[7],[3,'showLoading']])
})(__WXML_GLOBAL__.ops_cached.$gwx18_XC_36_1);return __WXML_GLOBAL__.ops_cached.$gwx18_XC_36_1
}
__WXML_GLOBAL__.ops_set.$gwx18_XC_36=z;
__WXML_GLOBAL__.ops_init.$gwx18_XC_36=true;
var x=['./pages/my_pages/mid/mid.wxml','../../../common/modal/modal.wxml','../../../common/toast/toast.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx18_XC_36_1()
var eLQ=e_[x[0]].i
_ai(eLQ,x[1],e_,x[0],2,2)
var bMQ=_v()
_(r,bMQ)
var oNQ=_oz(z,1,e,s,gg)
var xOQ=_gd(x[0],oNQ,e_,d_)
if(xOQ){
var oPQ=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
bMQ.wxXCkey=3
xOQ(oPQ,oPQ,bMQ,gg)
gg.f=cur_globalf
}
else _w(oNQ,x[0],3,14)
_ai(eLQ,x[2],e_,x[0],4,2)
var fQQ=_v()
_(r,fQQ)
var cRQ=_oz(z,3,e,s,gg)
var hSQ=_gd(x[0],cRQ,e_,d_)
if(hSQ){
var oTQ=_1z(z,2,e,s,gg) || {}
var cur_globalf=gg.f
fQQ.wxXCkey=3
hSQ(oTQ,oTQ,fQQ,gg)
gg.f=cur_globalf
}
else _w(cRQ,x[0],5,14)
var cUQ=_n('bind-loading')
_rz(z,cUQ,'show',4,e,s,gg)
_(r,cUQ)
eLQ.pop()
eLQ.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1],x[2]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx18_XC_36";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx18_XC_36();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/my_pages/mid/mid.wxml'] = [$gwx18_XC_36, './pages/my_pages/mid/mid.wxml'];else __wxAppCode__['pages/my_pages/mid/mid.wxml'] = $gwx18_XC_36( './pages/my_pages/mid/mid.wxml' );
	;__wxRoute = "pages/my_pages/mid/mid";__wxRouteBegin = true;__wxAppCurrentFile__="pages/my_pages/mid/mid.js";define("pages/my_pages/mid/mid.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){if(e&&e.__esModule)return e;var o={};if(null!=e)for(var t in e)Object.prototype.hasOwnProperty.call(e,t)&&(o[t]=e[t]);return o.default=e,o}var o=e(require("../../../common/cookie-v2/cookie")),t=require("../../../bases/page"),n=require("./utils"),i=e(require("../../../common/toast/toast")),r=e(require("../../../common/modal/modal")),a=require("./model"),s=e(require("../../../common/navigator.js"));new t.JDPage({data:{isInit:!1,showLoading:!1},syncLoginCookies:function(e,t){return new Promise(function(n){var i=[];for(var r in e)null!=e[r]&&""!==e[r]?i.push({name:r,value:e[r],options:"wq_skey"===r?{maxAge:+t||7200}:{}}):delete e[r];o.setLoginCookies(i,n)})},go2Page:function(e,o){try{if(e){var t=["navigateTo","redirectTo","switchTab","reLaunch"],i=t.indexOf(o),r=i>-1?0==i?t[1]:o:t[1];return void s.goto(e,{},{method:r})}throw new Error(0)}catch(t){!function(t,i){(0,n.umpLog)(2,t,{url:e,type:o,code:t,errMsg:i}),s.goto("/pages/index/index",{srcs:"loginrisk"},{method:"reLaunch"})}(404,""+(t&&t.message))}},go2LoginPage:function(e,o){s.goto("/pages/my_pages/accountv2/index",{ptag:"7608.3.2",sceneid:"721194798",navBackType:o||"redirectTo",returnUrl:encodeURIComponent(e)},{method:"redirectTo"})},onLoad:function(e){var t=this;try{var i=e||{},s=i.purl,c=void 0===s?"":s,u=i.pbiz,g=void 0===u?"":u,d=i.pdpin,m=void 0===d?0:d,p=i.ptype,f=void 0===p?"":p,h=i.token,l=void 0===h?"":h,v=decodeURIComponent(c)||"",w=decodeURIComponent(f)||"";l?(this.setData({showLoading:!0}),(0,a.getLoginToken)({token:l,appid:"wx91d27dbf599dff74"}).then(function(e){return(0,n.isType)(e,"Object")?t.syncLoginCookies(e.data,e.maxAge).then(function(){return g?(0,a.getAuthToken)({biz:g,dpin:m}):Promise.resolve(1)}):Promise.reject(e)}).then(function(e){var i=function(){var e=arguments.length>0&&void 0!==arguments[0]&&arguments[0];t.setData({isInit:!0,showLoading:!1}),e?t.go2LoginPage(v,w):t.go2Page(v,w)};if((0,n.isType)(e,"Object")){var r=e||{},a=r.action,s=void 0===a?998:a,c=r.token,u=void 0===c?"":c;return 1!=m&&0==s||1==m&&[0,1,2,3].indexOf(+s)>-1?(o.setLoginCookie("wq_auth_token",u,{cb:i}),Promise.resolve(1)):(i(!0),Promise.resolve(0))}return(0,n.isType)(e,"Number")?(i(),Promise.resolve(1)):Promise.reject(e)}).catch(function(e){t.setData({showLoading:!1}),r.show({page:t,title:"提示",confirmText:"知道了",confirmColor:"#E93B3D",content:""+(e||"登录认证异常"),complete:function(){return t.go2Page(v,w)}})})):(r.show({page:this,title:"提示",confirmText:"知道了",confirmColor:"#E93B3D",content:"登录认证参数异常",complete:function(){return t.go2Page(v,w)}}),(0,n.umpError)(1,{param:e,msg:"登录认证中间页参数丢失"}))}catch(e){r.show({page:this,title:"提示",confirmText:"知道了",complete:this.go2Page,confirmColor:"#E93B3D",content:"登录认证参数错误～"}),(0,n.umpError)(1,{e:""+(e&&e.message),msg:"登录认证中间页全局异常"})}},onShow:function(){var e=this.data.isInit;void 0!==e&&e&&i.show({icon:i.ICON.INFO,content:"认证会话已结束"})}});
},{isPage:true,isComponent:true,currentFile:'pages/my_pages/mid/mid.js'});require("pages/my_pages/mid/mid.js");$gwx18_XC_37=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx18_XC_37 || [];
function gz$gwx18_XC_37_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx18_XC_37_1)return __WXML_GLOBAL__.ops_cached.$gwx18_XC_37_1
__WXML_GLOBAL__.ops_cached.$gwx18_XC_37_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx18_XC_37_1);return __WXML_GLOBAL__.ops_cached.$gwx18_XC_37_1
}
__WXML_GLOBAL__.ops_set.$gwx18_XC_37=z;
__WXML_GLOBAL__.ops_init.$gwx18_XC_37=true;
var x=['./pages/my_pages/newpay/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx18_XC_37_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx18_XC_37";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx18_XC_37();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/my_pages/newpay/index.wxml'] = [$gwx18_XC_37, './pages/my_pages/newpay/index.wxml'];else __wxAppCode__['pages/my_pages/newpay/index.wxml'] = $gwx18_XC_37( './pages/my_pages/newpay/index.wxml' );
	;__wxRoute = "pages/my_pages/newpay/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/my_pages/newpay/index.js";define("pages/my_pages/newpay/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../bases/page"),a=function(t){if(t&&t.__esModule)return t;var a={};if(null!=t)for(var e in t)Object.prototype.hasOwnProperty.call(t,e)&&(a[e]=t[e]);return a.default=t,a}(require("../../../common/fe_report/usability")),e=require("../../my/index/const/const"),o=require("./reportManager");new t.JDPage({data:{contractData:{appId:"wxbd687630cd02ce1d",path:"pages/index/index",extraData:{appid:"wx91d27dbf599dff74",contract_code:"jd00792403051731380833470639",contract_display_account:"yuwen025",mch_id:"1410712202",notify_url:"https://psc-api-pre.jd.com/api/wx/wxSigningCallback",plan_id:"121106",request_serial:"4056314575823775744",sign:"E1840E7AB8543DA9C06F0264D46D2964",timestamp:"1709869200"}},isReturn:!1},onLoad:function(t){var e=t.miniSignParams;if(e){var o=decodeURIComponent(e);try{var n=JSON.parse(o);if(n&&n.extraData){var r=JSON.parse(n.extraData);n.extraData=r,this.setData({contractData:n}),console.log("get contract info111111=====>",n)}else a.report(26,1,"解析入参失败了"+e,57)}catch(t){a.report(26,1,"获取融合页的入参失败"+t,57)}}},onShow:function(){(0,o.reportExposure)({eid:"W_jdgwxcx_MyJD_accountSet_nopasswordpopup_expo",pageId:"W_jdgwxcx_MyJD_accountSet_page"}),this.data.isReturn&&this.returnToAccount()},onUnload:function(){},setNavInfo:function(t){var a=t.detail,e=a.isSupportNav,o=a.navHeight;console.log("get nav info======>",t.detail),this.setData({navHeight:o,isSupportNav:e})},returnToAccount:function(){var t=(0,e.getH5Url)("ACCOUNT");this.$goto("/pages/h5/index",{url:t+"?sceneid=11110&state=0&rurl="+encodeURIComponent("/pages/my/index/index")},{method:"redirectTo"})},jumpToContractMiniProgram:function(){(0,o.reportClick)({eid:"W_jdgwxcx_MyJD_accountSet_nopasswordpopup_click",pageId:"W_jdgwxcx_MyJD_accountSet_page"});var t=this;wx.navigateToMiniProgram({appId:this.data.contractData.appId,path:this.data.contractData.path,extraData:this.data.contractData.extraData,success:function(e){a.start("wq.webmonitor.account.method.getContractPay",57,26,6e3)(0),t.setData({isReturn:!0})},fail:function(e){a.start("wq.webmonitor.account.method.getContractPay",57,26,6e3)(1),t.returnToAccount()}})}});
},{isPage:true,isComponent:true,currentFile:'pages/my_pages/newpay/index.js'});require("pages/my_pages/newpay/index.js");$gwx18_XC_38=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx18_XC_38 || [];
function gz$gwx18_XC_38_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx18_XC_38_1)return __WXML_GLOBAL__.ops_cached.$gwx18_XC_38_1
__WXML_GLOBAL__.ops_cached.$gwx18_XC_38_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isLoading']])
Z([[2,'!'],[[7],[3,'isReturn']]])
Z([[10],[[7],[3,'toast']]])
Z([3,'toast'])
})(__WXML_GLOBAL__.ops_cached.$gwx18_XC_38_1);return __WXML_GLOBAL__.ops_cached.$gwx18_XC_38_1
}
__WXML_GLOBAL__.ops_set.$gwx18_XC_38=z;
__WXML_GLOBAL__.ops_init.$gwx18_XC_38=true;
var x=['./pages/my_pages/pay/index.wxml','../../../common/toast/toast.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx18_XC_38_1()
var aXQ=e_[x[0]].i
var tYQ=_v()
_(r,tYQ)
if(_oz(z,0,e,s,gg)){tYQ.wxVkey=1
}
var eZQ=_v()
_(r,eZQ)
if(_oz(z,1,e,s,gg)){eZQ.wxVkey=1
}
_ai(aXQ,x[1],e_,x[0],18,2)
var b1Q=_v()
_(r,b1Q)
var o2Q=_oz(z,3,e,s,gg)
var x3Q=_gd(x[0],o2Q,e_,d_)
if(x3Q){
var o4Q=_1z(z,2,e,s,gg) || {}
var cur_globalf=gg.f
b1Q.wxXCkey=3
x3Q(o4Q,o4Q,b1Q,gg)
gg.f=cur_globalf
}
else _w(o2Q,x[0],19,14)
tYQ.wxXCkey=1
eZQ.wxXCkey=1
aXQ.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx18_XC_38";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx18_XC_38();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/my_pages/pay/index.wxml'] = [$gwx18_XC_38, './pages/my_pages/pay/index.wxml'];else __wxAppCode__['pages/my_pages/pay/index.wxml'] = $gwx18_XC_38( './pages/my_pages/pay/index.wxml' );
	;__wxRoute = "pages/my_pages/pay/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/my_pages/pay/index.js";define("pages/my_pages/pay/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function t(t){if(t&&t.__esModule)return t;var n={};if(null!=t)for(var e in t)Object.prototype.hasOwnProperty.call(t,e)&&(n[e]=t[e]);return n.default=t,n}var n=require("../../../common/logger"),e=t(require("../../../common/toast/toast")),o=require("../../../bases/page"),r=t(require("./model")),i=function(t){return t&&t.__esModule?t:{default:t}}(require("../../../common/wxcontext")),c=t(require("../../../common/fe_report/usability")),u=new n.Logger("my/nonSecretPay");new o.JDPage({data:{isReturn:!1,isLoading:!0,pins:[],textTimer:null,jumpTimer:null},onLoad:function(){this.getContractPay()},onShow:function(){this.data.isReturn&&this.returnToAccount()},onUnload:function(){clearTimeout(this.textTimer),clearTimeout(this.jumpTimer)},getContractPay:function(){var t=this;this.textTimer=setTimeout(function(){t.setData({tips:"环境安全，检测通过",isLoading:!1})},2700),r.contractpappay().then(function(n){t.setData({contractData:n}),r.accountInfo().then(function(n){var o=[];n&&n.currPinInfo&&n.currPinInfo.pin&&o.push(n.currPinInfo.pin),n&&n.otherPinInfo&&n.otherPinInfo.forEach(function(t){t.pin&&o.push(t.pin)}),o.length>0?t.setData({tips:"环境安全，检测通过",isLoading:!1,pins:o}):(e.show({content:"开通失败，请稍后再试"}),setTimeout(function(){t.returnToAccount()},2e3))})}).catch(function(n){u.error(n),n&&n.errcode&&(e.show({content:n.msg||"开通失败，请稍后再试"}),setTimeout(function(){t.returnToAccount()},2e3))})},jumpToContractSucc:function(){c.start("wq.webmonitor.account.method.getContractPay",57,26,6e3)(0),this.setData({isReturn:!0})},jumpToContractFail:function(){c.start("wq.webmonitor.account.method.getContractPay",57,26,6e3)(1),this.returnToAccount()},returnToAccount:function(){this.$goto("/pages/h5/index",{url:"https://wqs.jd.com/my/accountv2.shtml?sceneid=11110&state=0&rurl="+(2===i.default.JD.cookie.get("wxapp_type")?encodeURIComponent("/pages/pingou/account/index"):encodeURIComponent("/pages/my/index/index"))+"&ptag=7414.1.5"},{method:"redirectTo"})}});
},{isPage:true,isComponent:true,currentFile:'pages/my_pages/pay/index.js'});require("pages/my_pages/pay/index.js");$gwx18_XC_39=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx18_XC_39 || [];
function gz$gwx18_XC_39_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx18_XC_39_1)return __WXML_GLOBAL__.ops_cached.$gwx18_XC_39_1
__WXML_GLOBAL__.ops_cached.$gwx18_XC_39_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'getNavInfo'])
Z([[7],[3,'navBarData']])
})(__WXML_GLOBAL__.ops_cached.$gwx18_XC_39_1);return __WXML_GLOBAL__.ops_cached.$gwx18_XC_39_1
}
__WXML_GLOBAL__.ops_set.$gwx18_XC_39=z;
__WXML_GLOBAL__.ops_init.$gwx18_XC_39=true;
var x=['./pages/my_pages/silverSetting/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx18_XC_39_1()
var c6Q=_mz(z,'nav-bar',['bindgetnavinfo',0,'navBarData',1],[],e,s,gg)
_(r,c6Q)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx18_XC_39";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx18_XC_39();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/my_pages/silverSetting/index.wxml'] = [$gwx18_XC_39, './pages/my_pages/silverSetting/index.wxml'];else __wxAppCode__['pages/my_pages/silverSetting/index.wxml'] = $gwx18_XC_39( './pages/my_pages/silverSetting/index.wxml' );
	;__wxRoute = "pages/my_pages/silverSetting/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/my_pages/silverSetting/index.js";define("pages/my_pages/silverSetting/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../bases/page"),o=require("./model"),t=require("../../../common/silverHairedTools"),a=require("./reportManager");new e.JDPage({data:{openstatus:!1,navBarData:{pageKey:"my",isShowCapsule:!0,title:"模式切换"},silverInfo:{}},onLoad:function(e){},onShow:function(){var e=getApp().silverHairInfo;e&&"1"==e.oldVersion&&this.setData({openstatus:!0}),(0,a.reportExposure)({eid:"W_jdgwxcx_MyJD_accountSet_silver",eparam:e&&"1"==e.oldVersion?"1":"2",pageId:"W_jdgwxcx_MyJD_accountSet_page"})},onUnload:function(){},getNavInfo:function(e){var o=e.detail,t=o.isSupportNav,a=o.navHeight;console.log("get nav info======>",e.detail),this.setData({navHeight:a,isSupportNav:t})},onTap:function(){var e=this,n=this.data.openstatus?"0":"1";(0,a.reportClick)({eid:"W_jdgwxcx_MyJD_accountSet_silver_click",eparam:"1"==n?"1":"2",pageId:"W_jdgwxcx_MyJD_accountSet_page"});var i=getApp().appType,r=getApp().systemInfo.platform;if("qq"!=i&&"windows"!=r&&"mac"!=r)try{var s=wx.getAppBaseInfo();console.log("get base info====>",s);var p={actionType:n};(0,o.updateSilverInfo)(p).then(function(o){console.log("get update result====>",o.body);var a=o.body;if(a&&"0"==a.code){var n={oldVersion:a.oldVersion,crowdIdentificationSigns:a.crowdIdentificationSigns,openType:a.openType,experimentInfo:{}};(0,t.updateSilverHairInfo)(n),e.setData({openstatus:!e.data.openstatus},function(){var o="已开启长辈版";e.data.openstatus||(o="已切换为标准版"),wx.showToast({title:o,icon:"none",duration:1e3}),e.$setTimeout(function(){e.$goto("/pages/index/index","switchTab")},1500)})}}).catch(function(e){console.error("get error====>",e)})}catch(e){wx.showToast({title:"当前微信版本不支持长辈版，请升级~",icon:"none",duration:2e3})}else wx.showToast({title:"当前功能仅支持手机端微信使用~",icon:"none",duration:2e3})}});
},{isPage:true,isComponent:true,currentFile:'pages/my_pages/silverSetting/index.js'});require("pages/my_pages/silverSetting/index.js");$gwx18_XC_40=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx18_XC_40 || [];
function gz$gwx18_XC_40_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx18_XC_40_1)return __WXML_GLOBAL__.ops_cached.$gwx18_XC_40_1
__WXML_GLOBAL__.ops_cached.$gwx18_XC_40_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[10],[[7],[3,'toast']]])
Z([3,'toast'])
Z([[10],[[7],[3,'modal']]])
Z([3,'modal'])
Z([3,'unbindtel'])
Z([3,'account_form'])
Z([[7],[3,'codeKey']])
Z([[7],[3,'codeError']])
Z([[7],[3,'pswKey']])
Z([[7],[3,'repswKey']])
Z([[2,'!'],[[7],[3,'pswError']]])
Z([[7],[3,'pswError']])
})(__WXML_GLOBAL__.ops_cached.$gwx18_XC_40_1);return __WXML_GLOBAL__.ops_cached.$gwx18_XC_40_1
}
__WXML_GLOBAL__.ops_set.$gwx18_XC_40=z;
__WXML_GLOBAL__.ops_init.$gwx18_XC_40=true;
var x=['./pages/my_pages/unbindtel/unbindtel.wxml','../../../common/toast/toast.wxml','../../../common/modal/modal.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx18_XC_40_1()
var o8Q=e_[x[0]].i
_ai(o8Q,x[1],e_,x[0],1,1)
var c9Q=_v()
_(r,c9Q)
var o0Q=_oz(z,1,e,s,gg)
var lAR=_gd(x[0],o0Q,e_,d_)
if(lAR){
var aBR=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
c9Q.wxXCkey=3
lAR(aBR,aBR,c9Q,gg)
gg.f=cur_globalf
}
else _w(o0Q,x[0],2,14)
_ai(o8Q,x[2],e_,x[0],3,2)
var tCR=_v()
_(r,tCR)
var eDR=_oz(z,3,e,s,gg)
var bER=_gd(x[0],eDR,e_,d_)
if(bER){
var oFR=_1z(z,2,e,s,gg) || {}
var cur_globalf=gg.f
tCR.wxXCkey=3
bER(oFR,oFR,tCR,gg)
gg.f=cur_globalf
}
else _w(eDR,x[0],4,14)
var xGR=_n('form')
_rz(z,xGR,'bindsubmit',4,e,s,gg)
var oHR=_n('view')
_rz(z,oHR,'class',5,e,s,gg)
var fIR=_v()
_(oHR,fIR)
if(_oz(z,6,e,s,gg)){fIR.wxVkey=1
}
var cJR=_v()
_(oHR,cJR)
if(_oz(z,7,e,s,gg)){cJR.wxVkey=1
}
var hKR=_v()
_(oHR,hKR)
if(_oz(z,8,e,s,gg)){hKR.wxVkey=1
}
var oLR=_v()
_(oHR,oLR)
if(_oz(z,9,e,s,gg)){oLR.wxVkey=1
}
var cMR=_v()
_(oHR,cMR)
if(_oz(z,10,e,s,gg)){cMR.wxVkey=1
}
var oNR=_v()
_(oHR,oNR)
if(_oz(z,11,e,s,gg)){oNR.wxVkey=1
}
fIR.wxXCkey=1
cJR.wxXCkey=1
hKR.wxXCkey=1
oLR.wxXCkey=1
cMR.wxXCkey=1
oNR.wxXCkey=1
_(xGR,oHR)
_(r,xGR)
o8Q.pop()
o8Q.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1],x[2]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx18_XC_40";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx18_XC_40();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/my_pages/unbindtel/unbindtel.wxml'] = [$gwx18_XC_40, './pages/my_pages/unbindtel/unbindtel.wxml'];else __wxAppCode__['pages/my_pages/unbindtel/unbindtel.wxml'] = $gwx18_XC_40( './pages/my_pages/unbindtel/unbindtel.wxml' );
	;__wxRoute = "pages/my_pages/unbindtel/unbindtel";__wxRouteBegin = true;__wxAppCurrentFile__="pages/my_pages/unbindtel/unbindtel.js";define("pages/my_pages/unbindtel/unbindtel.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var a in e)Object.prototype.hasOwnProperty.call(e,a)&&(t[a]=e[a]);return t.default=e,t}var t=e(require("../models/account_data")),a=require("../../../bases/page.js"),n=e(require("../../../common/toast/toast")),o=e(require("@base/rsa")),r=e(require("../../../common/base64/base64")),s=e(require("../../../common/localStorage")),i=e(require("../../../common/cookie-v2/cookie.js")),d="",c=521391209,u="/pages/my/index/index",l={};new a.JDPage({data:{codeKey:!1,pswKey:!1,repswKey:!1,codeType:0,codeValue:"",pswValue:"",repswValue:"",timing:0,msgCodeTips:"获取验证码",showTelValue:"",telValue:"",codeError:!1,pswError:!1,rsaObj:{}},onLoad:function(e){d=e.tel||d,c=e.sceneid||c,u=e.rurl||u;try{wx.JD.report.umpBiz({bizid:"558",operation:19,result:0,message:"the views of unbindtel page"})}catch(e){}},onShow:function(){var e=this;s.get("bindoptions",{}).then(function(t){var a=t;l=t,(a.frozen>=0&&a.frozen<=3||1==a.force)&&a.loginData&&e.syncLoginCookies(a.loginData),e.setData({telValue:d,showTelValue:d.substr(0,4)+"***"+d.substr(d.length-4,4)}),e.getCodeType(d),e.getRsaInfo(1)})},onHide:function(){(l.frozen>=0&&l.frozen<=3||1==l.force)&&i.removeCookie(["wq_uin","wq_skey"])},onUnload:function(){(l.frozen>=0&&l.frozen<=3||1==l.force)&&i.removeCookie(["wq_uin","wq_skey"])},judgeStr:function(e){this.setData({codeError:!1,pswError:!1});var t={},a="code"==e.currentTarget.id?1:"psw"==e.currentTarget.id?2:3;t=e.detail.value.length>0?1==a?{codeKey:!0,pswKey:!1,repswKey:!1}:2==a?{pswKey:!0,codeKey:!1,repswKey:!1}:{repswKey:!0,codeKey:!1,pswKey:!1}:1==a?{codeKey:!1}:2==a?{pswKey:!1}:{repswKey:!1},this.setData(t)},deleteValue:function(e){var t={},a="codedelete"==e.currentTarget.id?1:"pswelete"==e.currentTarget.id?2:3;t=1==a?{codeValue:""}:2==a?{pswValue:""}:{repswValue:""},this.setData(t)},getCodeType:function(e){var a=this;t.GetRsaKeyModulus().then(function(n){var s=n.modulus,i=n.index,d=r.base64encode(encodeURIComponent(e));o.setMaxDigits(131);var c=new o.RSAKeyPair("3","10001",s,1024),u=r.base64encode(o.encryptedString(c,d,"PKCS1Padding","RawEncoding"));t.judgeIsCalled(u,i).then(function(e){a.data.codeType=e.checktype,a.setData({codeType:a.data.codeType})})})},getRsaInfo:function(e,a){var n=this;if(1==e&&t.GetRsaKeyModulus().then(function(e){var t=n.data.rsaObj;t.key=e.modulus,t.keyIndex=e.index,t.isGary=!0}).catch(function(e){}),2==e){a=r.base64encode(encodeURIComponent(a));var s=this.data.rsaObj.key;o.setMaxDigits(131);var i=new o.RSAKeyPair("3","10001",s,1024);return r.base64encode(o.encryptedString(i,a,"PKCS1Padding","RawEncoding"))}},getMsgCode:function(e){var a=this,o=this.data.telValue;if(1!=e.target.dataset.timing){var r=this,s=110,i=setInterval(function(){--s<0?(clearInterval(i),r.setData({timing:0,msgCodeTips:"获取"+(0==r.data.codeType?"短信":"语音")+"验证码"})):r.setData({timing:1,msgCodeTips:s+"秒后重新发送"})},1e3);t.getMsgCode(o,this.data.codeType).then(function(e){n.show({icon:n.ICON.WARNING,content:e.tips,duration:2e3,page:a})}).catch(function(e){clearInterval(i),n.show({icon:n.ICON.WARNING,content:"获取验证码失败，请稍后再试",duration:2e3,page:a})})}},unbindtel:function(e){var a=this;if(this.getValidator(e)){var o=e.detail.value.code.replace(/(^\s+)|(\s+$)/g,""),r=e.detail.value.psw.replace(/(^\s+)|(\s+$)/g,""),i={mobile:this.getRsaInfo(2,d),passwd:this.getRsaInfo(2,r),smscode:o,rurl:u,sceneid:c,index:this.data.rsaObj.keyIndex};t.unbindtelandbind(i).then(function(e){if(1==e.data.unbind)return s.remove("bindoptions"),wx.redirectTo({url:"/pages/my_pages/bindresult/bindresult?unbindtel=1&sceneid="+c+"&rurl="+u+"&source=2"}),!0;n.show({icon:n.ICON.WARNING,content:"解除关联失败，请稍后再试",duration:2e3,page:a})}).catch(function(e){if(e&&e.data&&1==e.data.unbind)return n.show({icon:n.ICON.WARNING,content:"手机号码已解绑成功，请继续设置密码完成关联",duration:2e3,page:a}),setTimeout(function(){this.$goto("/pages/my_pages/account/account?sceneid="+c+"&rurl="+u+"&source=2")},2e3),!0;n.show({icon:n.ICON.WARNING,content:e.tips||"解除关联失败，请稍后再试",duration:2e3,page:a})})}},backto:function(){wx.navigateBack()},getValidator:function(e){var t=e.detail.value.code.replace(/(^\s+)|(\s+$)/g,""),a=e.detail.value.psw.replace(/(^\s+)|(\s+$)/g,""),n=e.detail.value.repsw.replace(/(^\s+)|(\s+$)/g,"");if(this.setData({codeError:""==t}),""==t)return!1;if(this.setData({pswError:!(""!=a&&""!=n),pswErrorTips:""==a?"请输入密码":"请再次输入密码"}),""==a||""==n)return!1;var o=/^\w{6,20}$/.test(a),r=/^\d+$/.test(a),s=/^[a-zA-Z]+$/.test(a);return this.setData({pswError:!(o&&!r&&!s),pswErrorTips:!o||r||s?"6-20个字符（字母、数字和符号），建议至少使用2种组合":""}),!(!o||r||s)&&(this.setData({pswError:!(a==n),pswErrorTips:a!=n?"两次密码输入不一致，请重新输入":""}),a==n)},syncLoginCookies:function(e){e.jdpin=e.pin,e.wq_uin=e.wid,e.wq_skey=e.skey,i.setCookie({data:e,defaultExpires:!0})}});
},{isPage:true,isComponent:true,currentFile:'pages/my_pages/unbindtel/unbindtel.js'});require("pages/my_pages/unbindtel/unbindtel.js");