var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){$gwxc++;if($gwxc>=16e3){throw"Dom limit exceeded, please check if there's any mistake you've made."}return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";__wxCodeSpace__.addComponentStaticConfig('free-novel/pages/index',{"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('free-novel/pages/jump',{"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('free-novel/pages/login',{"usingComponents":{}});var __globalThis=(typeof __vd_version_info__!=='undefined'&&typeof __vd_version_info__.globalThis!=='undefined')?__vd_version_info__.globalThis:window;var __webviewId__=__webviewId__;var __wxAppCode__= __wxAppCode__||{};var __subPageFrameReady__=__globalThis.__subPageFrameReady__||function(){};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var __subPageFrameStartTime__=Date.now();var __pluginFrameStartTime_wx4550a456696a513a__ = Date.now();var __globalThis=(typeof __vd_version_info__!=='undefined'&&typeof __vd_version_info__.globalThis!=='undefined')?__vd_version_info__.globalThis:window;var __mainPageFrameReady__ = __globalThis.__mainPageFrameReady__ || function(){}; var __webviewId__ = __webviewId__; var __wxAppCode__= __wxAppCode__ || {}; var __WXML_GLOBAL__= __WXML_GLOBAL__ || {entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0}; ;if(typeof publishDomainComponents==='function')publishDomainComponents({"plugin://wx4550a456696a513a/book-feed":"plugin-private://wx4550a456696a513a/components/public/book-feed/index","plugin://wx4550a456696a513a/recommend-for-entertainment":"plugin-private://wx4550a456696a513a/components/public/recommend-for-entertainment/index","plugin://wx4550a456696a513a/novel-mine":"plugin-private://wx4550a456696a513a/components/public/novel-mine/index","plugin://wx4550a456696a513a/index":"plugin-private://wx4550a456696a513a/pages/index/index","plugin://wx4550a456696a513a/bookShelf":"plugin-private://wx4550a456696a513a/pages/bookShelf/index","plugin://wx4550a456696a513a/bookHistory":"plugin-private://wx4550a456696a513a/pages/bookHistory/index","plugin://wx4550a456696a513a/bookHighScore":"plugin-private://wx4550a456696a513a/pages/bookHighScore/index","plugin://wx4550a456696a513a/reader":"plugin-private://wx4550a456696a513a/pages/reader/index","plugin://wx4550a456696a513a/inform":"plugin-private://wx4550a456696a513a/pages/inform/index","plugin://wx4550a456696a513a/changeTaste":"plugin-private://wx4550a456696a513a/pages/changeTaste/index","plugin://wx4550a456696a513a/searchEdu":"plugin-private://wx4550a456696a513a/search/pages/searchEdu/index","plugin://wx4550a456696a513a/search":"plugin-private://wx4550a456696a513a/search/pages/search/index","plugin://wx4550a456696a513a/welfareArea/index":"plugin-private://wx4550a456696a513a/pages/welfareArea/index/index","plugin://wx4550a456696a513a/welfareArea/detail":"plugin-private://wx4550a456696a513a/pages/welfareArea/detail/index","plugin://wx4550a456696a513a/welfareArea/lite":"plugin-private://wx4550a456696a513a/pages/welfareArea/lite/index",});;(function(){/*v0.5vv_20211229_syb_scopedata*/window.__wcc_version__='v0.5vv_20211229_syb_scopedata';window.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx_wx4550a456696a513a=function(path,global){
if(typeof global === 'undefined') global={};if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
function _(a,b){if(typeof(b)!='undefined')a.children.push(b);}
function _v(k){if(typeof(k)!='undefined')return {tag:'virtual','wxKey':k,children:[]};return {tag:'virtual',children:[]};}
function _n(tag){$gwxc++;if($gwxc>=16000){throw 'Dom limit exceeded, please check if there\'s any mistake you\'ve made.'};return {tag:'wx-'+tag,attr:{},children:[],n:[],raw:{},generics:{}}}
function _p(a,b){b&&a.properities.push(b);}
function _s(scope,env,key){return typeof(scope[key])!='undefined'?scope[key]:env[key]}
function _wp(m){console.warn("WXMLRT_$gwx_wx4550a456696a513a:"+m)}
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

function _gv( )
{if( typeof( window.__webview_engine_version__) == 'undefined' ) return 0.0;
return window.__webview_engine_version__;}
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
var z=__WXML_GLOBAL__.ops_set.$gwx_wx4550a456696a513a || [];
function gz$gwx_wx4550a456696a513a_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_1)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_1
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'closeAddToShelfModal'])
Z([3,'modal'])
Z([3,'noAction'])
Z([3,'modal-container'])
Z([3,'closeAddToShelfModalWithSubs'])
Z([3,'bar-close close-black'])
Z([3,'https://p0.meituan.net/travelcube/cb6a522311fc880469475c0180d15d8f466.png'])
Z([3,'bar-title'])
Z([3,'将本书加入书架？'])
Z([3,'book-info'])
Z([a,[[7],[3,'people']],[3,'万人已将《'],[[7],[3,'bookTitle']],[3,'》加入了书架']])
Z([3,'group-btns'])
Z([3,'noAddToShelf'])
Z([3,'btn-action btn-border btn-normal-mode'])
Z([3,'leave'])
Z([3,'下次再说'])
Z([3,'addToShelf'])
Z([3,'btn-action highlight-yellow'])
Z([3,'立即加入'])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_1);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_1
}
function gz$gwx_wx4550a456696a513a_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_2)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_2
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_2);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_2
}
function gz$gwx_wx4550a456696a513a_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_3)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_3
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'audio-content-list'])
Z([a,[3,'scroll-wrap '],[[2,'?:'],[[7],[3,'useShortHeight']],[1,'short-height'],[1,'']]])
Z([3,'true'])
Z([[7],[3,'scrollTop']])
Z([[7],[3,'contentList']])
Z([3,'index'])
Z([3,'content-item'])
Z([[7],[3,'index']])
Z([[2,'>'],[[6],[[6],[[7],[3,'item']],[3,'chunk']],[3,'length']],[1,0]])
Z([3,'chunkIndex'])
Z([3,'chapInfo'])
Z([[6],[[7],[3,'item']],[3,'chunk']])
Z(z[9])
Z([3,'tapAudioItem'])
Z([a,[3,'audio-item '],[[2,'?:'],[[2,'&&'],[[2,'==='],[[7],[3,'index']],[[2,'-'],[[6],[[7],[3,'contentList']],[3,'length']],[1,1]]],[[2,'==='],[[7],[3,'chunkIndex']],[[2,'-'],[[6],[[6],[[7],[3,'item']],[3,'chunk']],[3,'length']],[1,1]]]],[1,'no-border'],[1,'']],[3,' '],[[2,'?:'],[[2,'==='],[[7],[3,'currentAudioChapterId']],[[6],[[7],[3,'chapInfo']],[3,'chapterId']]],[1,'audio-choose'],[1,'']],[3,' '],[[2,'?:'],[[6],[[7],[3,'chapInfo']],[3,'enableListen']],[1,''],[1,'no-audio']]])
Z([[6],[[7],[3,'chapInfo']],[3,'chapterId']])
Z([[6],[[7],[3,'chapInfo']],[3,'enableListen']])
Z([3,'audio-item-left'])
Z([a,[3,'audio-item-text text-ellipsis '],[[2,'?:'],[[2,'==='],[[7],[3,'currentAudioChapterId']],[[6],[[7],[3,'chapInfo']],[3,'chapterId']]],[1,'chapter-in-listen-text'],[1,'']]])
Z([a,[[6],[[7],[3,'chapInfo']],[3,'chapterName']]])
Z([[2,'==='],[[7],[3,'currentAudioChapterId']],[[6],[[7],[3,'chapInfo']],[3,'chapterId']]])
Z([3,'audio-item-hot'])
Z([[2,'==='],[[7],[3,'playStatus']],[1,'play']])
Z([3,'audio-item-hot-img'])
Z([3,'https://p0.meituan.net/travelcube/05839a7aed90afb3ed7bf1b398962d0f17715.gif'])
Z(z[23])
Z([3,'https://p0.meituan.net/travelcube/fb6b20fde0931cb8c199a5024b0ca044662.png'])
Z([3,'audio-item-right'])
Z(z[20])
Z([3,'audio-item-progress'])
Z([a,[3,'已听'],[[7],[3,'stepPercentLocal']],[3,'%']])
Z([3,'height: 2000rpx;'])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_3);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_3
}
function gz$gwx_wx4550a456696a513a_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_4)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_4
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'tapContainer'])
Z([3,'playback-rate-container'])
Z([3,'playback-rate-title'])
Z([3,'语速设置'])
Z([3,'closeCard'])
Z([[7],[3,'closeIcon']])
Z([3,'playback-rate-content'])
Z([[7],[3,'playbackRateList']])
Z([3,'index'])
Z([3,'selectRate'])
Z([3,'playback-rate-item playback-rate-divider'])
Z([[7],[3,'item']])
Z([[2,'?:'],[[2,'==='],[[7],[3,'playbackRate']],[[7],[3,'item']]],[1,'playback-rate-selected'],[1,'playback-rate-normal']])
Z([a,[[7],[3,'item']],[3,'倍速']])
Z([[2,'==='],[[7],[3,'playbackRate']],[[7],[3,'item']]])
Z([[7],[3,'selectIcon']])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_4);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_4
}
function gz$gwx_wx4550a456696a513a_5(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_5)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_5
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_5=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'hideBottomConfig']])
Z([[2,'!'],[[7],[3,'showPlayer']]])
Z([[7],[3,'showListenBtn']])
Z([a,[3,'listen-block '],[[2,'?:'],[[2,'>'],[[7],[3,'sliderMax']],[1,0]],[1,'big-bottom'],[1,'small-bottom']]])
Z([3,'tapListen'])
Z([3,'listen-btn'])
Z([a,[3,'background-image: url('],[[7],[3,'listenBg']],[3,');']])
Z([[7],[3,'showGuide']])
Z([3,'onGuideClick'])
Z([3,'listen-guide'])
Z([a,z[6][1],[[7],[3,'listenGuideBg']],z[6][3]])
Z([a,[3,'album-block '],z[3][2]])
Z([a,[3,'album-group '],[[2,'?:'],[[2,'&&'],[[2,'!'],[[7],[3,'showListenBtn']]],[[7],[3,'sliderInfoIsVisible']]],[1,'add-margin-bottom'],[1,'no-margin-bottom']]])
Z([a,[3,'background-color: '],[[7],[3,'albumBg']],[3,';']])
Z([3,'tapAlbumCover'])
Z([a,[3,'album-cover-img img-rotate '],[[2,'?:'],[[2,'!=='],[[7],[3,'playStatus']],[1,'play']],[1,'img-stop-rotate'],[1,'img-run-rotate']]])
Z([[7],[3,'rectImageUrl']])
Z([3,'changeAudioStatus'])
Z([3,'play-img'])
Z([3,'album'])
Z([[2,'?:'],[[2,'!=='],[[7],[3,'playStatus']],[1,'play']],[[7],[3,'ALBUM_PLAY_IMG']],[[7],[3,'ALBUM_STOP_IMG']]])
Z([3,'closeAlbum'])
Z([3,'close-img'])
Z([3,'https://p0.meituan.net/travelcube/1647741263b6320abf7b32dd9e609abb769.png'])
Z([a,[3,'audio-player '],[[2,'?:'],[[7],[3,'showPlayer']],[1,'player-show'],[1,'player-hidden']]])
Z([a,[3,'height: '],[[7],[3,'statusBarHeight']],[3,'px;']])
Z([3,'player-nav-bar'])
Z([3,'nav-bar-left'])
Z([3,'onHiddenBtnClick'])
Z([3,'back-img'])
Z([3,'arrow'])
Z([3,'https://p1.meituan.net/travelcube/2023c01b3dd39616661a8a62b6ac60d6762.png'])
Z([[7],[3,'showPlayer']])
Z([3,'listen-task-capsule'])
Z([[7],[3,'bookId']])
Z([[7],[3,'playStatus']])
Z([3,'flex-box'])
Z([a,[3,'book-info-block '],[[2,'?:'],[[7],[3,'shinkMargin']],[1,'book-info-block-shink-margin'],[1,'']]])
Z(z[28])
Z([3,'cover-img'])
Z([3,'book-cover'])
Z([[7],[3,'playImageUrl']])
Z(z[28])
Z([3,'chapter-name'])
Z([3,'book-chapter'])
Z([a,[[7],[3,'chapterName']]])
Z(z[28])
Z([3,'book-name'])
Z(z[47])
Z([a,[[7],[3,'bookName']]])
Z([a,[3,'audio-player-operate-container '],[[2,'?:'],[[7],[3,'shinkMargin']],[1,'audio-player-operate-container-shink-margin'],[1,'']]])
Z(z[28])
Z([3,'audio-content-btn'])
Z([3,'listenAndRead'])
Z([3,'content-img'])
Z([[7],[3,'BOOK_ICON']])
Z([3,'content-number'])
Z([3,'边听边读'])
Z([3,'showPlaybackRateSelector'])
Z(z[52])
Z(z[54])
Z([[7],[3,'SPEED_ICON']])
Z(z[56])
Z([a,[[12],[[6],[[7],[3,'formatRate']],[3,'getRateText']],[[5],[[7],[3,'playbackRate']]]]])
Z([3,'onAddShelfBtnClick'])
Z(z[52])
Z(z[54])
Z([[2,'?:'],[[7],[3,'collected']],[[7],[3,'GRAY_SHELF_ICON']],[[7],[3,'SHELF_ICON']]])
Z([a,[3,'content-number '],[[2,'?:'],[[7],[3,'collected']],[1,'gray-content-number'],[1,'']]])
Z([a,[[2,'?:'],[[7],[3,'collected']],[1,'已加书架'],[1,'加书架']]])
Z([3,'showContentEvent'])
Z(z[52])
Z(z[54])
Z([[7],[3,'CONTENT_IMG']])
Z(z[56])
Z([a,[[6],[[7],[3,'allChapterList']],[3,'length']],[3,'章']])
Z([a,[3,'audio-slider-wrap '],[[2,'?:'],[[7],[3,'shinkMargin']],[1,'audio-slider-shrink-top'],[1,'']]])
Z([3,'slider-left-block'])
Z([3,'#191919'])
Z([3,'rgba(0,0,0,0.06)'])
Z([3,'sliderChange'])
Z([3,'sliderChanging'])
Z(z[78])
Z([3,'audio-slider-block'])
Z([1,true])
Z([3,'audioSlider'])
Z([[7],[3,'maxStep']])
Z([3,'36'])
Z([3,'18'])
Z([a,[[7],[3,'stepTime']],[3,'/'],[[7],[3,'maxStepTime']]])
Z([3,'140'])
Z([1,false])
Z([3,'6'])
Z([3,'3'])
Z(z[84])
Z([[7],[3,'step']])
Z([3,'audio-player-block'])
Z([a,[3,'player-set '],[[2,'?:'],[[7],[3,'shinkMargin']],[1,'player-set-shink-margin'],[1,'']]])
Z([3,'fastbackwardBtnClick'])
Z([3,'fast-btn fast-backward'])
Z([3,'https://p0.meituan.net/travelcube/3216cf1dab15947637343bfaebf1528a3218.png'])
Z([3,'goToPrev'])
Z([3,'prev-btn'])
Z([[2,'?:'],[[7],[3,'existPrev']],[[7],[3,'PREV_BLACK_IMG']],[[7],[3,'PREV_GRAY_IMG']]])
Z(z[17])
Z([3,'play-status'])
Z([3,'player'])
Z([[2,'?:'],[[2,'==='],[[7],[3,'playStatus']],[1,'play']],[[7],[3,'STOP_IMG']],[[2,'?:'],[[2,'==='],[[7],[3,'playStatus']],[1,'stop']],[[7],[3,'PLAY_IMG']],[[7],[3,'WAITING_IMG']]]])
Z([3,'goToNext'])
Z([3,'next-btn'])
Z([[2,'?:'],[[7],[3,'existNext']],[[7],[3,'NEXT_BLACK_IMG']],[[7],[3,'NEXT_GRAY_IMG']]])
Z([3,'fastforwardBtnClick'])
Z([3,'fast-btn fast-forward'])
Z([3,'https://p1.meituan.net/travelcube/b0745aed8ca17eeaf357c52f87e6db6d3215.png'])
Z([3,'closeContentEvent'])
Z([a,[3,'audio-content-gray '],[[2,'?:'],[[7],[3,'showContent']],[1,'gray-show'],[1,'gray-hidden']]])
Z([a,[3,'audio-content-block '],[[2,'?:'],[[7],[3,'showContent']],[1,'audio-content-show'],[1,'audio-content-hidden']],[3,' '],[[2,'?:'],[[2,'&&'],[[7],[3,'showContent']],[[7],[3,'useShortHeight']]],[1,'short-height'],[1,'']]])
Z([3,'content-title-block'])
Z([a,z[49][1]])
Z([3,'content-set-block'])
Z([3,'content-info'])
Z([3,'info-text'])
Z([a,[[7],[3,'bookStatusText']]])
Z([3,'info-text num-margin'])
Z([a,[3,'共'],z[75][1],z[75][2]])
Z([3,'changeOrder'])
Z([3,'chapter-reverse-btn'])
Z([3,'order-img'])
Z([[2,'?:'],[[2,'==='],[[7],[3,'targetOrder']],[1,'order']],[[7],[3,'ORDER_IMG']],[[7],[3,'REVERSE_IMG']]])
Z(z[121])
Z([a,[[2,'?:'],[[2,'==='],[[7],[3,'targetOrder']],[1,'order']],[1,'倒序'],[1,'正序']]])
Z([[7],[3,'allChapterList']])
Z([3,'tapChapterAudio'])
Z([[7],[3,'currentAudioChapterId']])
Z(z[35])
Z([[7],[3,'showContent']])
Z([[7],[3,'stepPercent']])
Z([[7],[3,'targetOrder']])
Z([[7],[3,'useShortHeight']])
Z([[7],[3,'windowHeight']])
Z(z[114])
Z([3,'audio-content-close'])
Z([3,'close-btn'])
Z([3,'关闭'])
Z([3,'closePlaybackRateSetting'])
Z([a,z[115][1],[[2,'?:'],[[7],[3,'playbackRateSelectorShow']],[1,'gray-show'],[1,'gray-hidden']]])
Z([a,z[116][1],[[2,'?:'],[[7],[3,'playbackRateSelectorShow']],[1,'rate-content-show'],[1,'rate-content-hidden']]])
Z([3,'changePlaybackRate'])
Z(z[144])
Z([[7],[3,'playbackRate']])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_5);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_5
}
function gz$gwx_wx4550a456696a513a_6(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_6)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_6
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_6=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_6);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_6
}
function gz$gwx_wx4550a456696a513a_7(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_7)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_7
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_7=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_7);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_7
}
function gz$gwx_wx4550a456696a513a_8(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_8)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_8
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_8=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'hideBookContents'])
Z([[6],[[7],[3,'dragScroll']],[3,'dragEnd']])
Z(z[1])
Z([[6],[[7],[3,'dragScroll']],[3,'dragMoving']])
Z([a,[3,'modal '],[[7],[3,'animate']]])
Z([[2,'!'],[[7],[3,'showCurrentDialog']]])
Z([3,'noAction'])
Z([a,[3,'modal-main '],z[4][2]])
Z([a,[3,'background-color: '],[[6],[[7],[3,'selfThemeConfig']],[1,'background-color']],[3,';']])
Z(z[0])
Z([a,[3,'modal-close modal-close-'],[[6],[[7],[3,'themeConfig']],[3,'name']]])
Z([a,[3,'book-content-info '],z[10][2]])
Z([3,'goToCover'])
Z([3,'book-title-author'])
Z([a,[3,'book-cover book-cover-'],z[10][2]])
Z([[7],[3,'bookCover']])
Z([3,'title-author-wrap'])
Z([a,[3,'book-title text-ellipsis '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'themeConfig']],[3,'name']],[1,'black']],[1,'text-white-5'],[1,'']]])
Z([a,[3,'color: '],[[6],[[7],[3,'selfThemeConfig']],[3,'textColor']]])
Z([a,[[7],[3,'bookTitle']]])
Z([a,[3,'book-author text-ellipsis '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'themeConfig']],[3,'name']],[1,'black']],[1,'text-white-3'],[1,'']]])
Z([a,z[18][1],[[6],[[7],[3,'selfThemeConfig']],[3,'labelTextColor']]])
Z([a,[[7],[3,'bookAuthor']]])
Z([3,'update-info'])
Z([a,[3,'update-text '],z[20][2]])
Z([a,z[18][1],z[21][2]])
Z([a,[[7],[3,'updateInfo']]])
Z([3,'changeOrder'])
Z([a,[3,'reverse-btn '],z[20][2]])
Z([a,z[18][1],z[21][2]])
Z([3,'reverse-icon'])
Z([[2,'?:'],[[7],[3,'needReverse']],[[6],[[7],[3,'selfThemeConfig']],[3,'downIcon']],[[6],[[7],[3,'selfThemeConfig']],[3,'upIcon']]])
Z([a,z[18][1],z[21][2]])
Z([a,[[2,'?:'],[[7],[3,'needReverse']],[1,'倒序'],[1,'正序']],[3,' ']])
Z(z[6])
Z([3,'book-content-detail'])
Z([3,'scroll-wrap scroll-wrap-container'])
Z([[7],[3,'quickScrollShow']])
Z([[6],[[7],[3,'dragScroll']],[3,'dragStart']])
Z([[6],[[7],[3,'dragScroll']],[3,'scrollTopObserve']])
Z([[6],[[7],[3,'dragScroll']],[3,'volumnListObserve']])
Z([a,[3,'quick-scroll quick-scroll-'],z[10][2],[3,' '],[[2,'?:'],[[7],[3,'quickScrollHideAnimation']],[1,'hide-animation'],[1,'']]])
Z([3,'quickScroll'])
Z([[7],[3,'quickScrollTop']])
Z([[7],[3,'contentPageList']])
Z([3,'scrollChange'])
Z([a,[3,'scroll-wrap scroll-wrap-'],[[7],[3,'scrollType']]])
Z([3,'bookScroll'])
Z([[7],[3,'scrollTop']])
Z([3,'true'])
Z([1,false])
Z(z[44])
Z([3,'index'])
Z([a,[3,'content-page content-page-'],z[10][2]])
Z([[7],[3,'index']])
Z([[2,'&&'],[[2,'>='],[[7],[3,'index']],[[2,'-'],[[7],[3,'currentPageId']],[1,1]]],[[2,'<='],[[7],[3,'index']],[[2,'+'],[[7],[3,'currentPageId']],[1,1]]]])
Z([3,'contentIndex'])
Z([3,'contentInfo'])
Z([[6],[[7],[3,'item']],[3,'chapterList']])
Z([[6],[[7],[3,'contentInfo']],[3,'isVolume']])
Z(z[6])
Z([a,[3,'volume-observer volume-item text-ellipsis '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'themeConfig']],[3,'name']],[1,'black']],[1,'volume-item-dark'],[1,'']]])
Z([[6],[[7],[3,'contentInfo']],[3,'volumeName']])
Z([a,z[18][1],z[21][2]])
Z([a,[[6],[[7],[3,'contentInfo']],[3,'displayVolumeName']]])
Z([[2,'==='],[[6],[[7],[3,'themeConfig']],[3,'name']],[1,'black']])
Z([3,'goToChapter'])
Z([a,[3,'chapter-item-dark '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'contentInfo']],[3,'chapterId']],[[7],[3,'currentChapterId']]],[1,'chapter-choose-dark'],[1,'']]])
Z([[6],[[7],[3,'contentInfo']],[3,'chapterId']])
Z([[6],[[7],[3,'contentInfo']],[3,'chapterUrl']])
Z([3,'text-ellipsis chapter-item-content'])
Z([a,z[18][1],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'contentInfo']],[3,'chapterId']],[[7],[3,'currentChapterId']]],[[6],[[7],[3,'selfThemeConfig']],[3,'processColor']],[[6],[[7],[3,'selfThemeConfig']],[3,'textColor']]]])
Z([a,[[6],[[7],[3,'contentInfo']],[3,'chapterName']]])
Z([[2,'==='],[[6],[[7],[3,'contentInfo']],[3,'chapterId']],[[7],[3,'currentChapterId']]])
Z([3,'current-reading-process'])
Z([a,z[18][1],[[6],[[7],[3,'selfThemeConfig']],[3,'processLabelColor']]])
Z([a,[3,'已读 '],[[2,'||'],[[7],[3,'readingPercent']],[1,0]],[3,'% ']])
Z(z[66])
Z([a,[3,'chapter-item  '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'contentInfo']],[3,'chapterId']],[[7],[3,'currentChapterId']]],[1,'chapter-choose'],[1,'']]])
Z(z[68])
Z(z[69])
Z(z[70])
Z([a,z[18][1],z[71][2]])
Z([a,z[72][1]])
Z(z[73])
Z(z[74])
Z([a,z[18][1],z[75][2]])
Z([a,z[76][1],z[76][2],z[76][3]])
Z([a,[3,'height: '],[[6],[[7],[3,'item']],[3,'pageHeight']],[3,'px']])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_8);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_8
}
function gz$gwx_wx4550a456696a513a_9(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_9)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_9
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_9=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'return'])
Z([3,'background'])
Z([a,[3,'modal-container '],[[2,'?:'],[[7],[3,'longImage']],[1,'long-height'],[1,'']]])
Z([3,'hideModal'])
Z([3,'modal-close'])
Z([3,'close'])
Z([3,'https://p0.meituan.net/travelcube/877fcffda3dbb939d116ca40f056f033199.png'])
Z([3,'title'])
Z([a,[[7],[3,'title']]])
Z([3,'subtitle'])
Z([3,'normal-text'])
Z([a,[[7],[3,'prefix']]])
Z([a,[3,'entrance-text '],[[2,'?:'],[[7],[3,'highlightEntrance']],[1,'strong-text'],[1,'']]])
Z([a,[[7],[3,'entrance']]])
Z(z[10])
Z([a,[[7],[3,'suffix']]])
Z([3,'main-image'])
Z([3,'widthFix'])
Z([[7],[3,'imageUrl']])
Z([3,'btn-group'])
Z(z[3])
Z([3,'btn-outline grey-btn'])
Z([3,'leave'])
Z([3,'continue'])
Z([3,'grey-text'])
Z([3,'继续阅读'])
Z([3,'navBack'])
Z([3,'btn-outline yellow-btn'])
Z([3,'yellow-text'])
Z([3,'确定离开'])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_9);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_9
}
function gz$gwx_wx4550a456696a513a_10(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_10)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_10
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_10=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_10);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_10
}
function gz$gwx_wx4550a456696a513a_11(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_11)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_11
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_11=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_11);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_11
}
function gz$gwx_wx4550a456696a513a_12(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_12)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_12
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_12=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_12);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_12
}
function gz$gwx_wx4550a456696a513a_13(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_13)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_13
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_13=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_13);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_13
}
function gz$gwx_wx4550a456696a513a_14(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_14)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_14
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_14=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_14);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_14
}
function gz$gwx_wx4550a456696a513a_15(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_15)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_15
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_15=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
Z([3,'custom-delete-placeholder'])
Z([3,'custom-delete-container'])
Z([3,'click'])
Z([a,[[2,'?:'],[[7],[3,'length']],[1,'custom-delete-active'],[1,'custom-delete-unactive']],[3,' custom-delete-btn']])
Z([3,'删除'])
Z([[7],[3,'length']])
Z([3,'margin: 0 8rpx'])
Z([a,[[7],[3,'length']]])
Z([3,'本 '])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_15);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_15
}
function gz$gwx_wx4550a456696a513a_16(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_16)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_16
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_16=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'clickClose'])
Z([3,'mask'])
Z([[2,'!'],[[7],[3,'showDialog']]])
Z([3,'noAction'])
Z([a,[3,'content animation-'],[[7],[3,'animate']]])
Z(z[0])
Z([3,'close'])
Z([3,'title'])
Z([a,[[7],[3,'title']]])
Z([3,'content-container'])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_16);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_16
}
function gz$gwx_wx4550a456696a513a_17(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_17)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_17
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_17=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_17);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_17
}
function gz$gwx_wx4550a456696a513a_18(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_18)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_18
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_18=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'high-score-card'])
Z([3,'main'])
Z([3,'title-bar'])
Z([3,'title'])
Z([3,'高分精选'])
Z([3,'onMoreBtnClick'])
Z([3,'desc-bar'])
Z([3,'desc'])
Z([3,'更多好书'])
Z([3,'desc-arrow'])
Z([3,'content'])
Z([3,'index'])
Z([3,'book'])
Z([[7],[3,'bookList']])
Z([3,'book.bookId'])
Z([3,'onBookClick'])
Z(z[12])
Z([[6],[[7],[3,'book']],[3,'bookId']])
Z([[7],[3,'index']])
Z([[6],[[7],[3,'book']],[3,'collected']])
Z(z[17])
Z([3,'book-cover-wrap'])
Z([3,'book-cover'])
Z([[6],[[7],[3,'book']],[3,'coverImageUrl']])
Z([[6],[[7],[3,'book']],[3,'cate3Name']])
Z([3,'book-corner'])
Z([3,'book-corner-inner'])
Z([a,[[6],[[7],[3,'book']],[3,'cate3Name']]])
Z(z[17])
Z([3,'book-title'])
Z([a,[[6],[[7],[3,'book']],[3,'bookName']]])
Z(z[17])
Z([3,'book-score'])
Z([3,'book-num'])
Z([a,[[6],[[7],[3,'book']],[3,'score']]])
Z([3,'book-unit'])
Z([3,'分'])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_18);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_18
}
function gz$gwx_wx4550a456696a513a_19(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_19)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_19
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_19=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,''])
Z([3,'background'])
Z([3,'modal-container'])
Z([[2,'?:'],[[7],[3,'backgroundImageUrl']],[[2,'+'],[[2,'+'],[1,'background-image: url('],[[7],[3,'backgroundImageUrl']]],[1,')']],[1,'background: #FFFFFF']])
Z([3,'title'])
Z([a,[[7],[3,'title']]])
Z([3,'subtitle'])
Z([a,[[7],[3,'subTitle']]])
Z([3,'main-image-container'])
Z([[7],[3,'imageUrl']])
Z([3,'main-image-grey'])
Z([3,'main-image'])
Z(z[9])
Z([3,'btn-group'])
Z([3,'hideModal'])
Z([3,'btn-outline grey-btn'])
Z([3,'leave'])
Z([3,'grey-text'])
Z([a,[[7],[3,'cancelText']]])
Z([3,'jumpToLink'])
Z([3,'btn-outline yellow-btn'])
Z([3,'yellow-text'])
Z([a,[[7],[3,'confirmText']]])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_19);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_19
}
function gz$gwx_wx4550a456696a513a_20(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_20)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_20
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_20=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_20);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_20
}
function gz$gwx_wx4550a456696a513a_21(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_21)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_21
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_21=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onSearchBarConfirm'])
Z([a,[3,'nav-bar-search '],[[2,'?:'],[[7],[3,'isMMP']],[1,'mmp-search-width'],[1,'wx-search-width']]])
Z([3,'nav-bar-sesrch-icon-container'])
Z([3,'nav-bar-search-icon'])
Z([3,'https://p1.meituan.net/travelcube/f1e58c1b64f06761b0a006244d947d4f1482.png'])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[7],[3,'swiperList']],[[2,'>'],[[6],[[7],[3,'swiperList']],[3,'length']],[1,0]]],[[6],[[7],[3,'swiperList']],[1,0]]],[[6],[[6],[[7],[3,'swiperList']],[1,0]],[3,'query']]])
Z([[7],[3,'autoplay']])
Z([3,'swiperChange'])
Z([1,true])
Z([a,[3,'nav-bar-search-swiper '],[[2,'?:'],[[7],[3,'isMMP']],[1,'mmp-swiper-width'],[1,'wx-swiper-width']]])
Z([[7],[3,'duration']])
Z([[7],[3,'interval']])
Z(z[8])
Z([[7],[3,'swiperList']])
Z([3,'index'])
Z([[6],[[7],[3,'item']],[3,'query']])
Z([3,'catchTouchMove'])
Z([3,'nav-bar-search-swiper-item'])
Z([3,'nav-bar-search-box'])
Z([a,[[6],[[7],[3,'item']],[3,'query']]])
Z(z[18])
Z([a,[[7],[3,'placeholder']]])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_21);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_21
}
function gz$gwx_wx4550a456696a513a_22(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_22)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_22
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_22=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'compVisible']])
Z([3,'onClickCapsule'])
Z([3,'task-capsule-container'])
Z([3,'task-capsule-process'])
Z([a,[3,'width: '],[[7],[3,'taskCapsuleProcessWidth']],[3,'rpx; transition: '],[[2,'?:'],[[2,'!=='],[[7],[3,'taskCapsuleProcessWidth']],[1,0]],[1,'all 6s'],[1,'none']],[3,';']])
Z([3,'task-capsule-box'])
Z([3,'coin-icon'])
Z(z[6])
Z([3,'https://p0.meituan.net/travelcube/f203ec821a18aa0271bc88a099878e1d3073.png'])
Z([1,false])
Z([1,true])
Z([3,'task-capsule-swiper'])
Z([[7],[3,'swiperCurrentIdx']])
Z([3,'default'])
Z(z[9])
Z(z[10])
Z([[7],[3,'swiperStages']])
Z([3,'swiperCatchTouchMove'])
Z([3,'info-text'])
Z([a,[[7],[3,'item']],[3,' ']])
Z([3,'arrow-icon'])
Z(z[20])
Z([3,'https://p0.meituan.net/travelcube/37847f91383184e36d413f841de17744826.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_22);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_22
}
function gz$gwx_wx4550a456696a513a_23(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_23)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_23
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_23=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_23);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_23
}
function gz$gwx_wx4550a456696a513a_24(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_24)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_24
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_24=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onTapComponent'])
Z([3,'guide-block'])
Z([a,[3,'guide-wrap '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'themeConfig']],[3,'name']],[1,'black']],[1,'white-bg-text'],[1,'black-bg-text']]])
Z([3,'coupon-img add-margin'])
Z([3,'https://p0.meituan.net/travelcube/0f76c755cfb272d1b3aaf1192ee6c4c78681.png@24w_80q'])
Z([3,'count-time'])
Z([3,'登录领福利'])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_24);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_24
}
function gz$gwx_wx4550a456696a513a_25(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_25)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_25
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_25=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
Z([3,'clickMask'])
Z([3,'ture'])
Z([3,'custom-modal-mask'])
Z([3,'custom-modal-content'])
Z([3,'custom-modal-title-wrapper'])
Z([3,'custom-modal-content-title'])
Z([a,[[7],[3,'title']],[3,' ']])
Z([3,'custom-modal-btn-wrapper'])
Z([3,'cancel'])
Z([3,'custom-modal-cancel-btn'])
Z([3,'取消 '])
Z([3,'confirm'])
Z([3,'custom-modal-confirm-btn'])
Z([3,'删除 '])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_25);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_25
}
function gz$gwx_wx4550a456696a513a_26(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_26)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_26
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_26=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'closeModal'])
Z([3,'mask-bg'])
Z([3,'stopBuble'])
Z([3,'model'])
Z([3,'title'])
Z([3,'赚金币兑现金'])
Z([3,'coin-img'])
Z([3,'text-wrap'])
Z([3,'normal-text'])
Z([a,[[7],[3,'subTitle']]])
Z([3,'onContinueBtnClick'])
Z([3,'ok-btn'])
Z([3,'继续阅读'])
Z([3,'onCloseBtnClick'])
Z([3,'close-wrap'])
Z([3,'close-btn'])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_26);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_26
}
function gz$gwx_wx4550a456696a513a_27(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_27)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_27
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_27=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'nodata-container'])
Z([a,[3,'top: '],[[7],[3,'top']],[3,'rpx; left: '],[[7],[3,'left']],[3,'rpx']])
Z([3,'nodata-image'])
Z([[7],[3,'imageUrl']])
Z([3,'nodata-title'])
Z([a,[[7],[3,'title']]])
Z([3,'nodata-subtitle'])
Z([a,[[7],[3,'subTitle']]])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_27);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_27
}
function gz$gwx_wx4550a456696a513a_28(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_28)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_28
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_28=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isMMP']])
Z([3,'nav-bar-mmp'])
Z([a,[3,'height: '],[[7],[3,'statusBarHeight']],[3,'px;']])
Z([3,'navBack'])
Z([3,'nav-bar-area'])
Z([3,'back-img'])
Z([3,'https://p1.meituan.net/travelcube/c4bc72f7541d62708a31f4463ba70d321440.png'])
Z([3,'head-icons'])
Z([a,[3,'padding-top: '],[[7],[3,'customTop']],[3,'px;height:'],[[7],[3,'customHeight']],z[2][3]])
Z([3,'title-text'])
Z(z[3])
Z([3,'back-icon'])
Z([3,'back-img-mini'])
Z(z[6])
Z([3,'empty-block'])
Z([3,'empty-img'])
Z([3,'https://p0.meituan.net/travelcube/94c9d83663bd90090f342b1bfd98ef0e24252.png@750w_80q'])
Z([3,'sorry-text'])
Z([a,[[2,'||'],[[7],[3,'errorTitle']],[1,'非常抱歉，本书已下架']]])
Z([3,'info-text'])
Z([a,[[2,'||'],[[7],[3,'errorInfo']],[1,'请您查阅其他书籍']]])
Z([3,'btnClick'])
Z([3,'info-btn'])
Z([3,'btn-text'])
Z([a,[[2,'||'],[[7],[3,'btnInfo']],[1,'去挑书']]])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_28);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_28
}
function gz$gwx_wx4550a456696a513a_29(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_29)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_29
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_29=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'true'])
Z([3,'tab-placeholder'])
Z(z[0])
Z([3,'novel-index-tab-bar'])
Z([[7],[3,'tabList']])
Z([3,'switchTab'])
Z([3,'tab-bar-area'])
Z([[6],[[7],[3,'item']],[3,'cornerIconType']])
Z([[6],[[7],[3,'item']],[3,'cornerType']])
Z([[6],[[7],[3,'item']],[3,'name']])
Z([[6],[[7],[3,'item']],[3,'pagePath']])
Z([[6],[[7],[3,'item']],[3,'routeSuffix']])
Z([[6],[[7],[3,'item']],[3,'id']])
Z([3,'tab-bar-icon'])
Z([[6],[[7],[3,'item']],[3,'sceneTaskPopVisible']])
Z([3,'red-dot-text'])
Z([3,'领金币'])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'cornerType']],[1,0]])
Z([3,'red-dot-image'])
Z([a,[3,'background-image: url(\x27'],[[6],[[7],[3,'item']],[3,'cornerIcon']],[3,'\x27)']])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'cornerType']],[1,2]])
Z([3,'red-dot'])
Z([[6],[[7],[3,'item']],[3,'cornerText']])
Z(z[15])
Z([a,[[6],[[7],[3,'item']],[3,'cornerText']]])
Z([[2,'?:'],[[6],[[7],[3,'item']],[3,'isCurrentTab']],[[6],[[7],[3,'item']],[3,'selectedIcon']],[[6],[[7],[3,'item']],[3,'icon']]])
Z([3,'tab-bar-text'])
Z([a,[[6],[[7],[3,'item']],[3,'name']]])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_29);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_29
}
function gz$gwx_wx4550a456696a513a_30(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_30)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_30
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_30=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'||'],[[7],[3,'showComponent']],[[7],[3,'isSkeleton']]])
Z([3,'recommend-list-frame'])
Z([3,'module-title'])
Z([3,'精品力荐'])
Z([3,'recommend-book'])
Z([[7],[3,'isSkeleton']])
Z([3,'bookIndex'])
Z([3,'bookInfo'])
Z([[4],[[5],[[5],[[5],[[5],[[5],[1,1]],[1,2]],[1,3]],[1,4]],[1,5]]])
Z(z[6])
Z([3,'recommend-book-view'])
Z([1,true])
Z([[2,'>'],[[6],[[7],[3,'recommendBookList']],[3,'length']],[1,0]])
Z([[7],[3,'recommendBookList']])
Z([3,'index'])
Z([3,'recommend-book-list'])
Z([[7],[3,'index']])
Z([[2,'>'],[[6],[[7],[3,'item']],[3,'length']],[1,0]])
Z(z[6])
Z(z[7])
Z([[7],[3,'item']])
Z(z[6])
Z([3,'onClickRecommendBook'])
Z([[7],[3,'bookInfo']])
Z(z[10])
Z([[6],[[7],[3,'bookInfo']],[3,'bookId']])
Z([[6],[[7],[3,'bookInfo']],[3,'index']])
Z([1,false])
Z([a,[3,'height: '],[[7],[3,'listHeight']],[3,'px']])
Z([[2,'!'],[[7],[3,'noLoadMore']]])
Z([3,'onTapRetry'])
Z([3,'recommend-request-state'])
Z([a,[3,' '],[[2,'?:'],[[7],[3,'requestFail']],[1,'加载失败，点击重试'],[1,'加载中…']],[3,' ']])
Z(z[31])
Z([3,' 您已经到底啦，上滑看看~ '])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_30);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_30
}
function gz$gwx_wx4550a456696a513a_31(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_31)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_31
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_31=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showComp']])
Z([3,'book-container'])
Z([3,'handleClickTitle'])
Z([3,'title-area'])
Z([3,'main-title'])
Z([a,[[7],[3,'title']]])
Z([[7],[3,'subTitle']])
Z([3,'sub-title'])
Z([a,[[7],[3,'subTitle']]])
Z([3,'sub-title-btn'])
Z([3,'book-scroll-view'])
Z([3,'true'])
Z([[2,'?:'],[[7],[3,'bookFixed']],[1,'book-area-fixed'],[1,'book-area']])
Z([[7],[3,'bookList']])
Z([3,'bookId'])
Z([3,'handleClickBook'])
Z([3,'book-item'])
Z([[7],[3,'index']])
Z([a,[3,'margin-right: '],[[2,'?:'],[[7],[3,'bookFixed']],[1,'0'],[1,'24rpx']]])
Z([[6],[[7],[3,'item']],[3,'tagUrl']])
Z([3,'book-tag'])
Z([a,[3,'background-image: url(\x27'],z[19],[3,'\x27)']])
Z([3,'book-cover'])
Z([[6],[[7],[3,'item']],[3,'coverImageUrl']])
Z([3,'book-name-container'])
Z([3,'book-name'])
Z([a,[3,' '],[[6],[[7],[3,'item']],[3,'bookName']],[3,' ']])
Z([[6],[[7],[3,'item']],[3,'isBlur']])
Z([3,'book-name-blur'])
Z([3,'book-info'])
Z([a,[[6],[[7],[3,'item']],[3,'bookTag']]])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_31);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_31
}
function gz$gwx_wx4550a456696a513a_32(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_32)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_32
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_32=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'dataShow']])
Z([3,'bookshelf-container'])
Z([3,'bookshelf-header-title'])
Z([3,'热门小说'])
Z([3,'bookshelf-content-container'])
Z([3,'true'])
Z([3,'bookshelf-content'])
Z([[7],[3,'bookList']])
Z([3,'bookId'])
Z([3,'handleViewNovel'])
Z([3,'bookshelf-item-container'])
Z([[7],[3,'index']])
Z([3,'book-cover'])
Z([[6],[[7],[3,'item']],[3,'coverImageUrl']])
Z([3,'book-name-container'])
Z([3,'book-name'])
Z([a,[3,' '],[[6],[[7],[3,'item']],[3,'bookName']],[3,' ']])
Z([[6],[[7],[3,'item']],[3,'isBlur']])
Z([3,'book-name-blur'])
Z([3,'book-heat'])
Z([a,[[2,'?:'],[[6],[[7],[3,'item']],[3,'heat']],[[2,'+'],[[6],[[7],[3,'item']],[3,'heat']],[1,'万热度']],[1,'']]])
Z([[7],[3,'isSkeleton']])
Z(z[1])
Z([3,'bookshelf-header-title skeleton'])
Z(z[4])
Z(z[6])
Z([[4],[[5],[[5],[[5],[[5],[[5],[1,1]],[1,2]],[1,3]],[1,4]],[1,5]]])
Z([3,'index'])
Z(z[10])
Z([3,'book-cover skeleton'])
Z([3,'book-name-container skeleton'])
Z([3,'book-heat skeleton'])
Z([3,'width: 80%;'])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_32);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_32
}
function gz$gwx_wx4550a456696a513a_33(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_33)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_33
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_33=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[7],[3,'isSkeleton']]])
Z([3,'card'])
Z([3,'cover-picture'])
Z([[6],[[7],[3,'bookInfo']],[3,'coverImageUrl']])
Z([3,'book-info'])
Z([3,'book-rating'])
Z([[6],[[7],[3,'bookInfo']],[3,'score']])
Z([3,'book-rating-num'])
Z([a,[[6],[[7],[3,'bookInfo']],[3,'score']]])
Z([3,'book-rating-text'])
Z([3,'分'])
Z([3,'book-title'])
Z([3,'book-title-name'])
Z([a,[[6],[[7],[3,'bookInfo']],[3,'bookName']]])
Z([3,'book-subtitle'])
Z([a,[[2,'?:'],[[6],[[7],[3,'bookInfo']],[3,'heat']],[[2,'+'],[[6],[[7],[3,'bookInfo']],[3,'heat']],[1,'万热度']],[1,'']]])
Z([3,'book-introduction'])
Z([a,[3,' '],[[6],[[7],[3,'bookInfo']],[3,'introduction']],[3,' ']])
Z(z[1])
Z([3,'cover-picture skeleton'])
Z(z[4])
Z(z[11])
Z([3,'book-title-name skeleton'])
Z([3,'book-subtitle skeleton'])
Z([3,'book-introduction skeleton'])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_33);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_33
}
function gz$gwx_wx4550a456696a513a_34(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_34)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_34
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_34=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'card'])
Z([3,'cover-picture'])
Z([[6],[[7],[3,'bookInfo']],[3,'coverImageUrl']])
Z([3,'book-info'])
Z([3,'book-info-rank'])
Z([[2,'<='],[[7],[3,'rank']],[1,3]])
Z([3,'rank-image'])
Z([[6],[[7],[3,'rankIconUrl']],[[2,'-'],[[7],[3,'rank']],[1,1]]])
Z([3,'rank-num'])
Z([a,[[7],[3,'rank']]])
Z([3,'book-info-text'])
Z([3,'book-title'])
Z([a,[[6],[[7],[3,'bookInfo']],[3,'bookName']]])
Z([3,'book-brief'])
Z([a,[[6],[[7],[3,'bookInfo']],[3,'heat']],[3,'万热度']])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_34);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_34
}
function gz$gwx_wx4550a456696a513a_35(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_35)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_35
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_35=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'tab-bar-area'])
Z([[7],[3,'tabList']])
Z([3,'onClickTab'])
Z([a,[3,'interest-tab '],[[2,'?:'],[[2,'==='],[[7],[3,'currentTab']],[[6],[[7],[3,'item']],[3,'key']]],[1,'selected-tab'],[1,'default-tab']]])
Z([[6],[[7],[3,'item']],[3,'key']])
Z([[6],[[7],[3,'item']],[3,'title']])
Z([a,[[6],[[7],[3,'item']],[3,'title']],[3,' ']])
Z([3,'rank-list-frame'])
Z([3,'rank-list'])
Z([3,'sub-tab-area'])
Z([[7],[3,'subTabList']])
Z([3,'onClickSubTab'])
Z([a,[3,'sub-tab '],[[2,'?:'],[[2,'==='],[[7],[3,'currentSubTab']],[[6],[[7],[3,'item']],[3,'key']]],[1,'selected-sub-tab'],[1,'default-sub-tab']]])
Z([[7],[3,'index']])
Z(z[4])
Z(z[5])
Z([a,z[6][1],z[6][2]])
Z([[2,'&&'],[[2,'>'],[[6],[[7],[3,'rankBookGroup']],[3,'length']],[1,0]],[[2,'>'],[[7],[3,'rankBookCount']],[1,0]]])
Z([3,'swiper-container'])
Z([3,'rank-book-swiper'])
Z([3,'252rpx'])
Z([3,'groupIndex'])
Z([3,'bookList'])
Z([[7],[3,'rankBookGroup']])
Z([[2,'>'],[[6],[[7],[3,'bookList']],[3,'length']],[1,0]])
Z([3,'rank-book-swiper-item'])
Z([[7],[3,'bookList']])
Z([3,'index'])
Z(z[13])
Z([3,'onClickRankBook'])
Z([[7],[3,'item']])
Z([3,'rank-book-item'])
Z([[6],[[7],[3,'item']],[3,'bookId']])
Z([[6],[[7],[3,'item']],[3,'collected']])
Z([[2,'-'],[[6],[[7],[3,'item']],[3,'rank']],[1,1]])
Z([[6],[[7],[3,'item']],[3,'rank']])
Z([3,'blur'])
Z([[7],[3,'rankBookRequestFail']])
Z([3,'https://p0.meituan.net/travelcube/a6a94d8a4671e770555122e797f93a8240773.png'])
Z([3,'请检查网络设置或稍后重试'])
Z([3,'加载失败'])
Z([3,'134'])
Z([3,'refreshRankBook'])
Z([3,'retry-button'])
Z([3,'重试'])
Z([3,'loading-container'])
Z([3,'loading-image'])
Z([3,'loading-text'])
Z([3,'加载中'])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_35);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_35
}
function gz$gwx_wx4550a456696a513a_36(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_36)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_36
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_36=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'bottom-config-wrap'])
Z([[2,'!'],[[7],[3,'showConfig']]])
Z([a,[3,'background-color: '],[[6],[[7],[3,'selfThemeConfig']],[1,'setterColor']],[3,';']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isMMP']]],[[7],[3,'hideBookContentPanel']]])
Z([[2,'!'],[[7],[3,'collected']]])
Z([3,'addToShelf'])
Z([3,'add-shelf-btn'])
Z([3,'shelfBtn'])
Z([a,[3,'top:'],[[2,'+'],[[7],[3,'contentPadding']],[[7],[3,'shelfTop']]],[3,'px']])
Z([3,'shelf-icon'])
Z([3,'https://p1.meituan.net/travelcube/9f57ffce473eb796e1c20803e417f1fd1103.png'])
Z([3,'加入书架 '])
Z([3,'add-shelf-btn has-add-shelf'])
Z([a,z[8][1],z[8][2],z[8][3]])
Z([3,'已加书架'])
Z([a,[3,'content-change-wrap '],[[2,'?:'],[[2,'>'],[[7],[3,'sliderMax']],[1,0]],[1,'real-height'],[1,'no-height']]])
Z([[2,'||'],[[7],[3,'setVisible']],[[2,'!'],[[7],[3,'hideBookContentPanel']]]])
Z([[7],[3,'sliderMax']])
Z([[2,'==='],[[6],[[7],[3,'selfThemeConfig']],[3,'name']],[1,'black']])
Z([3,'goToPrevChapterInConfig'])
Z([a,[3,'content-prev-btn-white '],[[2,'?:'],[[7],[3,'prevChapterExist']],[1,''],[1,'config-blur-btn-white']]])
Z([3,'上一章'])
Z(z[19])
Z([a,[3,'content-prev-btn '],[[2,'?:'],[[7],[3,'prevChapterExist']],[1,''],[1,'config-blur-btn']]])
Z(z[21])
Z([3,'content-scroll-wrap'])
Z([[6],[[7],[3,'selfThemeConfig']],[3,'sliderActiveColor']])
Z([[6],[[7],[3,'selfThemeConfig']],[3,'sliderBgColor']])
Z([3,'showOriginPoint'])
Z([3,'changeContent'])
Z([3,'dragSlider'])
Z([[6],[[7],[3,'selfThemeConfig']],[3,'sliderBlockColor']])
Z([[7],[3,'blockSize']])
Z([3,'content-scroll'])
Z([3,'contentSlider'])
Z(z[17])
Z([[6],[[7],[3,'selfThemeConfig']],[3,'sliderOriginColor']])
Z([1,true])
Z([[7],[3,'sliderValue']])
Z(z[18])
Z([3,'goToNextChapterInConfig'])
Z([a,[3,'content-next-btn-white '],[[2,'?:'],[[7],[3,'nextChapterExist']],[1,''],[1,'config-blur-btn-white']]])
Z([3,'下一章'])
Z(z[40])
Z([a,[3,'content-next-btn '],[[2,'?:'],[[7],[3,'nextChapterExist']],[1,''],[1,'config-blur-btn']]])
Z(z[42])
Z([a,[3,'theme-wrap '],[[2,'?:'],[[2,'&&'],[[7],[3,'validMode']],[[2,'>'],[[6],[[7],[3,'validMode']],[3,'length']],[1,0]]],[1,'add-height'],[1,'']]])
Z([[2,'!'],[[7],[3,'setVisible']]])
Z([3,'light-wrap'])
Z([3,'theme-name'])
Z([a,[3,'color: '],[[6],[[7],[3,'selfThemeConfig']],[3,'labelTextColor']]])
Z([3,'亮度'])
Z([3,'theme-light'])
Z(z[26])
Z(z[27])
Z([3,'changePhoneLight'])
Z(z[55])
Z(z[31])
Z(z[32])
Z([3,'slider-light'])
Z([1,100])
Z(z[36])
Z([[7],[3,'phoneLight']])
Z([3,'font-wrap'])
Z(z[49])
Z([a,z[50][1],z[50][2]])
Z([3,'字号'])
Z([3,'theme-font'])
Z([3,'reduceFontSize'])
Z([3,'font-btn'])
Z([a,z[50][1],[[6],[[7],[3,'selfThemeConfig']],[3,'selectedColor']]])
Z([3,'小 '])
Z([3,'border-view'])
Z([a,[3,'border-color: '],[[6],[[7],[3,'selfThemeConfig']],[3,'borderColor']]])
Z([a,[3,'font-size-text '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'selfThemeConfig']],[3,'name']],[1,'black']],[1,'text-white-7'],[1,'']]])
Z([a,z[50][1],[[6],[[7],[3,'selfThemeConfig']],[3,'textColor']],z[2][3]])
Z([a,[[7],[3,'fontSize']]])
Z([3,'addFontSize'])
Z(z[69])
Z([a,z[50][1],z[70][2]])
Z([3,'大 '])
Z(z[72])
Z([a,z[73][1],z[73][2]])
Z([3,'bg-wrap'])
Z(z[49])
Z([a,z[50][1],z[50][2]])
Z([3,'背景'])
Z([a,[3,'theme-bg '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'selfThemeConfig']],[3,'name']],[1,'black']],[1,'theme-bg-opacity'],[1,'']]])
Z([3,'changeTheme'])
Z([a,[3,'theme-bg-btn bg-white '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'selfThemeConfig']],[3,'name']],[1,'white']],[1,'bg-choose'],[1,'']]])
Z([3,'white'])
Z([a,z[73][1],z[70][2]])
Z(z[88])
Z([a,[3,'theme-bg-btn bg-yellow '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'selfThemeConfig']],[3,'name']],[1,'yellow']],[1,'bg-choose'],[1,'']]])
Z([3,'yellow'])
Z([a,z[73][1],z[70][2]])
Z(z[88])
Z([a,[3,'theme-bg-btn bg-green '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'selfThemeConfig']],[3,'name']],[1,'green']],[1,'bg-choose'],[1,'']]])
Z([3,'green'])
Z([a,z[73][1],z[70][2]])
Z(z[88])
Z([a,[3,'theme-bg-btn bg-black '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'selfThemeConfig']],[3,'name']],[1,'black']],[1,'bg-choose-white'],[1,'']]])
Z([3,'black'])
Z([a,z[73][1],z[70][2]])
Z([[2,'&&'],[[7],[3,'validMode']],[[2,'>'],[[6],[[7],[3,'validMode']],[3,'length']],[1,0]]])
Z([3,'turn-wrap'])
Z(z[49])
Z([a,z[50][1],z[50][2]])
Z([3,'翻页'])
Z([3,'theme-turn'])
Z([[7],[3,'validMode']])
Z([3,'changeTurnMode'])
Z([a,[[2,'?:'],[[2,'==='],[[6],[[7],[3,'selfThemeConfig']],[3,'name']],[1,'black']],[1,'theme-turn-btn-white'],[1,'theme-turn-btn']],[3,' '],[[2,'&&'],[[2,'==='],[[7],[3,'currentTurn']],[[6],[[7],[3,'item']],[3,'name']]],[1,'theme-turn-btn-selected']]])
Z([[6],[[7],[3,'item']],[3,'name']])
Z([a,z[50][1],z[70][2]])
Z([a,[[6],[[7],[3,'item']],[3,'chName']],[3,' ']])
Z(z[72])
Z([a,z[73][1],[[2,'?:'],[[2,'==='],[[7],[3,'currentTurn']],[[6],[[7],[3,'item']],[3,'name']]],[[6],[[7],[3,'selfThemeConfig']],[3,'selectedColor']],[[6],[[7],[3,'selfThemeConfig']],[3,'borderColor']]]])
Z([[2,'-'],[1,4],[[6],[[7],[3,'validMode']],[3,'length']]])
Z([3,'theme-turn-btn no-border'])
Z([3,'background: transparent;'])
Z([3,'config-group'])
Z([a,z[2][1],z[2][2],z[2][3]])
Z([3,'triggerBookContents'])
Z([3,'config-btn'])
Z([3,'config'])
Z([[2,'!'],[[7],[3,'hideBookContentPanel']]])
Z([3,'config-img'])
Z([[6],[[7],[3,'selfThemeConfig']],[3,'contentSelectIcon']])
Z(z[127])
Z([[6],[[7],[3,'selfThemeConfig']],[3,'contentIcon']])
Z([3,'config-name'])
Z([a,z[50][1],z[75][2]])
Z([3,'目录'])
Z([3,'changeWhiteBlackTheme'])
Z(z[124])
Z(z[127])
Z([[6],[[7],[3,'selfThemeConfig']],[3,'darkIcon']])
Z(z[131])
Z([a,z[50][1],z[75][2]])
Z([a,[[2,'?:'],[[2,'==='],[[6],[[7],[3,'selfThemeConfig']],[3,'name']],[1,'black']],[1,'日间'],[1,'夜间']]])
Z([3,'changeSetVisivle'])
Z(z[124])
Z(z[127])
Z([[7],[3,'setVisible']])
Z([3,'config-img-inner'])
Z([[6],[[7],[3,'selfThemeConfig']],[3,'configSelectIcon']])
Z(z[145])
Z([[6],[[7],[3,'selfThemeConfig']],[3,'configIcon']])
Z([[7],[3,'showSetRedDot']])
Z([3,'set-reddot'])
Z([3,'https://p0.meituan.net/travelcube/3018ff9df8ea54b740f074b7ea477d671191.png'])
Z(z[131])
Z([a,z[50][1],z[75][2]])
Z([3,'设置'])
Z([3,'goToChapterById'])
Z([3,'goToCover'])
Z([3,'hideBookContents'])
Z([3,'triggerSendReport'])
Z([[7],[3,'authorName']])
Z([[7],[3,'coverImageUrl']])
Z([[7],[3,'bookName']])
Z([[7],[3,'currentChapterId']])
Z([[7],[3,'hideBookContentPanel']])
Z([[7],[3,'readingPercent']])
Z([[7],[3,'selfThemeConfig']])
Z([[7],[3,'updateInfo']])
Z([[7],[3,'volumeList']])
Z([[7],[3,'windowWidth']])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_36);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_36
}
function gz$gwx_wx4550a456696a513a_37(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_37)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_37
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_37=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isHasUnfinishTask']])
Z([3,'closeModal'])
Z([3,'mask-bg'])
Z([3,'stopBuble'])
Z([3,'model'])
Z([3,'title'])
Z([3,'你还有 '])
Z([3,'title-coin'])
Z([a,[[7],[3,'coinNum']]])
Z([3,' 金币待领取'])
Z([3,'coin-img'])
Z([3,'normal-text'])
Z([a,[[7],[3,'subTitle']]])
Z([3,'btn-wrap'])
Z([3,'onReturnBtnClick'])
Z([3,'btn no-btn'])
Z([3,'放弃提现'])
Z([3,'onContinueBtnClick'])
Z([3,'btn ok-btn'])
Z([3,'阅读赚钱'])
Z([3,'onCloseBtnClick'])
Z([3,'close-wrap'])
Z([3,'close-btn'])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_37);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_37
}
function gz$gwx_wx4550a456696a513a_38(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_38)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_38
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_38=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_38);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_38
}
function gz$gwx_wx4550a456696a513a_39(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_39)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_39
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_39=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'container'])
Z([3,'onClickCloseButton'])
Z([3,'close-button-container'])
Z([3,'close-button'])
Z([3,'https://p0.meituan.net/travelcube/da91c98647b576dbdffcb6a397940ab0466.png'])
Z([3,'jumpToBookReader'])
Z([3,'book-cover'])
Z([[6],[[7],[3,'bannerInfo']],[3,'coverImageUrl']])
Z([3,'book-info'])
Z(z[5])
Z([3,'book-title'])
Z([a,[[6],[[7],[3,'bannerInfo']],[3,'bookName']]])
Z(z[5])
Z([3,'book-intro'])
Z([a,[3,'上次读到 '],[[6],[[7],[3,'bannerInfo']],[3,'chapterName']]])
Z(z[5])
Z([3,'read-button'])
Z([3,'read-button-text'])
Z([3,'继续阅读'])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_39);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_39
}
function gz$gwx_wx4550a456696a513a_40(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_40)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_40
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_40=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'card'])
Z([3,'cover-picture'])
Z([[6],[[7],[3,'bookInfo']],[3,'coverImageUrl']])
Z([3,'book-info'])
Z([a,[3,'book-title '],[[2,'?:'],[[7],[3,'isWaiTouNewCustomerHit']],[1,'adjust-title-height'],[1,'']]])
Z([3,'book-title-name'])
Z([a,[[6],[[7],[3,'bookInfo']],[3,'bookName']]])
Z([3,'book-rating'])
Z([[6],[[7],[3,'bookInfo']],[3,'score']])
Z([3,'book-rating-num'])
Z([a,[[6],[[7],[3,'bookInfo']],[3,'score']]])
Z(z[8])
Z([3,'book-rating-text'])
Z([3,'分'])
Z([[7],[3,'isWaiTouNewCustomerHit']])
Z([3,'book-tags'])
Z([[2,'&&'],[[6],[[7],[3,'bookInfo']],[3,'cate3Name']],[[2,'>'],[[6],[[6],[[7],[3,'bookInfo']],[3,'cate3Name']],[3,'length']],[1,0]]])
Z([3,'book-cate3'])
Z([a,[[6],[[7],[3,'bookInfo']],[3,'cate3Name']]])
Z([[2,'&&'],[[6],[[7],[3,'bookInfo']],[3,'tag']],[[2,'>'],[[6],[[6],[[7],[3,'bookInfo']],[3,'tag']],[3,'length']],[1,0]]])
Z([[6],[[7],[3,'bookInfo']],[3,'tag']])
Z([3,'book-tag-text'])
Z([a,[[7],[3,'item']]])
Z([3,'book-subtitle'])
Z([a,[[6],[[7],[3,'bookInfo']],[3,'heat']],[3,'万热度']])
Z([3,'book-introduction'])
Z([a,[[6],[[7],[3,'bookInfo']],[3,'introduction']]])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_40);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_40
}
function gz$gwx_wx4550a456696a513a_41(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_41)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_41
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_41=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_41);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_41
}
function gz$gwx_wx4550a456696a513a_42(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_42)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_42
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_42=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_42);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_42
}
function gz$gwx_wx4550a456696a513a_43(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_43)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_43
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_43=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'drag']],[3,'dragEnd']])
Z(z[0])
Z([[6],[[7],[3,'drag']],[3,'dragMoving']])
Z([3,'slider-light'])
Z([a,[3,'--height: '],[[2,'||'],[[7],[3,'sliderLineHeight']],[1,32]],[3,'rpx; --radius: '],[[2,'||'],[[7],[3,'sliderLineRadius']],[1,16]],[3,'rpx;']])
Z([3,'slider-wrapper'])
Z([3,'slider-progress'])
Z([a,[3,'background-color: '],[[7],[3,'backgroundColor']],[3,';']])
Z([3,'slider-progress-selected'])
Z([3,'sliderActive'])
Z([a,z[7][1],[[7],[3,'activeColor']],[3,'; height: '],[[2,'?:'],[[7],[3,'highlightActive']],[[7],[3,'sliderLineHeight']],[1,0]],[3,'rpx; border-radius: '],[[2,'?:'],[[7],[3,'useRect']],[[7],[3,'rectRadius']],[1,0]],z[4][5]])
Z([3,'real-slider-container'])
Z([3,'sliderWrapper'])
Z([[2,'&&'],[[7],[3,'showOriginPoint']],[[6],[[7],[3,'originData']],[3,'show']]])
Z([3,'onOriginPointClick'])
Z([3,'slider-origin'])
Z([a,[3,'left: '],[[6],[[7],[3,'originData']],[3,'left']],[3,'px; background-color: '],[[7],[3,'originColor']],z[7][3]])
Z([[2,'!'],[[7],[3,'useRect']]])
Z([[6],[[7],[3,'drag']],[3,'maxObserve']])
Z([[6],[[7],[3,'drag']],[3,'originDataObserve']])
Z([[6],[[7],[3,'drag']],[3,'processObserve']])
Z([3,'slider-block'])
Z([3,'sliderBlock'])
Z([[7],[3,'max']])
Z([[7],[3,'originData']])
Z([a,[3,'width: '],[[7],[3,'blockSize']],[3,'rpx; height: '],[[7],[3,'blockSize']],z[4][5]])
Z([[7],[3,'realValue']])
Z([[6],[[7],[3,'drag']],[3,'dragStart']])
Z([3,'slider-innerbar'])
Z([a,z[7][1],[[7],[3,'blockColor']],[3,'; width: '],z[25][2],z[25][3],z[25][2],z[4][5]])
Z([[6],[[7],[3,'drag']],[3,'disableDragObserve']])
Z(z[18])
Z(z[19])
Z([[6],[[7],[3,'drag']],[3,'useRectObserve']])
Z(z[20])
Z(z[21])
Z([[7],[3,'disableDrag']])
Z([[2,'!'],[[7],[3,'max']]])
Z(z[22])
Z(z[23])
Z(z[24])
Z([a,z[25][1],[[7],[3,'rectWidth']],z[25][3],[[2,'*'],[1,3],[[7],[3,'rectHeight']]],z[4][5]])
Z([[7],[3,'useRect']])
Z(z[26])
Z([3,'slider-toast'])
Z([[2,'!'],[[7],[3,'isSlidering']]])
Z([a,[[7],[3,'rectText']]])
Z(z[27])
Z([a,z[25][1],z[41][2],[3,'rpx; padding: '],[[7],[3,'rectHeight']],[3,'rpx 0;']])
Z([a,z[7][1],z[29][2],z[10][3],z[48][4],[3,'rpx;  border-radius: '],[[7],[3,'rectRadius']],[3,'rpx; ']])
Z([3,'slider-inner-text'])
Z([a,[3,'height: '],z[48][4],[3,'rpx; line-height: '],z[48][4],z[4][5]])
Z([a,z[46][1]])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_43);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_43
}
function gz$gwx_wx4550a456696a513a_44(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_44)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_44
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_44=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'closeModal'])
Z([3,'mask-bg'])
Z([3,'stopBuble'])
Z([3,'model'])
Z([3,'title'])
Z([3,'为你推荐更多高分好书'])
Z([3,'book-list'])
Z([3,'index'])
Z([3,'book'])
Z([[7],[3,'bookList']])
Z(z[7])
Z([3,'onBookClick'])
Z([3,'book-view'])
Z([[7],[3,'book']])
Z([3,'book-img'])
Z([[6],[[7],[3,'book']],[3,'coverImageUrl']])
Z([3,'book-info'])
Z([3,'book-name'])
Z([a,[[6],[[7],[3,'book']],[3,'bookName']]])
Z([3,'book-intro'])
Z([a,[[6],[[7],[3,'book']],[3,'introduction']]])
Z([[6],[[7],[3,'book']],[3,'cate2Name']])
Z([3,'book-cate'])
Z([a,[[6],[[7],[3,'book']],[3,'cate2Name']],[3,' ']])
Z([[2,'==='],[[6],[[7],[3,'book']],[3,'bookStatus']],[1,1]])
Z([3,'·连载'])
Z([[2,'==='],[[6],[[7],[3,'book']],[3,'bookStatus']],[1,2]])
Z([3,'·暂停'])
Z([[2,'==='],[[6],[[7],[3,'book']],[3,'bookStatus']],[1,3]])
Z([3,'·完本'])
Z([[6],[[7],[3,'book']],[3,'score']])
Z([3,'book-score'])
Z([3,'score-number'])
Z([a,[[6],[[7],[3,'book']],[3,'score']]])
Z([3,'score-unit'])
Z([3,'分'])
Z([3,'onStartReadBtnClick'])
Z([3,'book-open'])
Z(z[13])
Z([3,'开始阅读'])
Z([[2,'&&'],[[6],[[7],[3,'bookList']],[3,'length']],[[2,'==='],[[7],[3,'showStopNewUserBackType']],[1,'stay']]])
Z([3,'onGotoStoreBtnClick'])
Z([3,'read-more'])
Z([3,'去书城查看更多'])
Z([3,'more-img'])
Z([3,'https://p0.meituan.net/travelcube/c095d20ce94ddd4a41ce39a74f5b9b98504.png'])
Z([[2,'==='],[[7],[3,'showStopNewUserBackType']],[1,'stay']])
Z([3,'onContinueBtnClick'])
Z([3,'ok-btn'])
Z([3,'继续阅读'])
Z([[2,'==='],[[7],[3,'showStopNewUserBackType']],[1,'leave']])
Z([3,'onLeaveBtnClick'])
Z([3,'back-btn'])
Z([3,'不需要，继续离开'])
Z([3,'onCloseBtnClick'])
Z([3,'close-wrap'])
Z([3,'close-btn'])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_44);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_44
}
function gz$gwx_wx4550a456696a513a_45(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_45)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_45
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_45=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'compVisible']])
Z([a,[3,'task-capsule '],[[2,'?:'],[[7],[3,'isWx']],[1,'task-capsule-wx'],[1,'']]])
Z([3,'onClickCapsule'])
Z([a,[3,'task-capsule-container '],[[2,'?:'],[[7],[3,'isWx']],[1,'task-capsule-container-wx'],[1,'']]])
Z([a,[3,'background-color: '],[[7],[3,'background']]])
Z([3,'task-capsule-process'])
Z([a,[3,'width: '],[[7],[3,'taskCapsuleProcessWidth']],[3,'rpx; transition: '],[[2,'?:'],[[2,'!=='],[[7],[3,'taskCapsuleProcessWidth']],[1,0]],[1,'all 6s linear'],[1,'none']],[3,'; opacity: '],[[7],[3,'processOpacity']]])
Z([3,'task-capsule-box'])
Z([3,'coin-icon'])
Z(z[8])
Z([3,'https://p0.meituan.net/travelcube/f203ec821a18aa0271bc88a099878e1d3073.png'])
Z([1,false])
Z([1,true])
Z([3,'task-capsule-swiper'])
Z([[7],[3,'swiperCurrentIdx']])
Z([3,'default'])
Z(z[11])
Z(z[12])
Z([[7],[3,'swiperStages']])
Z([3,'swiperCatchTouchMove'])
Z([a,[3,'info-text '],[[2,'?:'],[[2,'==='],[[7],[3,'themeConfigName']],[1,'black']],[1,'black-bg-text'],[1,'white-bg-text']]])
Z([a,[[7],[3,'item']],[3,' ']])
Z([3,'arrow-icon'])
Z([[2,'==='],[[7],[3,'themeConfigName']],[1,'black']])
Z(z[22])
Z([3,'https://p1.meituan.net/travelcube/b6996f8fd9176b40b11a9bc91a1bfd23856.png'])
Z(z[22])
Z([3,'https://p0.meituan.net/travelcube/37847f91383184e36d413f841de17744826.png'])
Z([a,[3,'task-capsule-animation-container '],[[2,'?:'],[[7],[3,'playTaskCapsuleAnimation']],[1,'task-capsule-first-animation'],[1,'']]])
Z([a,[3,'border-color: '],[[7],[3,'taskCapsuleBorderColor']]])
Z([a,z[28][1],[[2,'?:'],[[7],[3,'playTaskCapsuleAnimation']],[1,'task-capsule-second-animation'],[1,'']]])
Z([a,z[29][1],z[29][2]])
Z([[7],[3,'popoverVisible']])
Z([3,'onClickCapsulePopover'])
Z([[2,'?:'],[[7],[3,'isWx']],[1,'task-capsule-popover-container-wx'],[1,'task-capsule-popover-container']])
Z([[2,'?:'],[[7],[3,'isWx']],[1,'right: -37rpx'],[[2,'?:'],[[2,'!'],[[7],[3,'playTaskCapsuleAnimation']]],[1,'right: -20rpx'],[1,'']]])
Z([[2,'!'],[[7],[3,'playTaskCapsuleAnimation']]])
Z([3,'task-capsule-popover-content'])
Z([3,'task-capsule-popover-text'])
Z([a,[[7],[3,'popoverText']]])
Z([[2,'?:'],[[7],[3,'playTaskCapsuleAnimation']],[1,'task-capsule-popover-pic'],[1,'task-capsule-popover-pic-task']])
Z([[7],[3,'taskCapsulePopoverPng']])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_45);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_45
}
function gz$gwx_wx4550a456696a513a_46(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_46)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_46
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_46=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
Z([3,'task-bar'])
Z([a,[3,'top: '],[[7],[3,'totalHeight']],[3,'px;']])
Z([[7],[3,'hasComplete']])
Z([3,'task-bar-container'])
Z([[7],[3,'hasAward']])
Z([3,'task-bar-text'])
Z([a,[3,'恭喜获得'],[[7],[3,'awardCount']]])
Z([3,'backToTaskCenter'])
Z([3,'task-btn-complete'])
Z([3,'赚更多金币'])
Z(z[6])
Z([3,'已经完成任务'])
Z([3,'getAward'])
Z(z[9])
Z([a,[3,'领取'],z[7][2]])
Z([3,'close'])
Z(z[16])
Z([3,'close-icon'])
Z([3,'https://p1.meituan.net/dpgroup/19eb7f8ceab7cb4890a890c92bbcfaac450.png'])
Z(z[4])
Z(z[6])
Z([3,'浏览该页面 '])
Z([3,'highlight'])
Z([a,[[7],[3,'staySeconds']],[3,'s']])
Z([a,[3,' 可得'],z[7][2],[3,' ']])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_46);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_46
}
function gz$gwx_wx4550a456696a513a_47(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_47)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_47
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_47=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_47);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_47
}
function gz$gwx_wx4550a456696a513a_48(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_48)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_48
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_48=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_48);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_48
}
function gz$gwx_wx4550a456696a513a_49(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_49)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_49
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_49=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'&&'],[[7],[3,'showAside']],[[2,'!'],[[7],[3,'userClickedCloseBtn']]]],[[7],[3,'welfareVisible']]])
Z([[6],[[7],[3,'dragModule']],[3,'dragEnd']])
Z(z[1])
Z([[6],[[7],[3,'dragModule']],[3,'dragMoving']])
Z([[6],[[7],[3,'dragModule']],[3,'dragStart']])
Z([[6],[[7],[3,'dragModule']],[3,'safePositionObserver']])
Z([3,'aside-container'])
Z([3,'asideContainer'])
Z([[7],[3,'safePosition']])
Z([a,[3,'left: '],[[7],[3,'left']],[3,'; top: '],[[7],[3,'top']],[3,';']])
Z([3,'touchInnerEnd'])
Z([3,'touchInnerStart'])
Z([3,'aside-close-image'])
Z([3,'16'])
Z([3,'asideClose'])
Z([3,'widthFix'])
Z([3,'https://p0.meituan.net/travelcube/06679405ee1d14eec638722620fce3cc1086.png'])
Z(z[13])
Z(z[10])
Z(z[11])
Z([3,'aside-image-container'])
Z([3,'asideImage'])
Z([3,'aside-image'])
Z([3,'60'])
Z(z[15])
Z([[7],[3,'iconUrl']])
Z(z[23])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_49);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_49
}
function gz$gwx_wx4550a456696a513a_50(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_50)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_50
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_50=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_50);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_50
}
function gz$gwx_wx4550a456696a513a_51(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_51)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_51
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_51=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'high-score-container'])
Z([a,[3,'padding-top:'],[[7],[3,'navHeight']],[3,'px;']])
Z([3,'high-score-header-navbar'])
Z([a,[3,'height:'],z[1][2],[3,'px;background:rgba(255, 255, 255,'],[[7],[3,'topbarOpacity']],[3,');']])
Z([3,'high-score-header-toolbar'])
Z([a,z[3][1],[[7],[3,'menuHeight']],[3,'px;line-height:'],[[7],[3,'menuHeight']],[3,'px;top:'],[[7],[3,'menuTop']],z[1][3]])
Z([[2,'!'],[[7],[3,'isEdit']]])
Z([3,'mmpNavBack'])
Z([3,'high-score-back-icon'])
Z([3,'high-score-header-title'])
Z([3,'高分精选 '])
Z([3,'high-score-booklist-container'])
Z([3,'idx'])
Z([3,'bookListData'])
Z([[7],[3,'bookList']])
Z([[7],[3,'idx']])
Z([[7],[3,'bookListData']])
Z([[6],[[7],[3,'item']],[3,'bookId']])
Z([1,'onBookClick'])
Z([3,'high-score-booklist-item-container'])
Z(z[17])
Z([[6],[[7],[3,'item']],[3,'collected']])
Z(z[15])
Z([[7],[3,'index']])
Z([3,'high-score-booklist-item-body'])
Z([3,'high-score-booklist-item-image-cover'])
Z([3,'high-score-booklist-item-image'])
Z([[6],[[7],[3,'item']],[3,'coverImageUrl']])
Z([3,'high-score-booklist-item-content'])
Z([3,'high-score-booklist-item-content-title'])
Z([a,[[6],[[7],[3,'item']],[3,'bookName']]])
Z([3,'high-score-booklist-item-content-desc'])
Z([a,[[6],[[7],[3,'item']],[3,'introduction']]])
Z([3,'high-score-booklist-item-content-info'])
Z([a,[[6],[[7],[3,'item']],[3,'info']]])
Z([3,'high-score-booklist-item-content-score'])
Z([a,[[2,'+'],[[6],[[7],[3,'item']],[3,'score']],[1,' ']]])
Z([3,'high-score-booklist-item-content-unit'])
Z([3,'分'])
Z([[7],[3,'showNoData']])
Z([[6],[[7],[3,'noDataTips']],[3,'image']])
Z([[6],[[7],[3,'noDataTips']],[3,'subTitle']])
Z([[6],[[7],[3,'noDataTips']],[3,'title']])
Z([[2,'==='],[[6],[[7],[3,'noDataTips']],[3,'type']],[1,'requestError']])
Z([3,'retry'])
Z([3,'high-score-nodata-retry'])
Z([3,'重试'])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_51);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_51
}
function gz$gwx_wx4550a456696a513a_52(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_52)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_52
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_52=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'history-container'])
Z([a,[3,'padding-top:'],[[2,'?:'],[[7],[3,'isMMP']],[[7],[3,'navHeight']],[[2,'+'],[[7],[3,'navHeight']],[1,32]]],[3,'px;']])
Z([3,'history-header-navbar'])
Z([a,[3,'height:'],z[1][2],[3,'px;background:rgba(255, 255, 255,'],[[7],[3,'topbarOpacity']],[3,');']])
Z([3,'history-header-toolbar'])
Z([a,z[3][1],[[7],[3,'menuHeight']],[3,'px;line-height:'],[[7],[3,'menuHeight']],[3,'px;top:'],[[7],[3,'menuTop']],z[1][3]])
Z([[2,'!'],[[7],[3,'isEdit']]])
Z([3,'goBack'])
Z([3,'history-back-icon'])
Z([3,'history-header-title'])
Z([3,'浏览历史 '])
Z([3,'history-header-edit'])
Z([a,[3,'top:'],[[2,'?:'],[[7],[3,'isMMP']],[[7],[3,'menuTop']],[[7],[3,'navHeight']]],z[1][3]])
Z([[7],[3,'isEdit']])
Z([3,'changeMode'])
Z([3,'history-header-edit-button'])
Z([1,false])
Z([3,'完成'])
Z([[2,'?:'],[[7],[3,'showNoData']],[1,''],[1,'changeMode']])
Z([a,[3,'history-header-edit-button '],[[2,'?:'],[[7],[3,'showNoData']],[1,'text-unable'],[1,'']]])
Z([1,true])
Z([3,'编辑'])
Z([3,'history-booklist-container'])
Z([3,'idx'])
Z([3,'bookListData'])
Z([[7],[3,'bookList']])
Z([[7],[3,'idx']])
Z([[7],[3,'bookListData']])
Z([[6],[[7],[3,'item']],[3,'bookId']])
Z([[2,'?:'],[[7],[3,'isEdit']],[1,'selectBook'],[1,'goBookDetail']])
Z([3,'history-booklist-item-container'])
Z(z[28])
Z([[6],[[7],[3,'item']],[3,'collected']])
Z(z[26])
Z([[7],[3,'index']])
Z([a,[3,'history-booklist-item-body '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'item']],[3,'status']],[1,2]],[1,'history-booklist-unshelf'],[1,'']]])
Z([3,'history-booklist-item-image'])
Z([[6],[[7],[3,'item']],[3,'coverImageUrl']])
Z([3,'history-booklist-item-content'])
Z([3,'history-booklist-item-content-title'])
Z([a,[[6],[[7],[3,'item']],[3,'bookName']]])
Z([[2,'!=='],[[6],[[7],[3,'item']],[3,'status']],[1,2]])
Z([3,'history-booklist-item-content-chapter'])
Z([a,[[6],[[7],[3,'item']],[3,'chapterName']]])
Z([3,'history-booklist-item-content-readtime'])
Z([[6],[[7],[3,'item']],[3,'readTime']])
Z([3,'上次阅读时间：'])
Z([a,[3,' '],[[6],[[7],[3,'item']],[3,'readTime']],[3,' ']])
Z(z[42])
Z([3,'已下架'])
Z([3,'history-booklist-item-extra'])
Z(z[13])
Z([a,[3,'history-booklist-item-checkbox '],[[2,'?:'],[[2,'!=='],[[12],[[6],[[7],[3,'tool']],[3,'indexOf']],[[5],[[5],[[7],[3,'selectedBooks']]],[[6],[[7],[3,'item']],[3,'bookId']]]],[[2,'-'],[1,1]]],[1,'history-booklist-item-checked'],[1,'history-booklist-item-unchecked']]])
Z([[2,'&&'],[[2,'!=='],[[6],[[7],[3,'item']],[3,'status']],[1,2]],[[2,'!'],[[7],[3,'isEdit']]]])
Z([[2,'!'],[[6],[[7],[3,'item']],[3,'collected']]])
Z([3,'joinBookShelf'])
Z([3,'history-booklist-item-button-join'])
Z(z[28])
Z(z[26])
Z(z[34])
Z([3,'加入书架'])
Z([3,'history-booklist-item-button-joined'])
Z([3,'已加书架'])
Z([3,'remove'])
Z([[6],[[7],[3,'selectedBooks']],[3,'length']])
Z(z[13])
Z([[7],[3,'showNoData']])
Z([[6],[[7],[3,'noDataTips']],[3,'image']])
Z([[6],[[7],[3,'noDataTips']],[3,'subTitle']])
Z([[6],[[7],[3,'noDataTips']],[3,'title']])
Z([[2,'==='],[[6],[[7],[3,'noDataTips']],[3,'type']],[1,'requestError']])
Z([3,'retry'])
Z([3,'history-nodata-retry'])
Z([3,'重试'])
Z([3,'modalCancel'])
Z([3,'modalConfirm'])
Z([[7],[3,'showModal']])
Z([3,'确定删除所选书籍吗？'])
Z([3,'offShelfModalCancel'])
Z(z[75])
Z([[7],[3,'showOffShelfModal']])
Z([3,'抱歉，本书因版权到期已下架要从书架中删除吗？'])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_52);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_52
}
function gz$gwx_wx4550a456696a513a_53(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_53)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_53
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_53=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'bookshelf-container '],[[2,'?:'],[[7],[3,'showNoData']],[1,'container-nodata-background'],[1,'']]])
Z([3,'nav-header'])
Z([a,[3,'height: '],[[7],[3,'navHeight']],[3,'px;background:rgba(255, 255, 255,'],[[7],[3,'topbarOpacity']],[3,');']])
Z([3,'status-bar'])
Z([a,z[2][1],[[7],[3,'menuTop']],[3,'px;']])
Z([3,'nav-bar'])
Z([a,z[2][1],[[7],[3,'menuHeight']],z[4][3]])
Z([[2,'!'],[[7],[3,'isEdit']]])
Z([3,'navBack'])
Z([3,'nav-bar-left'])
Z([a,z[2][1],z[6][2],z[4][3]])
Z([3,'https://p0.meituan.net/travelcube/c9f7889066448f61b5c40cbb99ac70e7559.png'])
Z([3,'height: 48rpx; width: 48rpx'])
Z([3,'nav-title-box'])
Z([a,z[2][1],z[6][2],z[4][3]])
Z([[7],[3,'isMMP']])
Z([3,'nav-title'])
Z([3,'书架'])
Z(z[7])
Z([3,'goBookHistory'])
Z([3,'book-history-btn-mmp'])
Z([3,'浏览历史'])
Z(z[16])
Z([3,'免费小说 '])
Z(z[15])
Z([3,'nav-edit-area-mmp'])
Z([a,z[2][1],z[6][2],z[4][3]])
Z(z[7])
Z([[2,'==='],[[7],[3,'channel']],[1,'dp']])
Z([[2,'?:'],[[7],[3,'showNoData']],[1,''],[1,'onEditBtnClick']])
Z([3,'nav-edit-btn-mmp'])
Z([3,'编辑'])
Z([3,'onNavMoreBtnClick'])
Z([3,'nav-more-btn-mmp'])
Z([[7],[3,'showUpdatePushGuide']])
Z([3,'nav-menu-guide'])
Z([3,'nav-guide-text'])
Z([3,'开启连载更新提醒，第一时间看最新章节'])
Z([3,'onPushGuideCloseBtnClick'])
Z([3,'nav-guide-close-wrap'])
Z([3,'nav-guide-close'])
Z([[7],[3,'showNavMenuReddot']])
Z([3,'reddot nav-menu-reddot'])
Z([[7],[3,'showNavMenu']])
Z([3,'nav-menu-mmp'])
Z([3,'nav-menu-triangle'])
Z(z[29])
Z([3,'nav-menu-item-mmp'])
Z([1,true])
Z([3,'nav-item-icon nav-icon-edit'])
Z([a,[3,'nav-item-name '],[[2,'?:'],[[7],[3,'showNoData']],[1,'text-unable'],[1,'']]])
Z([3,'编辑书架'])
Z([3,'nav-menu-divider-mmp'])
Z([3,'onUpdatePushBtnClick'])
Z(z[47])
Z([3,'nav-item-icon nav-icon-push'])
Z([3,'nav-item-name'])
Z([3,'连载更新提醒'])
Z([[7],[3,'showUpdatePushReddot']])
Z([3,'reddot nav-push-guide'])
Z([3,'changeMode'])
Z(z[30])
Z([1,false])
Z([3,'完成'])
Z([3,'store-nav-placeholder'])
Z([a,z[2][1],z[2][2],[3,'px']])
Z(z[15])
Z([3,'width: 750rpx;height: 36rpx;'])
Z([3,'book-shelf-btn-section'])
Z(z[7])
Z([3,'book-shelf-btn-box'])
Z([3,'book-shelf-btn-wx'])
Z(z[17])
Z(z[19])
Z([3,'book-history-btn-wx'])
Z(z[21])
Z([3,'nav-edit-area-wx'])
Z(z[7])
Z([[2,'?:'],[[7],[3,'showNoData']],[1,''],[1,'changeMode']])
Z([a,[3,'nav-edit-btn-wx '],z[50][2]])
Z(z[48])
Z(z[31])
Z(z[60])
Z([3,'nav-edit-btn-wx'])
Z(z[62])
Z(z[63])
Z([[2,'!'],[[7],[3,'showNoData']]])
Z([3,'check-box-group'])
Z([3,'idx'])
Z([3,'bookListData'])
Z([[7],[3,'bookList']])
Z([[7],[3,'idx']])
Z([[7],[3,'bookListData']])
Z([[6],[[7],[3,'item']],[3,'bookId']])
Z([[2,'?:'],[[2,'!'],[[7],[3,'isEdit']]],[1,'goBookDetail'],[1,'selectBook']])
Z([a,[3,'bookshelf-item-container '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'item']],[3,'status']],[1,2]],[1,'bookshelf-booklist-unshelf'],[1,'']]])
Z(z[93])
Z(z[91])
Z([[7],[3,'index']])
Z([[6],[[7],[3,'item']],[3,'status']])
Z([3,'book-img'])
Z([3,'book-img-image'])
Z([[6],[[7],[3,'item']],[3,'coverImageUrl']])
Z([[7],[3,'isEdit']])
Z([a,[3,'bookshelf-booklist-item-checkbox '],[[2,'?:'],[[2,'!=='],[[12],[[6],[[7],[3,'tool']],[3,'indexOf']],[[5],[[5],[[7],[3,'selectedBooks']]],[[6],[[7],[3,'item']],[3,'bookId']]]],[[2,'-'],[1,1]]],[1,'bookshelf-booklist-item-checked'],[1,'bookshelf-booklist-item-unchecked']]])
Z([3,'book-img-icon'])
Z([[6],[[7],[3,'item']],[3,'iconUrl']])
Z([3,'book-title'])
Z([a,[[6],[[7],[3,'item']],[3,'bookName']],[3,' ']])
Z([3,'book-sub-title'])
Z([[6],[[7],[3,'item']],[3,'subText']])
Z([a,[[6],[[7],[3,'item']],[3,'subText']]])
Z(z[7])
Z([3,'goChooseBooks'])
Z([3,'bookshelf-choose-book-container'])
Z([3,'choose-book-icon'])
Z(z[101])
Z([3,'https://p0.meituan.net/travelcube/0c558fa9057db1f150dc54e0362136c9316.png'])
Z([3,'choose-book-text'])
Z([3,'去挑书 '])
Z([3,'remove'])
Z([[6],[[7],[3,'selectedBooks']],[3,'length']])
Z(z[103])
Z([[7],[3,'showNoData']])
Z([[6],[[7],[3,'noDataTips']],[3,'image']])
Z([[6],[[7],[3,'noDataTips']],[3,'subTitle']])
Z([[6],[[7],[3,'noDataTips']],[3,'title']])
Z([[2,'==='],[[6],[[7],[3,'noDataTips']],[3,'type']],[1,'noData']])
Z(z[113])
Z([3,'book-shelf-choose-book'])
Z([3,'去挑小说'])
Z([[2,'==='],[[6],[[7],[3,'noDataTips']],[3,'type']],[1,'requestError']])
Z([3,'retry'])
Z([3,'book-shelf-retry'])
Z([3,'重试'])
Z([3,'modalCancel'])
Z([3,'modalConfirm'])
Z([[7],[3,'showModal']])
Z([3,'确定删除所选书籍吗？'])
Z([3,'offShelfModalCancel'])
Z(z[136])
Z([[7],[3,'showOffShelfModal']])
Z([3,'抱歉，本书因版权到期已下架要从书架中删除吗？'])
Z([3,'reportAsideMC'])
Z(z[2][2])
Z([3,'bookShelf'])
Z([[2,'!'],[[7],[3,'showTabBar']]])
Z([[2,'!'],[[7],[3,'userLogin']]])
Z([3,'onclickLoginButton'])
Z([3,'login-reminder'])
Z([3,'login-container'])
Z([3,'login-text'])
Z([3,'登录后书架内容可永久保留，书籍不丢失'])
Z([3,'login-button'])
Z([3,'马上登录'])
Z([3,'triggerLxReport'])
Z([[7],[3,'showLeaveModal']])
Z([3,'onHideLeaveModal'])
Z([3,'onClickModalBackBtn'])
Z([[7],[3,'showUpdatePushModal']])
Z([3,'closeUpdatePushModal'])
Z([[7],[3,'token']])
Z([[2,'||'],[[7],[3,'signModalVisible']],[[7],[3,'subscribeModalVisible']]])
Z([3,'preventBubble'])
Z([3,'sign-area-mask'])
Z([[7],[3,'sceneTaskModalVisible']])
Z([[7],[3,'sceneTaskAmount']])
Z([3,'closeSceneTaskModal'])
Z(z[165])
Z([3,'mine'])
Z(z[62])
Z([3,'stayModal'])
Z([[7],[3,'showSceneTaskSubscribe']])
Z([3,'c_mtnovel_yj0x52a6'])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_53);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_53
}
function gz$gwx_wx4550a456696a513a_54(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_54)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_54
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_54=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'nav-header'])
Z([a,[3,'height: '],[[7],[3,'navHeight']],[3,'px;background-color: '],[[7],[3,'headBgColor']],[3,';']])
Z([3,'status-bar'])
Z([a,z[1][1],[[7],[3,'menuTop']],[3,'px;']])
Z([3,'nav-bar'])
Z([a,z[1][1],[[7],[3,'menuHeight']],z[3][3]])
Z([3,'nav-bar-left'])
Z([3,'navBack'])
Z([3,'nav-back-img'])
Z([3,'https://p0.meituan.net/travelcube/2208bdc2d52781bd9d9e0a2fff5f05b5777.png'])
Z([[2,'!'],[[7],[3,'isError']]])
Z([3,'taste-page-bg'])
Z([3,'taste-top'])
Z([3,'taste-main-title'])
Z([a,[3,'padding-top: '],[[2,'+'],[[7],[3,'navHeight']],[[7],[3,'gap40']]],z[3][3]])
Z([3,'选择你的阅读偏好'])
Z([3,'taste-sub-title'])
Z([3,'让推荐更精准，可随时修改'])
Z([3,'taste-content'])
Z([3,'subIndex'])
Z([[7],[3,'tasteData']])
Z([3,'taste-area'])
Z([3,'taste-cateTitle'])
Z([a,[[6],[[7],[3,'item']],[3,'cateTitle']]])
Z([3,'taste-subCate-area'])
Z([3,'subItem'])
Z([[6],[[7],[3,'item']],[3,'subCate']])
Z([3,'tapSubItem'])
Z([a,[3,'taste-subCate-item '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'subItem']],[3,'tag']],[1,1]],[1,'hightlight-item'],[1,'normal-item']]])
Z([[6],[[7],[3,'item']],[3,'cateEnTitle']])
Z([[6],[[7],[3,'item']],[3,'cateTitle']])
Z([[6],[[7],[3,'subItem']],[3,'id']])
Z([[6],[[7],[3,'subItem']],[3,'name']])
Z([[6],[[7],[3,'subItem']],[3,'tag']])
Z([[7],[3,'subIndex']])
Z([a,[[6],[[7],[3,'subItem']],[3,'name']]])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'item']],[3,'subCate']],[[2,'>'],[[6],[[6],[[7],[3,'item']],[3,'subCate']],[3,'length']],[1,0]]],[[2,'!=='],[[2,'%'],[[6],[[6],[[7],[3,'item']],[3,'subCate']],[3,'length']],[1,3]],[1,0]]])
Z([3,'taste-subCate-item-empty'])
Z([3,'blank-space'])
Z([3,'taste-bottom-bar'])
Z([3,'clearAllChoose'])
Z([3,'taste-bottom-clear-all'])
Z([3,'一键清空'])
Z([3,'confirmChoose'])
Z([3,'taste-bottom-btn'])
Z([3,'确认选择'])
Z([3,'middle-gap'])
Z([a,[3,'('],[[7],[3,'chooseItemNum']],[3,')']])
Z([3,'position:relative;'])
Z([3,'https://p0.meituan.net/travelcube/a6a94d8a4671e770555122e797f93a8240773.png'])
Z([3,'请检查网络设置或稍后重试'])
Z([3,'加载失败'])
Z([3,'300'])
Z([3,'init'])
Z([3,'retry-button'])
Z([3,'重试'])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_54);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_54
}
function gz$gwx_wx4550a456696a513a_55(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_55)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_55
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_55=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'nav-header'])
Z([[2,'||'],[[7],[3,'currentPage']],[[2,'!'],[[7],[3,'navHeight']]]])
Z([a,[3,'height: '],[[7],[3,'navHeight']],[3,'px']])
Z([3,'status-bar'])
Z([a,z[2][1],[[7],[3,'menuTop']],[3,'px;']])
Z([3,'nav-bar'])
Z([a,z[2][1],[[7],[3,'menuHeight']],z[4][3]])
Z([3,'nav-bar-left'])
Z([3,'trigerNavBack'])
Z([3,'https://p0.meituan.net/travelcube/c9f7889066448f61b5c40cbb99ac70e7559.png'])
Z([3,'height: 48rpx; width: 48rpx'])
Z([[2,'!=='],[[7],[3,'currentPage']],[1,'booktaste']])
Z([3,'onHideTaste'])
Z(z[8])
Z([[7],[3,'fmpStartTimeForTaste']])
Z([[7],[3,'selectTasteAttach']])
Z([[2,'!=='],[[7],[3,'currentPage']],[1,'bookstore']])
Z(z[0])
Z([a,z[2][1],z[2][2],z[2][3]])
Z(z[3])
Z([a,z[2][1],z[4][2],z[4][3]])
Z(z[5])
Z([a,z[2][1],z[6][2],z[4][3]])
Z(z[7])
Z(z[8])
Z(z[9])
Z(z[10])
Z([3,'triggerSendReport'])
Z([3,'store-nav-placeholder'])
Z([a,z[2][1],z[2][2],z[2][3]])
Z([3,'store-container'])
Z([3,'top-background'])
Z([3,'top-background-filter'])
Z([3,'triggerLxReport'])
Z([3,'triggerPerformanceReport'])
Z([3,'triggerTabChange'])
Z([[7],[3,'novelScene']])
Z([[7],[3,'rankBookRefreshTag']])
Z([[7],[3,'tabRefreshTag']])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'isHighScoreCardShow']],[[2,'!'],[[7],[3,'highScoreBookRequestFail']]]],[[6],[[7],[3,'highScoreBookList']],[3,'length']]])
Z([3,'goBookHighScore'])
Z(z[33])
Z([[7],[3,'currentTabTitle']])
Z([[7],[3,'highScoreBookList']])
Z([[7],[3,'highScoreGlobalId']])
Z(z[36])
Z([3,'recommend-list-frame'])
Z([3,'recommend-list'])
Z([3,'recommend-title'])
Z([3,'module-title'])
Z([3,'猜你喜欢'])
Z([3,'onClickChangeTasteBtn'])
Z([3,'change-taste'])
Z([3,'change-taste-title'])
Z([3,'换换口味'])
Z([3,'change-taste-icon'])
Z([[7],[3,'changeTasteBtnUrl']])
Z([3,'recommend-book'])
Z([[2,'?:'],[[2,'>'],[[6],[[7],[3,'recommendBookList']],[3,'length']],[1,0]],[1,''],[1,'height: 600rpx']])
Z([[2,'>'],[[6],[[7],[3,'recommendBookList']],[3,'length']],[1,0]])
Z([[7],[3,'recommendBookList']])
Z([3,'index'])
Z([3,'recommend-book-list'])
Z([[7],[3,'index']])
Z([[2,'>'],[[6],[[7],[3,'item']],[3,'length']],[1,0]])
Z([3,'bookIndex'])
Z([3,'bookInfo'])
Z([[7],[3,'item']])
Z(z[65])
Z([3,'onClickRecommendBook'])
Z([[7],[3,'bookInfo']])
Z([3,'recommend-book-view'])
Z([[6],[[7],[3,'bookInfo']],[3,'bookId']])
Z([[6],[[7],[3,'bookInfo']],[3,'collected']])
Z([[6],[[7],[3,'bookInfo']],[3,'index']])
Z([a,z[2][1],[[7],[3,'listHeight']],z[2][3]])
Z([3,'onTapRecommendBookRetry'])
Z([3,'recommend-request-state'])
Z([a,[[2,'?:'],[[7],[3,'recommendBookRequestFail']],[1,'加载失败，点击重试'],[1,'加载中…']],[3,' ']])
Z([[7],[3,'recommendBookRequestFail']])
Z([[7],[3,'nodataImageUrl']])
Z([3,'请检查网络设置或稍后重试'])
Z([3,'加载失败'])
Z([3,'134'])
Z(z[76])
Z([3,'retry-button'])
Z([3,'重试'])
Z([[2,'&&'],[[2,'==='],[[7],[3,'currentPage']],[1,'bookstore']],[[7],[3,'showReadingBanner']]])
Z([3,'reading-banner-container'])
Z([[7],[3,'bannerInfo']])
Z([3,'bannerMcUpload'])
Z([3,'clearBanner'])
Z([3,'jumpToReaderInComp'])
Z(z[16])
Z(z[33])
Z([3,'tab-bar'])
Z([3,'reportAsideMC'])
Z(z[2][2])
Z([3,'novelIndex'])
Z([[7],[3,'showReadingBanner']])
Z([[7],[3,'showLeaveModal']])
Z([3,'onHideLeaveModal'])
Z([3,'onClickModalBackBtn'])
Z([3,'triggerLxUpload'])
Z(z[36])
Z([[7],[3,'listenAlbumVisible']])
Z([1,950])
Z([1,false])
Z([3,'audio-player'])
Z([[7],[3,'listenPageInfo']])
Z(z[106])
Z(z[107])
Z([[7],[3,'showPlayerAndInit']])
Z([1,'white'])
Z([[7],[3,'sceneTaskModalVisible']])
Z([[7],[3,'sceneTaskAmount']])
Z([3,'closeSceneTaskModal'])
Z(z[114])
Z([3,'mine'])
Z(z[107])
Z([3,'stayModal'])
Z([3,'c_mtnovel_ht799rn0'])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_55);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_55
}
function gz$gwx_wx4550a456696a513a_56(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_56)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_56
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_56=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'inform-wrap'])
Z([[7],[3,'contents']])
Z([3,'inform-title'])
Z([a,[[6],[[7],[3,'item']],[3,'title']]])
Z([3,'inform-content'])
Z([a,[[6],[[7],[3,'item']],[3,'content']]])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_56);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_56
}
function gz$gwx_wx4550a456696a513a_57(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_57)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_57
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_57=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_57);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_57
}
function gz$gwx_wx4550a456696a513a_58(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_58)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_58
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_58=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_58);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_58
}
function gz$gwx_wx4550a456696a513a_59(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_59)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_59
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_59=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_59);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_59
}
function gz$gwx_wx4550a456696a513a_60(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_60)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_60
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_60=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_60);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_60
}
function gz$gwx_wx4550a456696a513a_61(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_61)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_61
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_61=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isBookValid']])
Z([[7],[3,'isMMP']])
Z([a,[3,'nav-bar-mmp '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'themeConfig']],[3,'name']],[1,'black']],[1,'nav-bar-bottom-in-dark'],[1,'nav-bar-bottom-normal']]])
Z([[7],[3,'hideBottomConfig']])
Z([a,[3,'background-color: '],[[6],[[7],[3,'themeConfig']],[1,'setterColor']],[3,';']])
Z([a,[3,'height: '],[[7],[3,'statusBarHeight']],[3,'px;']])
Z([3,'nav-bar-area'])
Z([3,'onNavBackBtnClick'])
Z([3,'back-img'])
Z([[6],[[7],[3,'themeConfig']],[3,'backIcon']])
Z([3,'nav-icon-group'])
Z([[2,'!'],[[7],[3,'collected']]])
Z([3,'onClickAddToShelf'])
Z([a,[3,'bar-shelf-block '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'themeConfig']],[3,'name']],[1,'black']],[1,'bar-text-in-dark'],[1,'']]])
Z([[2,'?:'],[[2,'==='],[[6],[[7],[3,'themeConfig']],[3,'name']],[1,'black']],[1,'text-white-7'],[1,'']])
Z([a,[3,'color: '],[[6],[[7],[3,'themeConfig']],[3,'fontColor']],z[4][3]])
Z([3,'加入书架'])
Z([3,'bar-shelf-block join-shelf'])
Z([a,z[15][1],[[6],[[7],[3,'themeConfig']],[3,'hasAddShelfColor']],z[4][3]])
Z([3,'已加书架'])
Z([[7],[3,'canShare']])
Z([3,'clean-button bar-share-block'])
Z([3,'share'])
Z([3,'bar-share-img'])
Z([[6],[[7],[3,'themeConfig']],[3,'shareIcon']])
Z([3,'nav-bar-mmp'])
Z([[2,'||'],[[2,'||'],[[2,'!'],[[7],[3,'hideBottomConfig']]],[[7],[3,'hideTitleInMiniBar']]],[[2,'==='],[[7],[3,'readingMode']],[[6],[[7],[3,'READING_MODE']],[3,'horizontal']]]])
Z([a,z[4][1],[[6],[[7],[3,'themeConfig']],[1,'background-color']],z[4][3]])
Z([a,z[5][1],z[5][2],z[5][3]])
Z([3,'nav-bar-area relative-position'])
Z([[2,'==='],[[7],[3,'readingMode']],[[6],[[7],[3,'READING_MODE']],[3,'vertical']]])
Z([a,[3,'back-mini '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'themeConfig']],[3,'name']],[1,'black']],[1,'img-invert'],[1,'']]])
Z([3,'https://p1.meituan.net/travelcube/c4bc72f7541d62708a31f4463ba70d321440.png'])
Z([a,[3,'bar-title-text text-ellipsis '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'themeConfig']],[3,'name']],[1,'black']],[1,'text-white-5'],[1,'']],[3,' '],[[2,'?:'],[[7],[3,'showCouponGuide']],[1,'bar-title-text-short'],[1,'']]])
Z([a,[[7],[3,'chapterName']]])
Z([a,[3,'head-icons '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'themeConfig']],[3,'name']],[1,'black']],[1,'head-bottom-in-dark'],[1,'']]])
Z([a,[3,'padding-top: '],[[7],[3,'customTop']],[3,'px;height:'],[[7],[3,'customHeight']],[3,'px; background-color: '],z[27][2]])
Z([3,'title-text'])
Z(z[7])
Z([3,'back-icon'])
Z([a,[3,'back-img-mini '],z[31][2]])
Z(z[32])
Z([[7],[3,'hasLoad']])
Z([3,'nav-capsule-area nav-capsule-area-wx'])
Z([[2,'!'],[[7],[3,'isUserLoginValid']]])
Z([[7],[3,'bookId']])
Z([[7],[3,'globalId']])
Z([[7],[3,'themeConfig']])
Z([[7],[3,'audioPlayerShow']])
Z([3,'triggerSendReport'])
Z([3,'triggerTokenInvalid'])
Z(z[45])
Z([[6],[[7],[3,'themeConfig']],[3,'name']])
Z([3,'getCouponInfo'])
Z([3,'saveTaskInfo'])
Z([3,'sendCoupon'])
Z([3,'showCouponTaskEvent'])
Z(z[50])
Z(z[36][4])
Z([[7],[3,'getGuideTag']])
Z(z[1])
Z([[7],[3,'novelScene']])
Z(z[47])
Z([3,'changeBottomConfigVisible'])
Z([3,'canvasTouchCancel'])
Z([3,'canvasTouchEnd'])
Z([3,'canvasTouchMove'])
Z([3,'canvasTouchStart'])
Z([3,'novelCanvas'])
Z([3,'canvas-wrap'])
Z([3,'true'])
Z([3,'874'])
Z(z[68])
Z([a,z[4][1],z[27][2]])
Z([3,'2d'])
Z([3,'375'])
Z(z[30])
Z(z[63])
Z([3,'reader-container'])
Z([a,z[36][1],[[2,'?:'],[[7],[3,'showCover']],[1,'88rpx'],[[2,'+'],[[7],[3,'contentPadding']],[1,'px']]],[3,';background-color: '],z[27][2]])
Z([3,'viewScroll'])
Z([3,'scroll-wrap'])
Z([[7],[3,'scrollIntoViewId']])
Z([[7],[3,'scrollTop']])
Z(z[70])
Z([3,'scroll-view-content'])
Z([[7],[3,'showCover']])
Z([3,'cover-wrap'])
Z([a,[3,'cover-wrap-fake '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'themeConfig']],[3,'name']],[1,'black']],[1,'cover-wrap-white'],[1,'']]])
Z([a,[3,'height:'],[[7],[3,'coverHeight']],z[5][3]])
Z([a,[3,'cover-wrap-fake2 '],z[88][2]])
Z([a,z[89][1],[[2,'-'],[[7],[3,'coverHeight']],[[7],[3,'coverBorderHeight']]],z[5][3]])
Z([3,'cover-img'])
Z([[7],[3,'coverImageUrl']])
Z([a,[3,'cover-book-title '],z[14]])
Z([a,[[7],[3,'bookName']]])
Z([a,[3,'cover-author-name text-ellipsis '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'themeConfig']],[3,'name']],[1,'black']],[1,'text-white-3'],[1,'']]])
Z([a,[[7],[3,'authorName']]])
Z([3,'cover-basic-info'])
Z([3,'basic-item'])
Z([a,[3,'cover-text-emphsis '],z[14]])
Z([a,z[15][1],z[15][2],z[4][3]])
Z([a,[[7],[3,'score']]])
Z([a,[3,'cover-text-normal '],z[14]])
Z([a,z[15][1],z[15][2],z[4][3]])
Z([3,'分'])
Z([a,[3,'cover-text-light '],z[96][2]])
Z([a,z[15][1],[[6],[[7],[3,'themeConfig']],[3,'fontColorLighest']],z[4][3]])
Z([3,'主编评分'])
Z(z[99])
Z([a,z[100][1],z[14]])
Z([a,z[15][1],z[15][2],z[4][3]])
Z([a,[[7],[3,'heat']]])
Z([a,z[103][1],z[14]])
Z([a,z[15][1],z[15][2],z[4][3]])
Z([3,'万'])
Z([a,z[106][1],z[96][2]])
Z([a,z[15][1],z[107][2],z[4][3]])
Z([3,'热度'])
Z(z[99])
Z([a,z[100][1],z[14]])
Z([a,z[15][1],z[15][2],z[4][3]])
Z([a,[[7],[3,'totalWordCount']]])
Z([a,z[103][1],z[14]])
Z([a,z[15][1],z[15][2],z[4][3]])
Z([3,'万字'])
Z([a,z[106][1],z[96][2]])
Z([a,z[15][1],z[107][2],z[4][3]])
Z([a,[[7],[3,'bookStatusText']]])
Z([a,[3,'thin-line '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'themeConfig']],[3,'name']],[1,'black']],[1,'thin-line-white'],[1,'']]])
Z([a,[3,'intro-emphsis '],z[14]])
Z([a,z[15][1],z[15][2],z[4][3]])
Z([3,'简介'])
Z([a,[3,'intro-content '],z[33][2]])
Z([a,z[15][1],[[6],[[7],[3,'themeConfig']],[3,'fontColorLighter']],z[4][3]])
Z([a,[[7],[3,'introduction']]])
Z([3,'goToUserInform'])
Z([3,'inform-block'])
Z([a,[3,'inform-icon '],z[31][2]])
Z([3,'https://p0.meituan.net/travelcube/9b5702db767dd7edd07c01afbdd9b133412.png'])
Z([a,[3,'inform-text '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'themeConfig']],[3,'name']],[1,'black']],[1,'text-white-35'],[1,'']]])
Z([a,z[15][1],z[107][2],z[4][3]])
Z([3,'举报反馈'])
Z([3,'swipe-up-container'])
Z([a,z[15][1],[[6],[[7],[3,'themeConfig']],[3,'fontColorLightest']],z[4][3]])
Z([3,'swipe-up-img'])
Z([[6],[[7],[3,'themeConfig']],[3,'swipeGuideUpImg']])
Z([3,'swipe-up-text'])
Z([3,'上划开始阅读'])
Z([a,[3,'chapter-title '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'themeConfig']],[3,'name']],[1,'black']],[1,'text-white-5'],[1,'']]])
Z([a,[3,'font-size:'],[[2,'*'],[[2,'+'],[[7],[3,'fontSize']],[1,2]],[[7],[3,'fontScale']]],[3,'rpx; color:'],z[15][2],z[4][3]])
Z([a,z[34][1]])
Z([a,[3,'chapter-content '],z[149][2]])
Z([3,'chapter-content'])
Z([a,z[150][1],[[2,'*'],[[7],[3,'fontSize']],[[7],[3,'fontScale']]],z[150][3],z[15][2],z[4][3]])
Z([[7],[3,'chapterContent']])
Z([3,'chapter-paragraph'])
Z([[2,'+'],[1,'p'],[[7],[3,'index']]])
Z([[6],[[7],[3,'item']],[3,'targetParam']])
Z([3,'idx'])
Z([3,'singleText'])
Z([[6],[[7],[3,'item']],[3,'t']])
Z([[2,'=='],[[7],[3,'idx']],[[6],[[7],[3,'item']],[3,'targetWordIdx']]])
Z([[2,'+'],[1,'tw'],[[7],[3,'idx']]])
Z([a,[[7],[3,'singleText']]])
Z([a,z[164][1]])
Z([a,[[2,'&&'],[[7],[3,'item']],[[6],[[7],[3,'item']],[3,'t']]],[3,' ']])
Z([[2,'&&'],[[7],[3,'chapterContent']],[[2,'>'],[[6],[[7],[3,'chapterContent']],[3,'length']],[1,0]]])
Z([3,'content-group'])
Z([[2,'==='],[[6],[[7],[3,'themeConfig']],[3,'name']],[1,'black']])
Z([3,'goToPrevChapterInBtn'])
Z([a,[3,'content-item-btn-white '],[[2,'?:'],[[7],[3,'prevChapterExist']],[1,''],[1,'blur-btn-white']]])
Z([3,'上一章'])
Z(z[170])
Z([a,[3,'content-item-btn '],[[2,'?:'],[[7],[3,'prevChapterExist']],[1,''],[1,'blur-btn']]])
Z(z[172])
Z([3,'openBookContentsDialog'])
Z([[2,'?:'],[[2,'==='],[[6],[[7],[3,'themeConfig']],[3,'name']],[1,'black']],[1,'content-item-btn-white'],[1,'content-item-btn']])
Z([3,'目录'])
Z(z[169])
Z([3,'goToNextChapterInBtn'])
Z([a,z[171][1],[[2,'?:'],[[7],[3,'nextChapterExist']],[1,''],[1,'blur-btn-white']]])
Z([3,'下一章'])
Z(z[180])
Z([a,z[174][1],[[2,'?:'],[[7],[3,'nextChapterExist']],[1,''],[1,'blur-btn']]])
Z(z[182])
Z([3,'content-group-bottom'])
Z(z[1])
Z([3,'nav-bar-fake'])
Z([[2,'!'],[[7],[3,'hideBottomConfig']]])
Z([a,z[5][1],z[5][2],z[5][3]])
Z(z[29])
Z(z[53])
Z(z[54])
Z(z[55])
Z(z[56])
Z(z[50])
Z(z[36][4])
Z(z[59])
Z([[2,'==='],[[7],[3,'readingMode']],[[6],[[7],[3,'READING_MODE']],[3,'horizontal']]])
Z(z[1])
Z(z[61])
Z(z[47])
Z([[7],[3,'sliderInfoIsVisible']])
Z([3,'slider-toast-info'])
Z([a,z[4][1],[[6],[[7],[3,'themeConfig']],[3,'sliderToastColor']],[3,'; color: '],[[6],[[7],[3,'themeConfig']],[3,'sliderToastTextColor']]])
Z([3,'toast-info-text'])
Z([a,[[2,'&&'],[[7],[3,'toastInfo']],[[6],[[7],[3,'toastInfo']],[3,'percent']]],[3,'%']])
Z([3,'toast-info-text text-ellipsis'])
Z([a,[[2,'&&'],[[7],[3,'toastInfo']],[[6],[[7],[3,'toastInfo']],[3,'chapterName']]]])
Z([[7],[3,'showGuide']])
Z([3,'newer-guide'])
Z([3,'closeGuideLeft'])
Z([3,'guide-left-blank'])
Z([3,'closeGuideRight'])
Z([3,'guide-right-blank'])
Z([3,'closeGuideAndOpenConfig'])
Z([3,'guide-info'])
Z([3,'guide-img'])
Z([3,'https://p1.meituan.net/travelcube/07aa7d999a5317a0bb2ea89c23b00bc152482.png'])
Z([3,'guide-text'])
Z([3,'点击中间\n唤起阅读设置'])
Z([3,'addToShelfWithSubs'])
Z([3,'changeContent'])
Z([3,'changeWhiteBlackTheme'])
Z([3,'configDialogChange'])
Z([3,'dragSlider'])
Z([3,'changeFontSize'])
Z([3,'goToChapterById'])
Z([3,'goToCover'])
Z([3,'goToNextChapterInConfig'])
Z([3,'goToPrevChapterInConfig'])
Z([3,'hideRedDot'])
Z([3,'readerOriginPoint'])
Z([3,'changeThemeFromConfig'])
Z(z[49])
Z([3,'changeTurnEvent'])
Z(z[45])
Z([[7],[3,'collected']])
Z([[7],[3,'contentPadding']])
Z([[7],[3,'currentChapterId']])
Z([[7],[3,'turn']])
Z([[7],[3,'fontSize']])
Z([3,'readerConfig'])
Z([[7],[3,'nextChapterExist']])
Z([[7],[3,'prevChapterExist']])
Z([[7],[3,'readingPercent']])
Z([[7],[3,'shelfTop']])
Z(z[189])
Z([[7],[3,'showSetRedDot']])
Z([[7],[3,'sliderMax']])
Z([[7],[3,'sliderValue']])
Z(z[47])
Z([[7],[3,'windowWidth']])
Z([[7],[3,'networkError']])
Z([3,'pageRefresh'])
Z([3,'navBack'])
Z([3,'重试'])
Z(z[36][4])
Z(z[36][2])
Z([3,'网络连接失败，请稍后重试~'])
Z([3,'网络连接失败'])
Z(z[1])
Z(z[5][2])
Z(z[256])
Z(z[256])
Z(z[36][4])
Z(z[36][2])
Z(z[1])
Z(z[5][2])
Z([[7],[3,'showHookModal']])
Z([[7],[3,'hookModalBackgroundImageUrl']])
Z([3,'hideHookModal'])
Z([[7],[3,'hookModalCancelText']])
Z([[7],[3,'hookModalConfirmText']])
Z([[7],[3,'hookModalImageUrl']])
Z([[7],[3,'hookModalJumpUrl']])
Z(z[61])
Z(z[270])
Z([[7],[3,'hookModalSubTitle']])
Z([[7],[3,'hookModalTitle']])
Z([[7],[3,'typeForLx']])
Z([[7],[3,'showTaskOfCoin']])
Z([[7],[3,'taskIdKey']])
Z([[7],[3,'ttzqEnv']])
Z([[7],[3,'showCouponModal']])
Z([[7],[3,'awardInfo']])
Z([3,'closeCouponModal'])
Z(z[53])
Z([3,'triggerLxReport'])
Z([[7],[3,'showCouponTask']])
Z([[7],[3,'activityId']])
Z([3,'hideCouponTask'])
Z(z[289])
Z([[7],[3,'curTaskId']])
Z([[7],[3,'currentTime']])
Z(z[61])
Z([[7],[3,'remainingTime']])
Z([[7],[3,'showSwipeGuide']])
Z([3,'swipeGuideTouchCancel'])
Z([3,'swipeGuideTouchEnd'])
Z([3,'swipeGuideTouchMove'])
Z([3,'swipeGuideTouchStart'])
Z([3,'swipe-guide-container'])
Z([3,'swipe-guide-text'])
Z([a,[3,'swipe-guide-hand '],[[7],[3,'swipeGuideAnimate']]])
Z([[7],[3,'enableListen']])
Z([[7],[3,'allChapterList']])
Z([[7],[3,'audioStartChapterId']])
Z([[7],[3,'authorName']])
Z(z[12])
Z([3,'checkListenGuide'])
Z([3,'goToChapterForAudio'])
Z([3,'listenWordUpdate'])
Z([3,'recordAudioModeStatus'])
Z([3,'recordAudioPlayerStatus'])
Z([3,'recordUserAction'])
Z([3,'triggerAutoTurnPage'])
Z([3,'triggerLxReportForListen'])
Z([3,'triggerReportEveryTime'])
Z(z[45])
Z([[7],[3,'bookName']])
Z([[7],[3,'bookStatusText']])
Z(z[238])
Z(z[93])
Z([[7],[3,'currentChapterInfo']])
Z(z[3])
Z([3,'audio-player'])
Z(z[199])
Z(z[203])
Z(z[250])
Z(z[5][2])
Z(z[52])
Z([[7],[3,'ttsSentence']])
Z([3,'share-canvas'])
Z(z[334])
Z(z[74])
Z([[7],[3,'showAddToShelfModal']])
Z(z[12])
Z([3,'closeAddToShelfModal'])
Z(z[49])
Z([[7],[3,'bookHeat']])
Z(z[321])
Z(z[61])
Z([[7],[3,'showLeaveModal']])
Z([3,'closeLeaveModal'])
Z(z[49])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_61);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_61
}
function gz$gwx_wx4550a456696a513a_62(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_62)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_62
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_62=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'welfare-area-container'])
Z([[2,'?:'],[[7],[3,'isTabPage']],[1,''],[1,'min-height: 100vh;']])
Z([[9],[[9],[[9],[[9],[[9],[[8],'isTabPage',[[7],[3,'isTabPage']]],[[8],'navStyleBg',[[7],[3,'navStyleBg']]]],[[8],'navHeight',[[7],[3,'navHeight']]]],[[8],'menuHeight',[[7],[3,'menuHeight']]]],[[8],'menuTop',[[7],[3,'menuTop']]]],[[8],'showErrorPage',[[7],[3,'showErrorPage']]]])
Z([3,'navBar'])
Z([[7],[3,'showErrorPage']])
Z([3,'error-page'])
Z([3,'title'])
Z([3,'无法连接到网络'])
Z([3,'sub-title'])
Z([3,'请检查网络设置或稍后重试'])
Z([3,'refreshPage'])
Z([3,'retry-btn'])
Z([3,'重试'])
Z([[7],[3,'compVisible']])
Z([3,'closeErrorPageObserver'])
Z([3,'lxReportWithCtx'])
Z([3,'openRuleModal'])
Z([3,'openWithdrawModal'])
Z([3,'refreshCoinAmount'])
Z([3,'refreshPageData'])
Z([3,'setFMPEndTime'])
Z([[7],[3,'coinAmount']])
Z([[7],[3,'equalMoney']])
Z([[7],[3,'isTabPage']])
Z([[7],[3,'refreshKey']])
Z(z[13])
Z([3,'welfare'])
Z(z[13])
Z(z[14])
Z(z[15])
Z([3,'openSceneTaskModal'])
Z(z[17])
Z(z[18])
Z(z[19])
Z([3,'triggerPerformanceReport'])
Z([3,'updateSceneTaskAmount'])
Z([3,'updateShareInfo'])
Z(z[23])
Z(z[24])
Z([3,'closeWithdrawModal'])
Z(z[15])
Z(z[18])
Z(z[19])
Z(z[21])
Z(z[22])
Z(z[23])
Z(z[24])
Z([[7],[3,'withdrawModalVisible']])
Z([[7],[3,'sceneTaskModalVisible']])
Z([[7],[3,'sceneTaskAmount']])
Z([3,'closeSceneTaskModal'])
Z(z[48])
Z([3,'mine'])
Z(z[23])
Z([3,'stayModal'])
Z([[7],[3,'showSceneTaskSubscribe']])
Z([3,'c_mtnovel_nztcclp6'])
Z([[9],[[8],'ruleList',[[7],[3,'ruleList']]],[[8],'ruleModalVisible',[[7],[3,'ruleModalVisible']]]])
Z([3,'ruleModal'])
Z(z[3])
Z([3,'nav-header'])
Z([a,[3,'height: '],[[7],[3,'navHeight']],[3,'px;background: '],[[2,'?:'],[[7],[3,'showErrorPage']],[1,'#fff'],[[7],[3,'navStyleBg']]],[3,';']])
Z([a,[3,'width: 100%;height: '],[[7],[3,'menuTop']],[3,'px;']])
Z([3,'nav-bar'])
Z([a,z[61][1],[[7],[3,'menuHeight']],z[62][3]])
Z([3,'goBack'])
Z([3,'nav-bar-btn'])
Z([3,'nav-bar-btn-icon'])
Z([3,'https://p0.meituan.net/travelcube/c9f7889066448f61b5c40cbb99ac70e7559.png'])
Z([3,'nav-bar-title'])
Z([3,'nav-bar-title-text'])
Z([3,'赚钱大厅'])
Z([a,z[62][1],z[61][2],z[62][3]])
Z(z[58])
Z([[7],[3,'ruleModalVisible']])
Z([3,'modal-mask'])
Z([3,'rule-modal-container'])
Z([3,'rule-title'])
Z([3,'规则'])
Z([3,'closeRuleModal'])
Z([3,'rule-modal-close'])
Z([3,'rule-box'])
Z([3,'rule-text-box'])
Z([[7],[3,'ruleList']])
Z([3,'index'])
Z([3,'rule-text'])
Z([a,[[7],[3,'item']]])
Z(z[79])
Z([3,'rule-modal-btn'])
Z([3,'我知道了'])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_62);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_62
}
function gz$gwx_wx4550a456696a513a_63(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_63)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_63
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_63=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'showNoticeBanner']],[[7],[3,'noticeBannerText']]])
Z([3,'notice-banner'])
Z([3,'text-content'])
Z([3,'scroll-text'])
Z([a,[3,'animation: scroll-left '],[[7],[3,'noticeScrollTime']],[3,'s linear infinite;']])
Z([a,[[7],[3,'noticeBannerText']]])
Z([3,'onClickCloseNoticeBanner'])
Z([3,'close-button-container'])
Z([3,'close-button'])
Z([3,'widthFix'])
Z([3,'https://p0.meituan.net/travelcube/e897d33f2af704568f4f5f513b16bee9258.png'])
Z([3,'sign-container'])
Z([3,'info-section'])
Z([3,'coin-box'])
Z([[2,'?:'],[[2,'&&'],[[7],[3,'signModalVisible']],[[7],[3,'clipCoin']]],[1,'z-index: 160; background: #FFE5DB;'],[1,'']])
Z([3,'info-coin'])
Z([3,'info-coin-img'])
Z([[7],[3,'COIN_IMG']])
Z([3,'info-amount'])
Z([a,[[2,'?:'],[[7],[3,'userLogin']],[[7],[3,'amount']],[1,'*****']]])
Z([[7],[3,'signModalVisible']])
Z([[9],[[9],[[9],[[9],[[9],[[8],'coinFlyAnimation',[[7],[3,'coinFlyAnimation']]],[[8],'cardType',[[7],[3,'cardType']]]],[[8],'bookList',[[7],[3,'bookList']]]],[[8],'modalSubscribeButtonVisible',[[7],[3,'modalSubscribeButtonVisible']]]],[[8],'modalTitle',[[7],[3,'modalTitle']]]],[[8],'subscribeButtonTitle',[[7],[3,'subscribeButtonTitle']]]])
Z([3,'signModal'])
Z([[7],[3,'userLogin']])
Z([3,'openWithdrawModal'])
Z([3,'withdraw-box'])
Z([3,'money'])
Z([a,[[7],[3,'equalMoney']]])
Z([3,'withdraw-btn'])
Z([3,'wx-icon'])
Z([[7],[3,'WX_WITHDRAW_IMG']])
Z([3,'btn-text'])
Z([3,'提现'])
Z([3,'arrow'])
Z([[7],[3,'ARROW_IMG']])
Z([3,'onClickLoginButton'])
Z([3,'withdraw-box withdraw-box-no-login'])
Z(z[26])
Z([3,'登录查看金币余额 \x3e'])
Z([3,'sign-section'])
Z([[7],[3,'showErrorSection']])
Z([3,'error-section'])
Z([3,'title'])
Z([3,'无法连接到网络'])
Z([3,'refreshSection'])
Z([3,'retry-btn'])
Z([3,'重试'])
Z([3,'tip-box'])
Z([[7],[3,'showSkeleton']])
Z([3,'next-tip-skeleton'])
Z([3,'next-tip'])
Z([a,[[7],[3,'signInfoText']]])
Z([[7],[3,'allowSubscribe']])
Z([3,'onClickSubscribeBtn'])
Z([3,'subscribe-container'])
Z([3,'subscribe-text'])
Z([3,'签到提醒'])
Z([3,'subscribe-button-container'])
Z([a,[3,'background-color: '],[[2,'?:'],[[7],[3,'subscribeButtonOn']],[1,'#FF2D19'],[1,'#E5E5E5']]])
Z([3,'subscribe-button-ball'])
Z([a,[3,'left: '],[[2,'?:'],[[7],[3,'subscribeButtonOn']],[1,'32rpx'],[1,'4rpx']]])
Z([3,'onClickSignBtn'])
Z([3,'award-list'])
Z(z[48])
Z([[4],[[5],[[5],[[5],[[5],[[5],[[5],[[5],[1,0]],[1,1]],[1,2]],[1,3]],[1,4]],[1,5]],[1,6]]])
Z([3,'index'])
Z([3,'sign-award-skeleton'])
Z([[2,'?:'],[[2,'==='],[[7],[3,'index']],[1,6]],[1,'width: 90rpx;'],[1,'']])
Z([[7],[3,'awardList']])
Z(z[65])
Z([[10],[[7],[3,'item']]])
Z([3,'award'])
Z([3,'coin-bag'])
Z([[7],[3,'COIN_BAG']])
Z([3,'openRuleModal'])
Z([3,'side-btn'])
Z([3,'规则'])
Z([3,'onClickDetailBtn'])
Z(z[75])
Z([3,'top: 94rpx;'])
Z([3,'明细'])
Z([[2,'||'],[[7],[3,'signModalVisible']],[[7],[3,'subscribeModalVisible']]])
Z([3,'preventBubble'])
Z([3,'sign-area-mask'])
Z([[7],[3,'subscribeModalVisible']])
Z([[9],[[8],'platform',[[7],[3,'platform']]],[[8],'channel',[[7],[3,'channel']]]])
Z([3,'subscribeModal'])
Z(z[71])
Z([3,'sign-award'])
Z([a,[[2,'?:'],[[7],[3,'signed']],[1,'background: #FFF4D9;'],[1,'']],[[2,'?:'],[[7],[3,'isLast']],[1,'width: 90rpx;'],[1,'']]])
Z([[2,'&&'],[[7],[3,'bubbleLink']],[[7],[3,'extAwardAmount']]])
Z([3,'bubble'])
Z([3,'bubble-img'])
Z([3,'heightFix'])
Z([[7],[3,'bubbleLink']])
Z([[7],[3,'signed']])
Z([3,'sign-coin-signed'])
Z([a,[3,'sign-coin '],[[2,'?:'],[[7],[3,'isLast']],[1,'sign-coin-big'],[1,'']]])
Z([a,[[7],[3,'awardAmount']]])
Z([[2,'?:'],[[7],[3,'signed']],[1,'award-text-signed'],[1,'award-text']])
Z([a,[[7],[3,'awardText']]])
Z(z[22])
Z([3,'sign-modal-container'])
Z([[7],[3,'coinFlyAnimation']])
Z([3,'coinFlyAnimiation'])
Z([3,'onClickCloseBtn'])
Z(z[8])
Z([3,'close'])
Z([[7],[3,'modalTitle']])
Z([3,'modal-title'])
Z([a,[[7],[3,'modalTitle']]])
Z([[2,'&&'],[[2,'==='],[[7],[3,'cardType']],[1,'recommend']],[[2,'>'],[[6],[[7],[3,'bookList']],[3,'length']],[1,0]]])
Z([3,'recommend-card'])
Z([a,[3,'margin-top: '],[[2,'?:'],[[7],[3,'modalTitle']],[1,'52rpx'],[1,'24rpx']]])
Z(z[109])
Z([3,'任选一本小说阅读，继续赚金币'])
Z([3,'book-area'])
Z([[7],[3,'bookList']])
Z([3,'onClickJumpButton'])
Z([3,'book-item'])
Z([[6],[[7],[3,'item']],[3,'bookId']])
Z([[7],[3,'index']])
Z([3,'book'])
Z([3,'book-cover'])
Z([[6],[[7],[3,'item']],[3,'coverImageUrl']])
Z([3,'red-packet'])
Z([3,'book-title'])
Z([a,[[6],[[7],[3,'item']],[3,'bookName']]])
Z(z[118])
Z([3,'jump-button'])
Z(z[120])
Z(z[121])
Z([3,'button'])
Z([3,'去赚钱'])
Z([3,'subscribe-card'])
Z([a,z[113][1],z[113][2]])
Z([3,'content'])
Z([3,'领金币兑现金，领越多赚越多'])
Z([3,'image'])
Z([[7],[3,'modalSubscribeButtonVisible']])
Z(z[105])
Z([3,'subscribe-button'])
Z([3,'subscribe'])
Z([a,[[2,'?:'],[[7],[3,'subscribeButtonTitle']],[[7],[3,'subscribeButtonTitle']],[1,'提醒我明天领金币']]])
Z(z[105])
Z([3,'give-up-button'])
Z([3,'give-up'])
Z([3,'放弃提醒'])
Z(z[86])
Z([3,'subscribe-modal-container'])
Z([[2,'==='],[[7],[3,'platform']],[1,'iOS']])
Z([[2,'?:'],[[2,'==='],[[7],[3,'channel']],[1,'mt']],[1,'notification-image-mt'],[1,'notification-image-yx']])
Z(z[109])
Z([3,'需要打开通知权限'])
Z([3,'modal-sub-title'])
Z([3,'订阅签到提醒，领现金不再错过'])
Z([3,'onClickNotificationButton'])
Z(z[132])
Z([3,'去开启'])
Z([3,'onClickSubscribeModalClose'])
Z(z[8])
Z(z[104])
Z([[4],[[5],[[5],[[5],[[5],[[5],[[5],[1,0]],[1,167]],[1,334]],[1,500]],[1,667]],[1,834]]])
Z(z[65])
Z([3,'coin-bubble flying-animation'])
Z([a,[3,'animation-delay: '],[[7],[3,'item']],[3,'ms;']])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_63);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_63
}
function gz$gwx_wx4550a456696a513a_64(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_64)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_64
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_64=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showSkeleton']])
Z([3,'task-skeleton'])
Z([[8],'showProcess',[1,true]])
Z(z[1])
Z([[7],[3,'showErrorSection']])
Z([3,'error-section'])
Z([3,'title'])
Z([3,'无法连接到网络'])
Z([3,'sub-title'])
Z([3,'请检查网络设置或稍后重试'])
Z([3,'refreshSection'])
Z([3,'retry-btn'])
Z([3,'重试'])
Z([[2,'&&'],[[7],[3,'newUserTaskList']],[[2,'>'],[[6],[[7],[3,'newUserTaskList']],[3,'length']],[1,0]]])
Z([3,'task-list-container task-list-container-bg'])
Z([3,'task-section-title'])
Z([3,'新人福利'])
Z([[7],[3,'newUserTaskList']])
Z([3,'index'])
Z([[9],[[9],[[9],[[9],[[9],[[10],[[7],[3,'item']]],[[8],'DEFAULT_TASK_ICON',[[7],[3,'DEFAULT_TASK_ICON']]]],[[8],'COIN_ICON',[[7],[3,'COIN_ICON']]]],[[8],'RECEIVED_ICON',[[7],[3,'RECEIVED_ICON']]]],[[8],'index',[[7],[3,'index']]]],[[8],'userLogin',[[7],[3,'userLogin']]]])
Z([3,'task'])
Z([[2,'<'],[[7],[3,'index']],[[2,'-'],[[6],[[7],[3,'newUserTaskList']],[3,'length']],[1,1]]])
Z([3,'task-dividing-line'])
Z([[2,'&&'],[[7],[3,'normalTaskList']],[[2,'>'],[[6],[[7],[3,'normalTaskList']],[3,'length']],[1,0]]])
Z([3,'task-list-container'])
Z(z[15])
Z([3,'日常福利'])
Z([[7],[3,'normalTaskList']])
Z(z[18])
Z([[9],[[9],[[9],[[9],[[9],[[10],[[7],[3,'item']]],[[8],'DEFAULT_TASK_ICON',[[7],[3,'DEFAULT_TASK_ICON']]]],[[8],'COIN_ICON',[[7],[3,'COIN_ICON']]]],[[8],'RECEIVED_ICON',[[7],[3,'RECEIVED_ICON']]]],[[8],'index',[[7],[3,'index']]]],[[8],'userLogin',[[7],[3,'userLogin']]]])
Z(z[20])
Z([[2,'<'],[[7],[3,'index']],[[2,'-'],[[6],[[7],[3,'normalTaskList']],[3,'length']],[1,1]]])
Z(z[22])
Z([[7],[3,'sceneTaskModalVisible']])
Z([[7],[3,'sceneTaskAmount']])
Z([3,'closeSceneTaskModal'])
Z(z[33])
Z([3,'mine'])
Z([[7],[3,'isTabPage']])
Z([3,'guideModal'])
Z([3,'c_mtnovel_nztcclp6'])
Z([[7],[3,'settingModalVisible']])
Z([3,'setting-guide-modal-mask'])
Z([[8],'iOS',[[7],[3,'iOS']]])
Z([3,'settingGuideModal'])
Z(z[1])
Z(z[24])
Z(z[15])
Z([3,'background: #FAFAFA;border-radius: 8rpx;'])
Z([[4],[[5],[[5],[[5],[1,0]],[1,1]],[1,2]]])
Z(z[18])
Z([3,'task-container'])
Z([3,'task-info'])
Z([3,'task-info-l'])
Z([3,'task-icon'])
Z(z[48])
Z([3,'title-section'])
Z([3,'title-skeleton'])
Z([3,'sub-title-skeleton'])
Z([3,'task-btn'])
Z(z[48])
Z([[2,'&&'],[[2,'==='],[[7],[3,'index']],[1,0]],[[7],[3,'showProcess']]])
Z([3,'task-process-skeleton'])
Z([[2,'<'],[[7],[3,'index']],[1,3]])
Z(z[22])
Z(z[20])
Z([3,'task-container task-observer'])
Z([[7],[3,'index']])
Z([[7],[3,'type']])
Z(z[52])
Z(z[53])
Z(z[54])
Z([3,'task-icon-img'])
Z([[2,'||'],[[7],[3,'headImg']],[[7],[3,'DEFAULT_TASK_ICON']]])
Z(z[56])
Z([3,'title-box'])
Z(z[6])
Z([a,[[7],[3,'title']]])
Z([[2,'&&'],[[2,'!'],[[7],[3,'inStages']]],[[7],[3,'amount']]])
Z([3,'coin-icon'])
Z([3,'coin-img'])
Z([[7],[3,'COIN_ICON']])
Z([3,'task-award'])
Z([a,[[7],[3,'amount']]])
Z(z[8])
Z([a,[[7],[3,'subTitle']]])
Z([[2,'==='],[[7],[3,'status']],[1,2]])
Z([3,'onClickTaskBtn'])
Z([3,'task-btn active'])
Z([[7],[3,'jobId']])
Z(z[68])
Z([a,[[7],[3,'btnText']]])
Z([[2,'==='],[[7],[3,'status']],[1,3]])
Z(z[87])
Z([3,'task-btn finish'])
Z(z[89])
Z(z[68])
Z([a,z[91][1]])
Z([[2,'&&'],[[7],[3,'isShareTask']],[[7],[3,'userLogin']]])
Z(z[87])
Z(z[59])
Z(z[89])
Z(z[68])
Z([3,'share'])
Z([a,z[91][1]])
Z(z[87])
Z(z[59])
Z(z[89])
Z(z[68])
Z([a,z[91][1]])
Z([[7],[3,'inStages']])
Z([3,'task-process-scroll-view'])
Z([1,true])
Z([[7],[3,'scrollLeft']])
Z(z[112])
Z([1,false])
Z([3,'task-process'])
Z([a,[3,'width: '],[[7],[3,'totalLength']],[3,'rpx;padding-right: 26rpx;']])
Z([a,z[117][1],z[117][2],[3,'rpx;height: 40rpx;']])
Z([3,'process-bar'])
Z([a,z[117][1],z[117][2],[3,'rpx;']])
Z([3,'process-bar-active'])
Z([a,z[117][1],[[7],[3,'processLength']],z[120][3]])
Z([a,z[117][1],z[117][2],[3,'rpx;height: 34rpx;']])
Z([3,'stage-container'])
Z([a,z[117][1],z[117][2],[3,'rpx']])
Z([[7],[3,'steps']])
Z(z[18])
Z([[9],[[9],[[10],[[7],[3,'item']]],[[8],'COIN_ICON',[[7],[3,'COIN_ICON']]]],[[8],'RECEIVED_ICON',[[7],[3,'RECEIVED_ICON']]]])
Z([3,'taskStage'])
Z(z[129])
Z([3,'stage'])
Z([a,[3,'stage-award '],[[2,'?:'],[[7],[3,'received']],[1,'active'],[1,'']]])
Z([3,'stage-award-box'])
Z([3,'stage-award-icon'])
Z([[2,'?:'],[[7],[3,'received']],[1,'margin-right: 6rpx;'],[1,'']])
Z(z[80])
Z([[2,'?:'],[[7],[3,'received']],[[7],[3,'RECEIVED_ICON']],[[7],[3,'COIN_ICON']]])
Z([a,[3,'stage-award-amount '],z[132][2]])
Z([a,z[83][1]])
Z([a,[3,'stage-dot '],[[2,'?:'],[[2,'||'],[[7],[3,'received']],[[7],[3,'canReceive']]],[1,'active'],[1,'']]])
Z([[7],[3,'canReceive']])
Z([3,'stage-dot-can-receive'])
Z([a,[3,'stage-intro '],[[2,'?:'],[[7],[3,'canReceive']],[1,'active'],[1,'']]])
Z([a,[[7],[3,'text']]])
Z(z[44])
Z([[7],[3,'iOS']])
Z([3,'setting-guide-modal'])
Z([3,'closeSettingGuideModal'])
Z([3,'close-btn-box'])
Z([3,'close-btn'])
Z([3,'https://p0.meituan.net/travelcube/8ce3cc29854c37ca0b7c4c94a1983cb3614.png'])
Z([3,'guide-img-box'])
Z([3,'guide-img'])
Z([3,'https://p0.meituan.net/travelcube/596c6b56fb658d489646c5ec8490118545949.png'])
Z([3,'description-ios'])
Z([3,'开启提醒，需要在系统设置中打开日历权限'])
Z(z[148])
Z([3,'setting-button'])
Z([3,'setting'])
Z([3,'去开启'])
Z(z[147])
Z(z[148])
Z(z[149])
Z(z[150])
Z(z[151])
Z(z[6])
Z([3,'还需一步获得金币'])
Z([3,'description'])
Z(z[156])
Z(z[148])
Z(z[158])
Z(z[159])
Z(z[160])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_64);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_64
}
function gz$gwx_wx4550a456696a513a_65(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_65)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_65
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_65=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'withdrawModalVisible']])
Z([3,'prevent'])
Z([3,'withdraw-area-mask'])
Z([3,'withdraw-area-modal'])
Z([3,'onCloseModal'])
Z([3,'close-btn'])
Z([3,'close-btn-img'])
Z([3,'https://p1.meituan.net/travelcube/32854413d28bcea6ec5db2547e3a98521313.png'])
Z([3,'title-bar'])
Z([3,'金币提现'])
Z([3,'coin-area'])
Z([3,'coin-area-container'])
Z([3,'l'])
Z([3,'gold-coin'])
Z([3,'coin-icon'])
Z([[7],[3,'hasLogin']])
Z([3,'coin'])
Z([a,[[7],[3,'coinAmount']]])
Z([3,'hasLogin'])
Z([3,'*****'])
Z(z[15])
Z([3,'coin-money'])
Z([3,'money'])
Z([3,'padding-left: 24rpx'])
Z([a,[[7],[3,'equalMoney']]])
Z([3,'changeCash'])
Z([3,'padding-right: 24rpx'])
Z([3,'可兑换现金'])
Z([3,'onClickLogin'])
Z([3,'coin-money-login'])
Z([3,'login-tips'])
Z([3,'登录查看金币余额'])
Z([3,'right-icon'])
Z([3,'https://p1.meituan.net/travelcube/ade30c3407cbbf70ebbb86750b1a0d45743.png'])
Z([3,'r'])
Z([3,'exchange-area'])
Z([[2,'?:'],[[2,'==='],[[6],[[7],[3,'cashList']],[3,'length']],[1,0]],[1,'height: 325px;'],[1,'']])
Z([[2,'&&'],[[7],[3,'cashList']],[[2,'>'],[[6],[[7],[3,'cashList']],[3,'length']],[1,0]]])
Z([3,'exchange-title'])
Z([3,'title'])
Z([3,'选择提现金额'])
Z([3,'sub-title'])
Z([3,'icon'])
Z([3,'https://p0.meituan.net/travelcube/fef649ca0fabe54cc39f4775107468413077.png'])
Z([3,'wx-text'])
Z([3,'打款到微信实名账户'])
Z([3,'exchange-cash'])
Z([[7],[3,'cashList']])
Z([3,'index'])
Z([[9],[[10],[[7],[3,'item']]],[[8],'index',[[7],[3,'index']]]])
Z([3,'cash'])
Z([3,'empt-item'])
Z(z[51])
Z(z[51])
Z(z[38])
Z(z[39])
Z(z[40])
Z(z[41])
Z(z[42])
Z(z[43])
Z(z[44])
Z(z[45])
Z([[7],[3,'loading']])
Z([3,'loading-exchange-cash'])
Z([3,'loading'])
Z([3,'https://p1.meituan.net/travelcube/8729f99d947970219020e9f8fcd339ff5810.gif'])
Z([3,'loading-text'])
Z([3,'加载中'])
Z([[7],[3,'isTabPage']])
Z([3,'padding-bottom-placeholder'])
Z([[7],[3,'modalVisible']])
Z(z[1])
Z([3,'exchange-mask'])
Z([[2,'!'],[[7],[3,'endOfExchange']]])
Z([3,'exchange-content-modal'])
Z([3,'exchange-content'])
Z([3,'clickCloseButton'])
Z(z[5])
Z(z[6])
Z(z[7])
Z([3,'cash-out-tip'])
Z([3,'确定提现'])
Z([3,'cash-money'])
Z([a,[[6],[[7],[3,'modalData']],[3,'cashAmount']],[3,'元']])
Z([3,'吗?'])
Z([3,'exchangeAmount'])
Z([3,'opacity: 0.6'])
Z([3,'本次提现需要消耗'])
Z(z[14])
Z([3,'font-family: SFProDisplay-Medium,Roboto-Medium,PingFangSC-Medium,NotoSansHans-Medium;margin-right: 6rpx;opacity: 0.6'])
Z([a,[[6],[[7],[3,'modalData']],[3,'exchangeCount']],[3,' ']])
Z(z[86])
Z([3,'金币'])
Z([3,'exchange-money'])
Z(z[22])
Z(z[82])
Z([a,z[83][1]])
Z([3,'cash-unit'])
Z(z[83][2])
Z(z[42])
Z([3,'wx-icon'])
Z([3,'https://p1.meituan.net/travelcube/14ec745279f464fe4dac6e08073581bd1424.png'])
Z(z[50])
Z([3,'现金'])
Z([3,'onExchange'])
Z([3,'confirm-button'])
Z([3,'color: #fff'])
Z([3,'确认提现'])
Z(z[76])
Z([3,'cancel-button'])
Z([3,'暂时放弃'])
Z([[2,'==='],[[7],[3,'modalType']],[1,'success']])
Z([3,'exchange-success-modal'])
Z(z[76])
Z(z[5])
Z(z[6])
Z(z[7])
Z([3,'tip-msg'])
Z([3,'已成功提现 '])
Z([3,'tip-money'])
Z([3,'color:#FF3C47'])
Z([a,z[83][1],z[83][2]])
Z(z[85])
Z([3,'打款中，24小时内到账'])
Z([3,'tip-text-blod'])
Z(z[22])
Z([3,''])
Z(z[100])
Z([3,'https://p0.meituan.net/travelcube/79e5f3c9c3d3312b43b95e8fbe96c4876869.png'])
Z(z[42])
Z([3,'提现至微信钱包'])
Z(z[76])
Z(z[105])
Z([3,'margin-top: 5rpx'])
Z([3,'开心收下'])
Z([[2,'==='],[[7],[3,'modalType']],[1,'bindWxMt']])
Z([3,'bind-wechat-modal-mt'])
Z(z[76])
Z(z[5])
Z(z[6])
Z(z[7])
Z([3,'wechat-msg'])
Z([3,'提现需绑定'])
Z([3,'color: #07C160; margin: 0 4rpx'])
Z([3,'微信'])
Z([3,'实名账号'])
Z([[2,'==='],[[7],[3,'channel']],[1,'dp']])
Z([3,'tip-msg-dp'])
Z([3,'若显示已绑定，则须先解绑后再次重新绑定微信'])
Z(z[117])
Z([3,'请在「账户绑定管理」页中选择微信'])
Z([3,'wechat-icon'])
Z([[2,'?:'],[[2,'==='],[[7],[3,'channel']],[1,'dp']],[1,'https://p0.meituan.net/travelcube/faa56c82caceace370a4a842acb4f3f711475.png'],[1,'https://p0.meituan.net/travelcube/672a1b9837ab1105117166c010fb43ef34857.png']])
Z([3,'identity-information'])
Z([3,'确保已在 “'])
Z([3,'font-weight: 500;'])
Z([3,'微信服务-钱包-身份信息'])
Z([3,'” 中实名认证'])
Z([3,'clickBindWxButton'])
Z([3,'bind-button'])
Z(z[100])
Z([3,'https://p0.meituan.net/travelcube/2e19ddb6f36e0e135c7ceced70f6cd301883.png'])
Z([3,'绑定微信实名账号'])
Z(z[76])
Z(z[109])
Z(z[110])
Z([[2,'==='],[[7],[3,'modalType']],[1,'bindWxYx']])
Z([3,'bind-wechat-modal-yx'])
Z([3,'container'])
Z([3,'onClickCloseBindYx'])
Z([3,'close-button'])
Z([3,'https://p0.meituan.net/travelcube/f46a8e89fdf3d464f110aa995feeb312376.png'])
Z(z[39])
Z([3,'提现需使用微信实名登录'])
Z([3,'image'])
Z([3,'https://p0.meituan.net/travelcube/db6b7b93ef0e3e43587cf64b7225a27a45366.png'])
Z(z[41])
Z([3,'注：请确保已在 “微信服务-钱包-身份信息” 中实名认证'])
Z([3,'onClickRelogin'])
Z(z[105])
Z([3,'使用微信登录'])
Z([3,'exchange-error-modal exchange-content-modal'])
Z(z[76])
Z(z[5])
Z(z[6])
Z(z[7])
Z([3,'error-msg'])
Z([3,'提现异常 请稍后再试'])
Z(z[117])
Z([3,'当前提现人数较多，网络拥堵'])
Z([3,'error-icon'])
Z([3,'https://p0.meituan.net/travelcube/578cbe68511dd94cfe1b69033e8653dc79565.png'])
Z(z[76])
Z(z[105])
Z([3,'我知道了'])
Z([3,'phoneNumber'])
Z([3,'margin-bottom: 48rpx'])
Z([a,[3,'多次失败可致电客服：'],[[7],[3,'phoneNumber']]])
Z(z[50])
Z([3,'onOpenModal'])
Z([3,'exchange-cash-item cash-mv'])
Z([[7],[3,'action']])
Z([[7],[3,'disabled']])
Z([[7],[3,'index']])
Z([[7],[3,'toastMsg']])
Z([[2,'?:'],[[2,'>'],[[7],[3,'index']],[1,2]],[1,'margin-top: 48rpx;'],[1,'']])
Z([3,'cash-info'])
Z([[2,'&&'],[[2,'==='],[[7],[3,'index']],[1,0]],[[2,'==='],[[7],[3,'type']],[1,2]]])
Z([3,'employees'])
Z([3,'新人福利'])
Z(z[22])
Z(z[82])
Z([a,[[7],[3,'amount']]])
Z(z[97])
Z(z[83][2])
Z(z[42])
Z(z[100])
Z(z[101])
Z(z[50])
Z(z[103])
Z(z[202])
Z([3,'disable-btn'])
Z([3,'line-height: 48rpx;'])
Z([a,[[7],[3,'buttonName']]])
Z([3,'exchange-btn'])
Z([3,'exchange-point'])
Z([3,'font-size: 22rpx;margin-right: 4rpx'])
Z(z[92])
Z([3,'font-size: 26rpx'])
Z([a,[[7],[3,'coinCount']]])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_65);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_65
}
function gz$gwx_wx4550a456696a513a_66(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_66)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_66
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_66=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'detail-container'])
Z([3,'header'])
Z([3,'statusBar'])
Z([a,[3,'height: '],[[7],[3,'statusBarHeight']],[3,'px;']])
Z([3,'navBar'])
Z([a,z[3][1],[[7],[3,'navBarHeight']],z[3][3]])
Z([3,'goBack'])
Z([3,'navBarLeft'])
Z([3,'navBarLeftBtn'])
Z([3,'border-color: #000;'])
Z([3,'navBarTitle'])
Z([3,'navBarTitleText'])
Z([3,'color: #000;font-family: SFProDisplay-Medium,Roboto-Medium,PingFangSC-Medium,NotoSansHans-Medium; font-size: 19px; font-weight: 500; line-height: 25px;'])
Z([3,'明细 '])
Z([3,'tab'])
Z([a,[3,'top:'],[[7],[3,'totalHeight']],[3,'px']])
Z([3,'tab-title'])
Z([3,'onClickTab'])
Z([3,'tab-element'])
Z([1,1])
Z([3,'margin-left: 20rpx'])
Z([3,'tab-name'])
Z([[2,'?:'],[[2,'==='],[[7],[3,'detailType']],[1,1]],[1,'font-family: SFProDisplay-Medium,Roboto-Medium,PingFangSC-Medium,NotoSansHans-Medium;font-weight: 600;font-size: 32rpx;'],[1,'']])
Z([3,'金币记录 '])
Z([3,'tab-line'])
Z([[2,'?:'],[[2,'==='],[[7],[3,'detailType']],[1,1]],[1,''],[1,'background: transparent;']])
Z(z[17])
Z(z[18])
Z([1,2])
Z([3,'margin-right: 20rpx'])
Z(z[21])
Z([[2,'?:'],[[2,'==='],[[7],[3,'detailType']],[1,2]],[1,'font-family: SFProDisplay-Medium,Roboto-Medium,PingFangSC-Medium,NotoSansHans-Medium;font-weight: 600;font-size: 32rpx;'],[1,'']])
Z([3,'提现记录 '])
Z(z[24])
Z([[2,'?:'],[[2,'==='],[[7],[3,'detailType']],[1,2]],[1,''],[1,'background: transparent;']])
Z([3,'tab-bot-border'])
Z([[2,'&&'],[[7],[3,'recordList']],[[2,'>'],[[6],[[7],[3,'recordList']],[3,'length']],[1,0]]])
Z([[9],[[9],[[8],'recordList',[[7],[3,'recordList']]],[[8],'detailType',[[7],[3,'detailType']]]],[[8],'showLoading',[[7],[3,'showLoading']]]])
Z([3,'list'])
Z([[7],[3,'hasShownAll']])
Z([3,'no-more'])
Z([3,'no-more-line'])
Z([1,'margin: 0 24rpx; color: #000000; opacity: 0.4; font-size: 24rpx;'])
Z([3,'没有更多了 '])
Z(z[41])
Z([[7],[3,'showLoading']])
Z([3,'no-record'])
Z([3,'loading-icon'])
Z([3,'https://p1.meituan.net/travelcube/8729f99d947970219020e9f8fcd339ff5810.gif'])
Z([3,'loading-text'])
Z([3,'加载中'])
Z([[7],[3,'noData']])
Z([3,'no-data-record'])
Z([3,'no-data-image'])
Z([3,'https://p0.meituan.net/travelcube/6135f48b2226cd63d5524e44e6103b4c98910.png'])
Z([3,'no-record-text'])
Z([a,[[2,'?:'],[[2,'==='],[[7],[3,'detailType']],[1,1]],[1,'暂无金币记录'],[1,'暂无提现记录']]])
Z([[7],[3,'networkFail']])
Z([3,'network-error'])
Z([3,'network-error-msg'])
Z([3,'无法连接到网络'])
Z([3,'network-fail'])
Z([3,'请检查网络设置或稍后重试'])
Z([3,'network-error-retry'])
Z([3,'retryButton'])
Z([3,'retry'])
Z([3,'重试'])
Z([[7],[3,'failModal']])
Z([3,'prevent'])
Z([3,'fail-area-mask'])
Z([[2,'==='],[[7],[3,'failModalType']],[1,'notRealName']])
Z([3,'unregistered-content-modal'])
Z([3,'clickCloseButton'])
Z([3,'close-btn'])
Z([3,'tip-msg'])
Z([3,'您绑定的微信账号 '])
Z([3,'color:#FF3C47'])
Z([3,'未实名'])
Z([3,'unregister-bg'])
Z([3,'https://p1.meituan.net/travelcube/c3149d4c378150dbc7b30f5af1c2950a69448.png'])
Z([3,'identity-information'])
Z([3,'opacity: 0.8;'])
Z([3,'请在 “'])
Z([3,'font-weight: 500;'])
Z([3,'微信服务-钱包-身份信息'])
Z(z[81])
Z([3,'” 中完成认证'])
Z(z[72])
Z([3,'bind-button'])
Z([3,'我知道了'])
Z([[2,'==='],[[7],[3,'failModalType']],[1,'statusError']])
Z([3,'status-error-modal'])
Z(z[72])
Z(z[73])
Z([3,'status-error-msg'])
Z([3,'您的微信账户状态异常'])
Z([3,'status-error-number'])
Z([3,'请致电微信客服 95017'])
Z([3,'makeCall'])
Z([3,'status-error-phone'])
Z([3,'phone-icon'])
Z([3,'https://p0.meituan.net/travelcube/8f6b935bc60cd4b1190b751931e0b9fd1382.png'])
Z([3,'联系微信客服'])
Z([3,'exchange-error-modal'])
Z(z[72])
Z(z[73])
Z([3,'error-msg'])
Z([3,'提现异常 请稍后再试'])
Z(z[74])
Z([3,'当前提现人数较多，网络拥堵'])
Z([3,'error-icon'])
Z([3,'https://p0.meituan.net/travelcube/578cbe68511dd94cfe1b69033e8653dc79565.png'])
Z(z[72])
Z([3,'confirm-button'])
Z([3,'margin-top: 6rpx'])
Z(z[89])
Z([3,'phoneNumber'])
Z([a,[3,'多次失败可致电客服：'],[[7],[3,'phoneNumber']]])
Z(z[38])
Z([3,'detail-list'])
Z(z[36])
Z([3,'detail-item-container'])
Z([3,'record'])
Z([[7],[3,'recordList']])
Z([3,'index'])
Z(z[122])
Z([1,'border-bottom: 2rpx solid #f5f5f5'])
Z([3,'l'])
Z([3,'name'])
Z([a,[[6],[[7],[3,'record']],[3,'note']]])
Z([3,'time'])
Z([a,[[6],[[7],[3,'record']],[3,'createTime']]])
Z([[2,'==='],[[7],[3,'detailType']],[1,1]])
Z([3,'r'])
Z([1,'align-items: center;justify-content: center;flex-direction: row;'])
Z([a,[3,'r-coin-log '],[[2,'?:'],[[2,'>'],[[6],[[7],[3,'record']],[3,'amount']],[1,0]],[1,'add'],[1,'sub']]])
Z([[2,'>'],[[6],[[7],[3,'record']],[3,'amount']],[1,0]])
Z([3,'+'])
Z([a,[[6],[[7],[3,'record']],[3,'amount']]])
Z([a,[3,'r-coin-num '],z[135][2]])
Z([3,'个'])
Z([[2,'==='],[[7],[3,'detailType']],[1,2]])
Z(z[133])
Z([[2,'?:'],[[2,'==='],[[6],[[7],[3,'record']],[3,'status']],[1,3]],[1,'justify-content: center'],[1,'']])
Z([3,'r-left'])
Z([3,'exchange-money'])
Z([a,[[2,'/'],[[6],[[7],[3,'record']],[3,'amount']],[1,100]]])
Z([3,'exchange-unit'])
Z([3,'元'])
Z([[2,'==='],[[6],[[7],[3,'record']],[3,'status']],[1,2]])
Z([3,'onClickFailReason'])
Z([3,'fail-text'])
Z([[6],[[7],[3,'record']],[3,'payFailCode']])
Z([[6],[[7],[3,'record']],[3,'status']])
Z([3,'text'])
Z([3,'查看提现失败原因'])
Z([3,'icon'])
Z([3,'https://p0.meituan.net/travelcube/df1946cff05335c792b13e98510429711043.png'])
Z([[2,'||'],[[2,'==='],[[6],[[7],[3,'record']],[3,'status']],[1,1]],[[2,'==='],[[6],[[7],[3,'record']],[3,'status']],[1,0]]])
Z(z[151])
Z(z[154])
Z([3,'打款中'])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_66);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_66
}
function gz$gwx_wx4550a456696a513a_67(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_67)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_67
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_67=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'componentVisible']])
Z([3,'triggerPerformanceReport'])
Z([1,true])
Z([3,'triggerLxReport'])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_67);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_67
}
function gz$gwx_wx4550a456696a513a_68(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_68)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_68
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_68=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'componentVisible']])
Z([1,false])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_68);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_68
}
function gz$gwx_wx4550a456696a513a_69(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_69)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_69
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_69=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'historySearch'])
Z([[2,'&&'],[[7],[3,'searchHistoryList']],[[2,'>'],[[6],[[7],[3,'searchHistoryList']],[3,'length']],[1,0]]])
Z([3,'history'])
Z([3,'section-title history-section-title'])
Z([3,'历史搜索'])
Z([3,'onDelHistoryTap'])
Z([3,'del-icon-wrapper'])
Z([3,'del-icon'])
Z([3,'https://p1.meituan.net/travelcube/4e040f0bac3e7b569fc361a025d069f21492.png'])
Z([3,'history-area'])
Z([[7],[3,'searchHistoryList']])
Z([3,'index'])
Z([3,'label-container'])
Z([[6],[[7],[3,'item']],[3,'query']])
Z([3,'onLabelTap'])
Z([3,'label history-label'])
Z([[7],[3,'item']])
Z([3,'true'])
Z([3,'label-text'])
Z([a,[[6],[[7],[3,'item']],[3,'query']]])
Z([[2,'==='],[[7],[3,'labelFoldStatus']],[1,'more']])
Z([3,'clickMoreLabel'])
Z([3,'arrow-container'])
Z([3,'arrow-image'])
Z([3,'https://p0.meituan.net/travelcube/9f36f84282901a99c9a3a556a3a7cf601749.png'])
Z([[2,'==='],[[7],[3,'labelFoldStatus']],[1,'less']])
Z([3,'clickLessLabel'])
Z(z[22])
Z(z[23])
Z([3,'https://p0.meituan.net/travelcube/2e0c0fab809997f2528e8f33a87e09ff1768.png'])
Z([3,'search-home'])
Z([[9],[[8],'searchHistoryList',[[7],[3,'searchHistoryList']]],[[8],'labelFoldStatus',[[7],[3,'labelFoldStatus']]]])
Z(z[0])
Z([[7],[3,'showLoading']])
Z([3,'loading-gif-box'])
Z([3,'loading-gif'])
Z([3,'https://p1.meituan.net/travelcube/8729f99d947970219020e9f8fcd339ff5810.gif'])
Z([[2,'&&'],[[7],[3,'hotwordList']],[[2,'>'],[[6],[[7],[3,'hotwordList']],[3,'length']],[1,0]]])
Z([3,'suggest'])
Z([3,'section-title'])
Z([3,'猜你想搜'])
Z([3,'suggest-area'])
Z([[7],[3,'hotwordList']])
Z(z[11])
Z(z[12])
Z(z[13])
Z(z[14])
Z([3,'label'])
Z(z[16])
Z(z[17])
Z(z[18])
Z([a,z[19][1]])
Z([[7],[3,'showDeleteModal']])
Z([3,'clickConfirm'])
Z([3,'hideModal'])
Z([3,'delete-modal'])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'showNetworkError']],[[2,'!'],[[2,'&&'],[[7],[3,'hotwordList']],[[2,'>'],[[6],[[7],[3,'hotwordList']],[3,'length']],[1,0]]]]],[[2,'!'],[[2,'&&'],[[7],[3,'searchHistoryList']],[[2,'>'],[[6],[[7],[3,'searchHistoryList']],[3,'length']],[1,0]]]]])
Z([3,'error-section'])
Z([3,'error-img'])
Z([3,'https://p0.meituan.net/ingee/a5bd73c8ddb4b06253621f033f5aac65162522.png'])
Z([3,'error-title'])
Z([3,'无法连接到网络'])
Z([3,'error-sub-title'])
Z([3,'请检查网络设置或稍后再试'])
Z([3,'getRequestData'])
Z([3,'error-retry-btn'])
Z([3,'重试'])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_69);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_69
}
function gz$gwx_wx4550a456696a513a_70(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_70)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_70
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_70=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'nav-header'])
Z([a,[3,'height: '],[[7],[3,'navHeight']],[3,'px']])
Z([3,'status-bar'])
Z([a,z[1][1],[[7],[3,'menuTop']],[3,'px;']])
Z([3,'nav-bar'])
Z([a,z[1][1],[[7],[3,'menuHeight']],z[3][3]])
Z([3,'onNavBackIconTap'])
Z([3,'nav-bar-left'])
Z([3,'https://p0.meituan.net/travelcube/2208bdc2d52781bd9d9e0a2fff5f05b5777.png'])
Z([3,'height: 36rpx; width: 36rpx'])
Z([3,'nav-bar-search'])
Z([a,[3,'width: '],[[7],[3,'searchWidth']],[3,'rpx;']])
Z([3,'onSearchBarConfirm'])
Z([3,'nav-bar-sesrch-icon-container'])
Z([3,'searchIcon'])
Z([3,'nav-bar-search-icon'])
Z([3,'https://p1.meituan.net/travelcube/f1e58c1b64f06761b0a006244d947d4f1482.png'])
Z(z[12])
Z([3,'onSearhBarFocus'])
Z([3,'onSearhBarInput'])
Z([3,'onSearchBarTap'])
Z([3,'nav-bar-search-box placeholder-over-hidden'])
Z([3,'search'])
Z([3,'searchInput'])
Z([[7],[3,'focus']])
Z([[7],[3,'placeholder']])
Z([a,z[11][1],[[2,'-'],[[7],[3,'searchWidth']],[1,96]],[3,'rpx; opacity: '],[[2,'?:'],[[2,'||'],[[7],[3,'focus']],[[2,'!=='],[[7],[3,'pageType']],[1,'searchEdu']]],[1,0.9],[1,0.4]],[3,';']])
Z([[7],[3,'inputValue']])
Z([[7],[3,'showDelInput']])
Z([3,'onSearchBarDelete'])
Z([3,'search-del-input-container'])
Z([3,'删除输入的内容'])
Z([3,'search-del-input-icon'])
Z([3,'https://p0.meituan.net/travelcube/a65c126518fe2d88de027e6b0143e0211366.png'])
Z([[7],[3,'showSearchButtton']])
Z(z[12])
Z([3,'nav-bar-search-button'])
Z([3,'searchButton'])
Z([3,'搜索'])
Z([3,'nav-placeholder'])
Z([a,z[1][1],z[1][2],z[1][3]])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_70);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_70
}
function gz$gwx_wx4550a456696a513a_71(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_71)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_71
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_71=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'hideModal'])
Z([3,'return'])
Z([3,'background'])
Z([3,'modal-container'])
Z([3,'title'])
Z([3,'确定删除全部历史记录吗?'])
Z([3,'btn-group'])
Z(z[0])
Z([3,'btn-outline grey-btn'])
Z([3,'leave'])
Z([3,'grey-text'])
Z([3,'取消'])
Z([3,'clickConfirm'])
Z([3,'btn-outline yellow-btn'])
Z([3,'yellow-text'])
Z([3,'删除'])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_71);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_71
}
function gz$gwx_wx4550a456696a513a_72(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_72)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_72
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_72=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'sug-result-list-wrapper'])
Z([[2,'&&'],[[7],[3,'sugWordList']],[[2,'>'],[[6],[[7],[3,'sugWordList']],[3,'length']],[1,0]]])
Z([3,'sug-result-list'])
Z([[7],[3,'sugWordList']])
Z([3,'index'])
Z([a,[3,'tag'],[[7],[3,'index']]])
Z([3,'onSugItemTap'])
Z([3,'suggest-item'])
Z(z[5][2])
Z([[7],[3,'item']])
Z([3,'sug'])
Z([3,'top-row-left fill'])
Z([3,'sug-search-icon'])
Z([3,'https://p0.meituan.net/travelcube/3ab8314ceed56c09b0f45cf5cceb8402894.png'])
Z([a,[3,'sug-result-rich-text '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'item']],[3,'resultType']],[1,2]],[1,'sug-book-author'],[1,'sug-book-name']]])
Z([[6],[[7],[3,'item']],[3,'richStr']])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'resultType']],[1,2]])
Z([3,'sug-result-image-wrap'])
Z([3,'sug-result-image'])
Z([3,'28'])
Z([3,'https://p1.meituan.net/travelcube/d6839bb6ca4ba8f6ca8e6a9f64a306852980.png'])
Z([3,'48'])
Z([[7],[3,'showNoData']])
Z(z[2])
Z(z[6])
Z(z[7])
Z([[7],[3,'inputValue']])
Z([3,'init'])
Z([3,'top-row'])
Z(z[11])
Z(z[12])
Z(z[13])
Z([3,'sug-result-title shrink'])
Z([a,[3,'查找“'],[[7],[3,'inputValue']],[3,'” ']])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_72);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_72
}
function gz$gwx_wx4550a456696a513a_73(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_73)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_73
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_73=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'search-result-container'])
Z([3,'onDelInputTap'])
Z([3,'onKeyInput'])
Z([3,'onNavBackIconTap'])
Z([3,'onSearchBarConfirm'])
Z([3,'onSearchBarFocused'])
Z([3,'onSearchResultFocusTap'])
Z([[6],[[7],[3,'searchBarData']],[3,'focus']])
Z([[6],[[7],[3,'searchBarData']],[3,'inputValue']])
Z([[7],[3,'options']])
Z([3,'searchResult'])
Z(z[7])
Z([3,'refreshSearchResult'])
Z(z[8])
Z([3,'search'])
Z([[7],[3,'errorPageVisible']])
Z([3,'error-section'])
Z([a,[3,'min-height: calc( 100vh - '],[[2,'*'],[[7],[3,'navHeight']],[1,2]],[3,'px);padding-bottom: '],[[7],[3,'navHeight']],[3,'px;']])
Z([[2,'==='],[[7],[3,'pageType']],[1,'networkError']])
Z([3,'error-img'])
Z([3,'https://p0.meituan.net/ingee/a5bd73c8ddb4b06253621f033f5aac65162522.png'])
Z([3,'error-title'])
Z([3,'无法连接到网络'])
Z([3,'error-sub-title'])
Z([3,'请检查网络设置或稍后再试'])
Z([3,'onClickRetryBtn'])
Z([3,'error-retry-btn'])
Z([3,'重试'])
Z([[2,'==='],[[7],[3,'pageType']],[1,'sensitiveWord']])
Z(z[19])
Z([3,'https://p0.meituan.net/ingee/a51a72182451ffcd7c6f0527bce852ec92633.png'])
Z(z[21])
Z([3,'抱歉，未找到书籍'])
Z(z[23])
Z([3,'建议换个词试试'])
Z([[2,'==='],[[7],[3,'pageType']],[1,'noData']])
Z(z[19])
Z(z[30])
Z(z[21])
Z([a,[3,'抱歉，未找到“'],[[7],[3,'keyword']],[3,'”']])
Z([3,'onClickStoreBtn'])
Z([3,'error-jump-btn'])
Z([3,'去书城看看'])
Z([3,'result-section'])
Z([a,z[17][1],z[17][2],[3,'px);']])
Z([[7],[3,'showLoading']])
Z([3,'loading-gif-box'])
Z([3,'loading-gif'])
Z([3,'https://p1.meituan.net/travelcube/8729f99d947970219020e9f8fcd339ff5810.gif'])
Z([3,'padding-top: 36rpx;'])
Z([3,'pageIndex'])
Z([3,'pageData'])
Z([[7],[3,'pageDataList']])
Z(z[50])
Z([a,[3,'page-observer page-height-'],[[7],[3,'pageIndex']]])
Z(z[54][2])
Z([[2,'&&'],[[7],[3,'pageData']],[[2,'>'],[[6],[[7],[3,'pageData']],[3,'length']],[1,0]]])
Z([3,'cardIndex'])
Z([3,'card'])
Z([[7],[3,'pageData']])
Z(z[57])
Z([[9],[[9],[[10],[[7],[3,'card']]],[[8],'pageIndex',[[7],[3,'pageIndex']]]],[[8],'cardIndex',[[7],[3,'cardIndex']]]])
Z([3,'bookCard'])
Z([3,'placeholder'])
Z([a,[3,'height:'],[[6],[[7],[3,'pageHeightList']],[[7],[3,'pageIndex']]],[3,';']])
Z([[7],[3,'hasShowAll']])
Z([3,'has-shown-all'])
Z([3,'已经到底了 '])
Z(z[62])
Z([3,'onClickBook'])
Z([3,'book-card-container'])
Z([[7],[3,'cardIndex']])
Z(z[54][2])
Z([3,'book-cover-section'])
Z([3,'book-shadow-l'])
Z([3,'book-shadow-r'])
Z([[2,'==='],[[7],[3,'bookStatus']],[1,1]])
Z([3,'book-tag'])
Z([3,'https://p0.meituan.net/ingee/67d207734304d1a14c4f3cb1d43df9202749.png'])
Z([[2,'==='],[[7],[3,'bookStatus']],[1,2]])
Z(z[77])
Z([3,'https://p0.meituan.net/ingee/c9bb7772a7f9baff057f325db07f502a1606.png'])
Z([[2,'==='],[[7],[3,'bookStatus']],[1,3]])
Z(z[77])
Z([3,'https://p0.meituan.net/ingee/16c20ef525cb6424c0b39845a8146ce01882.png'])
Z([3,'book-cover'])
Z([[7],[3,'coverImageUrl']])
Z([3,'book-info-section'])
Z([3,'book-title-box'])
Z([3,'book-title'])
Z([[7],[3,'bookName']])
Z([[7],[3,'score']])
Z([3,'book-score'])
Z([3,'amount'])
Z([a,[[7],[3,'score']]])
Z([3,'unit'])
Z([3,'分'])
Z([3,'book-author-box'])
Z([[7],[3,'authorName']])
Z([3,'book-introduction-box'])
Z([[7],[3,'introduction']])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_73);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_73
}
function gz$gwx_wx4550a456696a513a_74(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_74)return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_74
__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_74=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'before-search-container'])
Z([3,'onDelInputTap'])
Z([3,'onKeyInput'])
Z([3,'onSearchBarConfirm'])
Z([3,'onSearchBarFocused'])
Z([[6],[[7],[3,'searchBarData']],[3,'focus']])
Z([[7],[3,'globalId']])
Z([[6],[[7],[3,'searchBarData']],[3,'inputValue']])
Z([[7],[3,'options']])
Z([3,'searchEdu'])
Z([[6],[[7],[3,'searchBarData']],[3,'placeholder']])
Z([[7],[3,'searchId']])
Z([3,'content-container'])
Z([[2,'!'],[[2,'!'],[[6],[[7],[3,'searchBarData']],[3,'inputValue']]]])
Z([3,'clickLabelItem'])
Z(z[7])
Z(z[8])
Z(z[10])
Z(z[11])
Z([[7],[3,'source']])
Z([[2,'!'],[[6],[[7],[3,'searchBarData']],[3,'inputValue']]])
Z(z[7])
Z(z[9])
Z(z[10])
Z(z[11])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_74);return __WXML_GLOBAL__.ops_cached.$gwx_wx4550a456696a513a_74
}
__WXML_GLOBAL__.ops_set.$gwx_wx4550a456696a513a=z;
__WXML_GLOBAL__.ops_init.$gwx_wx4550a456696a513a=true;
var nv_require=function(){var nnm={"m_./components/audio-player/index.wxml:formatRate":np_0,"p_./components/audio-player/moveAlbum.wxs":np_1,"p_./components/bookContent/dragScroll.wxs":np_2,"p_./components/slider/drag.wxs":np_3,"p_./components/welfare-aside/drag.wxs":np_4,"p_./pages/community/bookIntroduction/scroll.wxs":np_5,"p_./pages/community/communityHomepage/scroll.wxs":np_6,"p_./pages/reader/components/chapter-content/longPress.wxs":np_7,"p_./utils/util.dp.wxs":np_8,"p_./utils/util.wxs":np_9,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./components/audio-player/index.wxml']={};
f_['./components/audio-player/index.wxml']['formatRate'] =nv_require("m_./components/audio-player/index.wxml:formatRate");
function np_0(){var nv_module={nv_exports:{}};function nv_getRateText(nv_rate){if (nv_rate === 1){return('语速')} else {return('' + nv_rate + '倍速')}};nv_module.nv_exports = ({nv_getRateText:nv_getRateText,});return nv_module.nv_exports;}

f_['./components/audio-player/moveAlbum.wxs'] = nv_require("p_./components/audio-player/moveAlbum.wxs");
function np_1(){var nv_module={nv_exports:{}};var nv_blank = 1;return nv_module.nv_exports;}

f_['./components/bookContent/dragScroll.wxs'] = nv_require("p_./components/bookContent/dragScroll.wxs");
function np_2(){var nv_module={nv_exports:{}};var nv_quickScrollDraging = false;var nv_quickSrollTouchStartPageY = null;var nv_quickScrollStartTop = null;var nv_dragQuickTimer = null;function nv_throttle(nv_callback,nv_delay){nv_delay=undefined===nv_delay?300:nv_delay;var nv_time = 0;function nv_func(nv_arg1,nv_arg2,nv_arg3){var nv_now = Date.nv_now();if (nv_now - nv_time > nv_delay){nv_time = nv_now;nv_callback(nv_arg1,nv_arg2,nv_arg3)}};return(nv_func)};function nv_setScrollTop(nv_newVal,nv_ownerInstance,nv_jumpQuickScroll){nv_jumpQuickScroll=undefined===nv_jumpQuickScroll?false:nv_jumpQuickScroll;var nv_state = nv_ownerInstance.nv_getState();var nv_quickScrollMaxTop = nv_state.nv_quickScrollMaxTop;var nv_totalScrollTop = nv_state.nv_totalScrollTop;var nv_scrollTop = nv_state.nv_scrollTop;if (nv_scrollTop !== nv_newVal){nv_scrollTop = nv_newVal;var nv_quickScrollNode = nv_ownerInstance.nv_selectComponent('#quickScroll');if (nv_quickScrollNode && !nv_jumpQuickScroll && nv_totalScrollTop && nv_quickScrollMaxTop){var nv_quickSrollTop = (nv_newVal / nv_totalScrollTop) * nv_quickScrollMaxTop;nv_quickScrollNode.nv_setStyle(({nv_top:nv_quickSrollTop + 'px',}))}}};function nv_volumnListObserve(nv_newVal,nv_oldVal,nv_ownerInstance,nv_instance){var nv_state = nv_ownerInstance.nv_getState();var nv_totalPageHeight = 0;if (nv_newVal && nv_newVal.nv_length > 0){for(var nv_idx = 0;nv_idx < nv_newVal.nv_length;nv_idx += 1){nv_totalPageHeight += (nv_newVal[((nt_0=(nv_idx),null==nt_0?undefined:'number'=== typeof nt_0?nt_0:"nv_"+nt_0))].nv_pageHeight || 0)};var nv_scrollContainer = nv_ownerInstance.nv_selectComponent('#bookScroll');var nv_quickScrollNode = nv_instance;var nv_scrollRect = nv_scrollContainer.nv_getBoundingClientRect();var nv_quickScrollRect = nv_quickScrollNode.nv_getBoundingClientRect();nv_state.nv_totalScrollTop = nv_totalPageHeight - nv_scrollRect.nv_height;nv_state.nv_quickScrollMaxTop = nv_scrollRect.nv_height - nv_quickScrollRect.nv_height}};function nv_scrollTopObserve(nv_newVal,nv_oldVal,nv_ownerInstance){nv_setScrollTop(nv_newVal,nv_ownerInstance)};function nv_dragScrollEnd(nv_ownerInstance){nv_quickScrollDraging = false;nv_ownerInstance.nv_callMethod('quickScrollTouchEnd');if (nv_dragQuickTimer){nv_ownerInstance.nv_clearTimeout(nv_dragQuickTimer);nv_dragQuickTimer = null}};function nv_dragStart(nv_event,nv_ownerInstance){var nv_quickScrollInstance = nv_event.nv_instance;var nv_quickScrollRect = nv_quickScrollInstance.nv_getBoundingClientRect();var nv_scrollContainer = nv_ownerInstance.nv_selectComponent('#bookScroll');var nv_scrollRect = nv_scrollContainer.nv_getBoundingClientRect();nv_quickScrollDraging = true;nv_quickSrollTouchStartPageY = nv_event.nv_touches[(0)].nv_pageY;nv_quickScrollStartTop = nv_quickScrollRect.nv_top - nv_scrollRect.nv_top;nv_ownerInstance.nv_callMethod('quickScrollTouchStart')};function nv_dragMovingBase(nv_event,nv_ownerInstance){var nv_state = nv_ownerInstance.nv_getState();var nv_quickScrollMaxTop = nv_state.nv_quickScrollMaxTop;var nv_totalScrollTop = nv_state.nv_totalScrollTop;if (nv_quickScrollDraging){var nv_currentPageY = nv_event.nv_touches[(0)].nv_pageY;var nv_offset = nv_currentPageY - nv_quickSrollTouchStartPageY;var nv_newQSTop = Math.nv_max(Math.nv_min(nv_quickScrollStartTop + nv_offset,nv_quickScrollMaxTop),0);var nv_containerScrollTop = (nv_newQSTop / nv_quickScrollMaxTop) * nv_totalScrollTop;var nv_quickScrollNode = nv_ownerInstance.nv_selectComponent('#quickScroll');if (nv_quickScrollNode){nv_quickScrollNode.nv_setStyle(({nv_top:nv_newQSTop + 'px',}))};nv_setScrollTop(nv_containerScrollTop,nv_ownerInstance,true);nv_ownerInstance.nv_callMethod('setScrollTop',nv_containerScrollTop)} else {nv_dragScrollEnd(nv_ownerInstance)}};function nv_dragEnd(nv_evt,nv_ownerInstance){if (!nv_quickScrollDraging){return};var nv_timer = (function (){nv_dragScrollEnd(nv_ownerInstance)});if (nv_ownerInstance.nv_setTimeout){nv_dragQuickTimer = nv_ownerInstance.nv_setTimeout(nv_timer,150)} else {nv_dragScrollEnd(nv_ownerInstance)}};var nv_dragMoving = nv_throttle(nv_dragMovingBase,50);nv_module.nv_exports = ({nv_throttle:nv_throttle,nv_dragStart:nv_dragStart,nv_dragMoving:nv_dragMoving,nv_dragEnd:nv_dragEnd,nv_volumnListObserve:nv_volumnListObserve,nv_scrollTopObserve:nv_scrollTopObserve,});return nv_module.nv_exports;}

f_['./components/bookContent/index.wxml']={};
f_['./components/bookContent/index.wxml']['dragScroll'] =f_['./components/bookContent/dragScroll.wxs'] || nv_require("p_./components/bookContent/dragScroll.wxs");
f_['./components/bookContent/index.wxml']['dragScroll']();

f_['./components/slider/drag.wxs'] = nv_require("p_./components/slider/drag.wxs");
function np_3(){var nv_module={nv_exports:{}};var nv_sliderDraging = false;var nv_sliderTouchStartPageX = null;var nv_sliderStartLeft = null;var nv_isFirstOriginDrag = false;function nv_setProcessLeft(nv_val,nv_rectLeft,nv_ownerInstance){var nv_state = nv_ownerInstance.nv_getState();var nv_sliderNode = nv_ownerInstance.nv_selectComponent('#sliderBlock');var nv_sliderActiveNode = nv_ownerInstance.nv_selectComponent('#sliderActive');nv_state.nv_processLeft = nv_val;if (nv_sliderNode){var nv_left = nv_state.nv_useRect ? nv_rectLeft:nv_state.nv_processLeft;nv_sliderNode.nv_setStyle(({nv_left:nv_left + 'px',}))};if (nv_sliderActiveNode){nv_sliderActiveNode.nv_setStyle(({nv_width:nv_state.nv_processLeft + 'px',}))}};function nv_initSlider(nv_ownerInstance){var nv_state = nv_ownerInstance.nv_getState();var nv_sliderContainer = nv_ownerInstance.nv_selectComponent('#sliderWrapper');var nv_maxValue = nv_state.nv_maxValue;var nv_currProcess = nv_state.nv_currProcess || 0;if (nv_sliderContainer){var nv_slicderContainerRect = nv_sliderContainer.nv_getBoundingClientRect();nv_state.nv_sliderContainerWidth = nv_slicderContainerRect.nv_width || nv_state.nv_sliderContainerWidth;var nv_nowProcess = nv_state.nv_sliderContainerWidth * (nv_currProcess / nv_maxValue);nv_nowProcess = typeof nv_nowProcess === 'number' && nv_nowProcess >= 0 ? nv_nowProcess:0;var nv_rectLeft = nv_nowProcess;if (nv_state.nv_useRect){var nv_sliderBlock = nv_ownerInstance.nv_selectComponent('#sliderBlock');var nv_sliderBlockRect = nv_sliderBlock.nv_getBoundingClientRect();nv_state.nv_sliderBlockWidth = nv_sliderBlockRect.nv_width || nv_state.nv_sliderBlockWidth;var nv_halfBlockWidth = nv_state.nv_sliderBlockWidth / 2;nv_rectLeft = (nv_state.nv_sliderContainerWidth - nv_state.nv_sliderBlockWidth) * (nv_currProcess / nv_maxValue) + nv_halfBlockWidth;nv_rectLeft = typeof nv_rectLeft === 'number' && nv_rectLeft >= nv_halfBlockWidth ? nv_rectLeft:nv_halfBlockWidth};if (nv_state.nv_sliderContainerWidth){nv_setProcessLeft(nv_nowProcess,nv_rectLeft,nv_ownerInstance)}}};function nv_calcProcessByEvent(nv_event,nv_ownerInstance){if (nv_event.nv_touches && nv_event.nv_touches.nv_length > 0){var nv_state = nv_ownerInstance.nv_getState();var nv_maxValue = nv_state.nv_maxValue;var nv_sliderContainerWidth = nv_state.nv_sliderContainerWidth;var nv_currentPageX = nv_event.nv_touches[(0)].nv_pageX;var nv_offset = nv_currentPageX - nv_sliderTouchStartPageX;var nv_newBlockLeft = Math.nv_max(Math.nv_min(nv_sliderStartLeft + nv_offset,nv_sliderContainerWidth),0);var nv_nowProcess = Math.nv_round((nv_newBlockLeft / nv_sliderContainerWidth) * nv_maxValue);var nv_newRectLeft = nv_nowProcess;if (nv_state.nv_useRect){var nv_sliderBlockWidth = nv_state.nv_sliderBlockWidth;var nv_halfBlockWidth = nv_sliderBlockWidth / 2;nv_newRectLeft = (nv_sliderContainerWidth - nv_sliderBlockWidth) * (nv_nowProcess / nv_maxValue) + nv_halfBlockWidth};return({nv_newBlockLeft , nv_nowProcess , nv_newRectLeft})};return(null)};function nv_maxObserve(nv_newVal,nv_oldVal,nv_ownerInstance){var nv_state = nv_ownerInstance.nv_getState();nv_state.nv_maxValue = nv_newVal;nv_initSlider(nv_ownerInstance)};function nv_useRectObserve(nv_newVal,nv_oldVal,nv_ownerInstance){var nv_state = nv_ownerInstance.nv_getState();nv_state.nv_useRect = nv_newVal};function nv_disableDragObserve(nv_newVal,nv_oldVal,nv_ownerInstance){var nv_state = nv_ownerInstance.nv_getState();nv_state.nv_disableDrag = nv_newVal};function nv_processObserve(nv_newVal,nv_oldVal,nv_ownerInstance){var nv_state = nv_ownerInstance.nv_getState();if (!nv_state.nv_maxValue){return};nv_state.nv_currProcess = Math.nv_min(nv_newVal,nv_state.nv_maxValue);nv_initSlider(nv_ownerInstance)};function nv_originDataObserve(nv_newVal,nv_oldVal,nv_ownerInstance){var nv_state = nv_ownerInstance.nv_getState();nv_state.nv_originData = nv_newVal};function nv_dragStart(nv_event,nv_ownerInstance){var nv_nowProcess;var nv_state = nv_ownerInstance.nv_getState();var nv_sliderContainerWidth = nv_state.nv_sliderContainerWidth;var nv_maxValue = nv_state.nv_maxValue;if (nv_state.nv_disableDrag){nv_sliderDraging = false;return};if (!nv_sliderContainerWidth){var nv_sliderContainer = nv_ownerInstance.nv_selectComponent('#sliderWrapper');var nv_sliderContainerRect = nv_sliderContainer.nv_getBoundingClientRect();nv_state.nv_sliderContainerWidth = nv_sliderContainerRect.nv_width;nv_sliderContainerWidth = nv_sliderContainerRect.nv_width};nv_sliderDraging = true;nv_sliderTouchStartPageX = nv_event.nv_touches[(0)].nv_pageX;nv_sliderStartLeft = nv_state.nv_processLeft || 0;nv_nowProcess = Math.nv_round((nv_sliderStartLeft / nv_sliderContainerWidth) * nv_maxValue);if (!nv_state.nv_originData.nv_show){nv_ownerInstance.nv_callMethod('sliderShowOriginPoint',({nv_pointLeft:nv_sliderStartLeft,nv_startProcessValue:nv_nowProcess,}))};nv_isFirstOriginDrag = !nv_state.nv_originData.nv_show};function nv_dragMoving(nv_event,nv_ownerInstance){var nv_inhaleOriginPoint = false;if (nv_sliderDraging){var nv_obj = nv_calcProcessByEvent(nv_event,nv_ownerInstance);var nv_state = nv_ownerInstance.nv_getState();var nv_originData = nv_state.nv_originData;var nv_processLeft = nv_state.nv_processLeft || 0;var nv_sliderContainerWidth = nv_state.nv_sliderContainerWidth;var nv_sliderNode = nv_ownerInstance.nv_selectComponent('#sliderBlock');var nv_maxValue = nv_state.nv_maxValue;if (nv_obj){var nv_inhaleOffset = nv_sliderContainerWidth * 0.02;if (nv_originData.nv_show && !nv_isFirstOriginDrag && nv_obj.nv_newBlockLeft >= nv_originData.nv_left - nv_inhaleOffset && nv_obj.nv_newBlockLeft <= nv_originData.nv_left + nv_inhaleOffset){if (nv_processLeft === nv_originData.nv_left){return};nv_obj.nv_newBlockLeft = nv_originData.nv_left;nv_obj.nv_nowProcess = Math.nv_round((nv_obj.nv_newBlockLeft / nv_sliderContainerWidth) * nv_maxValue);nv_inhaleOriginPoint = true};if (nv_sliderNode){nv_setProcessLeft(nv_obj.nv_newBlockLeft,nv_obj.nv_newRectLeft,nv_ownerInstance)};nv_ownerInstance.nv_callMethod('sliderChanging',({nv_value:nv_obj.nv_nowProcess,nv_inhaleOriginPoint:nv_inhaleOriginPoint,}))}}};function nv_dragEnd(nv_event,nv_ownerInstance){if (nv_sliderDraging){var nv_state = nv_ownerInstance.nv_getState();var nv_sliderContainerWidth = nv_state.nv_sliderContainerWidth;var nv_originData = nv_state.nv_originData;var nv_processLeft = nv_state.nv_processLeft || 0;var nv_maxValue = nv_state.nv_maxValue;var nv_nowProcess = Math.nv_round((nv_processLeft / nv_sliderContainerWidth) * nv_maxValue);var nv_inhaleOriginPoint = nv_originData.nv_show && !nv_isFirstOriginDrag && nv_originData.nv_left === nv_processLeft;nv_sliderDraging = false;nv_ownerInstance.nv_callMethod('sliderChange',({nv_value:nv_nowProcess,nv_inhaleOriginPoint:nv_inhaleOriginPoint,}))}};nv_module.nv_exports = ({nv_dragStart:nv_dragStart,nv_dragMoving:nv_dragMoving,nv_dragEnd:nv_dragEnd,nv_processObserve:nv_processObserve,nv_maxObserve:nv_maxObserve,nv_originDataObserve:nv_originDataObserve,nv_useRectObserve:nv_useRectObserve,nv_disableDragObserve:nv_disableDragObserve,});return nv_module.nv_exports;}

f_['./components/slider/index.wxml']={};
f_['./components/slider/index.wxml']['drag'] =f_['./components/slider/drag.wxs'] || nv_require("p_./components/slider/drag.wxs");
f_['./components/slider/index.wxml']['drag']();

f_['./components/welfare-aside/drag.wxs'] = nv_require("p_./components/welfare-aside/drag.wxs");
function np_4(){var nv_module={nv_exports:{}};var nv_dragMoveLeftMin = null;var nv_dragMoveLeftMax = null;var nv_dragMoveTopMin = null;var nv_dragMoveTopMax = null;var nv_dragEndLeftMin = null;var nv_dragEndLeftMax = null;var nv_dragEndTopMin = null;var nv_dragEndTopMax = null;var nv_middleWidth = null;var nv_firstTouchPosition = ({nv_x:null,nv_y:null,});var nv_nodePosition = ({nv_left:null,nv_top:null,});function nv_safePositionObserver(nv_newVal){if (nv_newVal){nv_dragMoveLeftMin = nv_newVal.nv_dragMoveLeftMin;nv_dragMoveLeftMax = nv_newVal.nv_dragMoveLeftMax;nv_dragMoveTopMin = nv_newVal.nv_dragMoveTopMin;nv_dragMoveTopMax = nv_newVal.nv_dragMoveTopMax;nv_dragEndLeftMin = nv_newVal.nv_dragEndLeftMin;nv_dragEndLeftMax = nv_newVal.nv_dragEndLeftMax;nv_dragEndTopMin = nv_newVal.nv_dragEndTopMin;nv_dragEndTopMax = nv_newVal.nv_dragEndTopMax;nv_middleWidth = nv_newVal.nv_middleWidth}};function nv_dragStart(nv_event,nv_ownerInstance){var nv_albumNode = nv_ownerInstance.nv_selectComponent('#asideContainer');if (nv_albumNode){var nv_rect = nv_albumNode.nv_getBoundingClientRect();nv_nodePosition.nv_left = nv_rect.nv_left;nv_nodePosition.nv_top = nv_rect.nv_top;var nv_touchItem = nv_event.nv_touches[(0)] || ({});nv_firstTouchPosition.nv_x = nv_touchItem.nv_clientX;nv_firstTouchPosition.nv_y = nv_touchItem.nv_clientY}};function nv_dragMoving(nv_event,nv_ownerInstance){var nv_albumNode = nv_ownerInstance.nv_selectComponent('#asideContainer');if (nv_albumNode){var nv_touchItem = nv_event.nv_touches[(0)] || ({});var nv_currentX = nv_touchItem.nv_clientX;var nv_currentY = nv_touchItem.nv_clientY;var nv_newLeft = nv_currentX - nv_firstTouchPosition.nv_x + nv_nodePosition.nv_left;var nv_newTop = nv_currentY - nv_firstTouchPosition.nv_y + nv_nodePosition.nv_top;if (nv_newLeft >= nv_dragMoveLeftMin && nv_newLeft <= nv_dragMoveLeftMax && nv_newTop >= nv_dragMoveTopMin && nv_newTop <= nv_dragMoveTopMax){nv_albumNode.nv_setStyle(({nv_top:nv_newTop + 'px',nv_left:nv_newLeft + 'px',}))}}};function nv_dragEnd(nv_event,nv_ownerInstance){var nv_albumNode = nv_ownerInstance.nv_selectComponent('#asideContainer');if (nv_albumNode){var nv_touchItem = nv_event.nv_changedTouches[(0)] || ({});var nv_currentX = nv_touchItem.nv_clientX;var nv_currentY = nv_touchItem.nv_clientY;var nv_newLeft = nv_currentX - nv_firstTouchPosition.nv_x + nv_nodePosition.nv_left;var nv_newTop = nv_currentY - nv_firstTouchPosition.nv_y + nv_nodePosition.nv_top;if (nv_newLeft <= nv_middleWidth){nv_newLeft = nv_dragEndLeftMin} else {nv_newLeft = nv_dragEndLeftMax};if (nv_newTop < nv_dragEndTopMin){nv_newTop = nv_dragEndTopMin} else if (nv_newTop > nv_dragEndTopMax){nv_newTop = nv_dragEndTopMax};nv_albumNode.nv_setStyle(({nv_top:nv_newTop + 'px',nv_left:nv_newLeft + 'px',}));nv_ownerInstance.nv_callMethod('updateGlobalAsidePosition',({nv_top:nv_newTop + 'px',nv_left:nv_newLeft + 'px',nv_userDraged:true,}))}};nv_module.nv_exports = ({nv_dragStart:nv_dragStart,nv_dragMoving:nv_dragMoving,nv_dragEnd:nv_dragEnd,nv_safePositionObserver:nv_safePositionObserver,});return nv_module.nv_exports;}

f_['./components/welfare-aside/index.wxml']={};
f_['./components/welfare-aside/index.wxml']['dragModule'] =f_['./components/welfare-aside/drag.wxs'] || nv_require("p_./components/welfare-aside/drag.wxs");
f_['./components/welfare-aside/index.wxml']['dragModule']();

f_['./pages/bookHistory/index.wxml']={};
f_['./pages/bookHistory/index.wxml']['tool'] =f_['./utils/util.wxs'] || nv_require("p_./utils/util.wxs");
f_['./pages/bookHistory/index.wxml']['tool']();

f_['./pages/bookShelf/index.wxml']={};
f_['./pages/bookShelf/index.wxml']['tool'] =f_['./utils/util.wxs'] || nv_require("p_./utils/util.wxs");
f_['./pages/bookShelf/index.wxml']['tool']();

f_['./pages/community/bookIntroduction/scroll.wxs'] = nv_require("p_./pages/community/bookIntroduction/scroll.wxs");
function np_5(){var nv_module={nv_exports:{}};nv_module.nv_exports = ({});return nv_module.nv_exports;}

f_['./pages/community/communityHomepage/scroll.wxs'] = nv_require("p_./pages/community/communityHomepage/scroll.wxs");
function np_6(){var nv_module={nv_exports:{}};nv_module.nv_exports = ({});return nv_module.nv_exports;}

f_['./pages/reader/components/chapter-content/longPress.wxs'] = nv_require("p_./pages/reader/components/chapter-content/longPress.wxs");
function np_7(){var nv_module={nv_exports:{}};nv_module.nv_exports = ({});return nv_module.nv_exports;}

f_['./utils/util.dp.wxs'] = nv_require("p_./utils/util.dp.wxs");
function np_8(){var nv_module={nv_exports:{}};function nv_indexOf(nv_array,nv_value){return(nv_array.nv_indexOf(nv_value))};nv_module.nv_exports.nv_indexOf = nv_indexOf;return nv_module.nv_exports;}

f_['./utils/util.wxs'] = nv_require("p_./utils/util.wxs");
function np_9(){var nv_module={nv_exports:{}};function nv_indexOf(nv_array,nv_value){return(nv_array.nv_indexOf(nv_value))};nv_module.nv_exports.nv_indexOf = nv_indexOf;return nv_module.nv_exports;}

var x=['./components/addToShelfModal/index.wxml','./components/app-subscribe/index.wxml','./components/audio-player/components/audio-content/index.wxml','./components/audio-player/components/playbackRateSelector/index.wxml','./components/audio-player/index.wxml','./components/book-comment-textarea/index.wxml','./components/book-end-recommend/index.wxml','./components/bookContent/index.wxml','./components/bookstoreLeaveModal/index.wxml','./components/cash-task-card/index.wxml','./components/chapter-end-recommend/index.wxml','./components/coupon-guide/index.wxml','./components/coupon-modal/index.wxml','./components/coupon-task/index.wxml','./components/delete-btn/index.wxml','./components/drawer/index.wxml','./components/enterGuideModal/index.wxml','./components/highScoreCard/index.wxml','./components/hookModal/index.wxml','./components/index-add-favorite-btn/index.wxml','./components/index-search-bar/index.wxml','./components/listen-task-capsule/index.wxml','./components/listenCard/index.wxml','./components/login-reminder/index.wxml','./components/modal/index.wxml','./components/newUserWelfareModal/index.wxml','./components/nodata/index.wxml','./components/notValidBook/index.wxml','./components/novel-tab-bar/index.wxml','./components/public/book-feed/index.wxml','./components/public/novel-mine/index.wxml','./components/public/recommend-for-entertainment/index.wxml','./components/public/recommend-list-book-comp/index.wxml','./components/rank-list-book/index.wxml','./components/rank-list/index.wxml','./components/reader-config/index.wxml','./components/readerLeaveModal/index.wxml','./components/reading-area/index.wxml','./components/readingBanner/index.wxml','./components/recommend-list-book/index.wxml','./components/scene-task-modal/index.wxml','./components/select-taste/index.wxml','./components/slider/index.wxml','./components/stopNewUserBackModal/index.wxml','./components/task-capsule/index.wxml','./components/task-of-coin/index.wxml','./components/taskWelfareLimit/index.wxml','./components/updatePushModal/index.wxml','./components/welfare-aside/index.wxml','./custom-tab-bar/index.wxml','./pages/bookHighScore/index.wxml','./pages/bookHistory/index.wxml','./pages/bookShelf/index.wxml','./pages/changeTaste/index.wxml','./pages/index/index.wxml','./pages/inform/index.wxml','./pages/reader/components/audio-listen/index.wxml','./pages/reader/components/audio-volume/index.wxml','./pages/reader/components/bottom-task-modal/index.wxml','./pages/reader/components/cover-book-comment/index.wxml','./pages/reader/index.wxml','./pages/welfareArea/components/base/index.wxml','./pages/welfareArea/components/signArea/index.wxml','./pages/welfareArea/components/taskArea/index.wxml','./pages/welfareArea/components/withdrawArea/index.wxml','./pages/welfareArea/detail/index.wxml','./pages/welfareArea/index/index.wxml','./pages/welfareArea/lite/index.wxml','./search/components/before-search/index.wxml','./search/components/search-bar/index.wxml','./search/components/searchHistoryDeleteModal/index.wxml','./search/components/sug-list/index.wxml','./search/pages/search/index.wxml','./search/pages/searchEdu/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_1()
var oB=_mz(z,'view',['catchtap',0,'class',1],[],e,s,gg)
var xC=_mz(z,'view',['catchtap',2,'class',1],[],e,s,gg)
var oD=_mz(z,'image',['catchtap',4,'class',1,'src',2],[],e,s,gg)
_(xC,oD)
var fE=_n('view')
_rz(z,fE,'class',7,e,s,gg)
var cF=_oz(z,8,e,s,gg)
_(fE,cF)
_(xC,fE)
var hG=_n('view')
_rz(z,hG,'class',9,e,s,gg)
var oH=_oz(z,10,e,s,gg)
_(hG,oH)
_(xC,hG)
var cI=_n('view')
_rz(z,cI,'class',11,e,s,gg)
var oJ=_mz(z,'view',['catchtap',12,'class',1,'data-btn-name',2],[],e,s,gg)
var lK=_oz(z,15,e,s,gg)
_(oJ,lK)
_(cI,oJ)
var aL=_mz(z,'view',['catchtap',16,'class',1],[],e,s,gg)
var tM=_oz(z,18,e,s,gg)
_(aL,tM)
_(cI,aL)
_(xC,cI)
_(oB,xC)
_(r,oB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
var m1=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_2()
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
var m2=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_3()
var oP=_n('view')
_rz(z,oP,'class',0,e,s,gg)
var xQ=_mz(z,'scroll-view',['class',1,'scrollY',1,'scrollTop',2],[],e,s,gg)
var oR=_v()
_(xQ,oR)
var fS=function(hU,cT,oV,gg){
var oX=_mz(z,'view',['class',6,'id',1],[],hU,cT,gg)
var lY=_v()
_(oX,lY)
if(_oz(z,8,hU,cT,gg)){lY.wxVkey=1
var aZ=_v()
_(lY,aZ)
var t1=function(b3,e2,o4,gg){
var o6=_mz(z,'view',['bindtap',13,'class',1,'data-chapter-id',2,'data-enable-listen',3],[],b3,e2,gg)
var f7=_n('view')
_rz(z,f7,'class',17,b3,e2,gg)
var h9=_n('view')
_rz(z,h9,'class',18,b3,e2,gg)
var o0=_oz(z,19,b3,e2,gg)
_(h9,o0)
_(f7,h9)
var c8=_v()
_(f7,c8)
if(_oz(z,20,b3,e2,gg)){c8.wxVkey=1
var cAB=_n('view')
_rz(z,cAB,'class',21,b3,e2,gg)
var oBB=_v()
_(cAB,oBB)
if(_oz(z,22,b3,e2,gg)){oBB.wxVkey=1
var lCB=_mz(z,'image',['class',23,'src',1],[],b3,e2,gg)
_(oBB,lCB)
}
else{oBB.wxVkey=2
var aDB=_mz(z,'image',['class',25,'src',1],[],b3,e2,gg)
_(oBB,aDB)
}
oBB.wxXCkey=1
_(c8,cAB)
}
c8.wxXCkey=1
_(o6,f7)
var tEB=_n('view')
_rz(z,tEB,'class',27,b3,e2,gg)
var eFB=_v()
_(tEB,eFB)
if(_oz(z,28,b3,e2,gg)){eFB.wxVkey=1
var bGB=_n('view')
_rz(z,bGB,'class',29,b3,e2,gg)
var oHB=_oz(z,30,b3,e2,gg)
_(bGB,oHB)
_(eFB,bGB)
}
eFB.wxXCkey=1
_(o6,tEB)
_(o4,o6)
return o4
}
aZ.wxXCkey=2
_2z(z,11,t1,hU,cT,gg,aZ,'chapInfo','chunkIndex','chunkIndex')
}
else{lY.wxVkey=2
var xIB=_n('view')
_rz(z,xIB,'style',31,hU,cT,gg)
_(lY,xIB)
}
lY.wxXCkey=1
_(oV,oX)
return oV
}
oR.wxXCkey=2
_2z(z,4,fS,e,s,gg,oR,'item','index','index')
_(oP,xQ)
_(r,oP)
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[3]]={}
var m3=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_4()
var fKB=_mz(z,'view',['catchtap',0,'class',1],[],e,s,gg)
var cLB=_n('view')
_rz(z,cLB,'class',2,e,s,gg)
var hMB=_n('text')
var oNB=_oz(z,3,e,s,gg)
_(hMB,oNB)
_(cLB,hMB)
var cOB=_mz(z,'image',['catchtap',4,'src',1],[],e,s,gg)
_(cLB,cOB)
_(fKB,cLB)
var oPB=_n('view')
_rz(z,oPB,'class',6,e,s,gg)
var lQB=_v()
_(oPB,lQB)
var aRB=function(eTB,tSB,bUB,gg){
var xWB=_mz(z,'view',['catchtap',9,'class',1,'id',2],[],eTB,tSB,gg)
var fYB=_n('text')
_rz(z,fYB,'class',12,eTB,tSB,gg)
var cZB=_oz(z,13,eTB,tSB,gg)
_(fYB,cZB)
_(xWB,fYB)
var oXB=_v()
_(xWB,oXB)
if(_oz(z,14,eTB,tSB,gg)){oXB.wxVkey=1
var h1B=_n('image')
_rz(z,h1B,'src',15,eTB,tSB,gg)
_(oXB,h1B)
}
oXB.wxXCkey=1
_(bUB,xWB)
return bUB
}
lQB.wxXCkey=2
_2z(z,7,aRB,e,s,gg,lQB,'item','index','index')
_(fKB,oPB)
_(r,fKB)
return r
}
e_[x[3]]={f:m3,j:[],i:[],ti:[],ic:[]}
d_[x[4]]={}
var m4=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_5()
var c3B=_n('view')
_rz(z,c3B,'hidden',0,e,s,gg)
var o4B=_v()
_(c3B,o4B)
if(_oz(z,1,e,s,gg)){o4B.wxVkey=1
var l5B=_v()
_(o4B,l5B)
if(_oz(z,2,e,s,gg)){l5B.wxVkey=1
var a6B=_n('view')
_rz(z,a6B,'class',3,e,s,gg)
var t7B=_mz(z,'view',['bindtap',4,'class',1,'style',2],[],e,s,gg)
var e8B=_v()
_(t7B,e8B)
if(_oz(z,7,e,s,gg)){e8B.wxVkey=1
var b9B=_mz(z,'view',['bindtap',8,'class',1,'style',2],[],e,s,gg)
_(e8B,b9B)
}
e8B.wxXCkey=1
_(a6B,t7B)
_(l5B,a6B)
}
else{l5B.wxVkey=2
var o0B=_n('view')
_rz(z,o0B,'class',11,e,s,gg)
var xAC=_mz(z,'view',['class',12,'style',1],[],e,s,gg)
var oBC=_mz(z,'image',['bindtap',14,'class',1,'src',2],[],e,s,gg)
_(xAC,oBC)
var fCC=_mz(z,'image',['bindtap',17,'class',1,'data-name',2,'src',3],[],e,s,gg)
_(xAC,fCC)
var cDC=_mz(z,'image',['bindtap',21,'class',1,'src',2],[],e,s,gg)
_(xAC,cDC)
_(o0B,xAC)
_(l5B,o0B)
}
l5B.wxXCkey=1
}
var hEC=_n('view')
_rz(z,hEC,'class',24,e,s,gg)
var oFC=_n('view')
_rz(z,oFC,'style',25,e,s,gg)
_(hEC,oFC)
var cGC=_n('view')
_rz(z,cGC,'class',26,e,s,gg)
var lIC=_n('view')
_rz(z,lIC,'class',27,e,s,gg)
var aJC=_mz(z,'image',['bindtap',28,'class',1,'data-name',2,'src',3],[],e,s,gg)
_(lIC,aJC)
_(cGC,lIC)
var oHC=_v()
_(cGC,oHC)
if(_oz(z,32,e,s,gg)){oHC.wxVkey=1
var tKC=_n('view')
_rz(z,tKC,'class',33,e,s,gg)
var eLC=_mz(z,'listenTaskCapsule',['bookId',34,'playStatus',1],[],e,s,gg)
_(tKC,eLC)
_(oHC,tKC)
}
oHC.wxXCkey=1
oHC.wxXCkey=3
_(hEC,cGC)
var bMC=_n('view')
_rz(z,bMC,'class',36,e,s,gg)
var oNC=_n('view')
_rz(z,oNC,'class',37,e,s,gg)
var xOC=_mz(z,'image',['bindtap',38,'class',1,'data-name',2,'src',3],[],e,s,gg)
_(oNC,xOC)
var oPC=_mz(z,'view',['bindtap',42,'class',1,'data-name',2],[],e,s,gg)
var fQC=_oz(z,45,e,s,gg)
_(oPC,fQC)
_(oNC,oPC)
var cRC=_mz(z,'view',['bindtap',46,'class',1,'data-name',2],[],e,s,gg)
var hSC=_oz(z,49,e,s,gg)
_(cRC,hSC)
_(oNC,cRC)
_(bMC,oNC)
var oTC=_n('view')
_rz(z,oTC,'class',50,e,s,gg)
var cUC=_mz(z,'view',['bindtap',51,'class',1,'data-name',2],[],e,s,gg)
var oVC=_mz(z,'image',['class',54,'src',1],[],e,s,gg)
_(cUC,oVC)
var lWC=_n('view')
_rz(z,lWC,'class',56,e,s,gg)
var aXC=_oz(z,57,e,s,gg)
_(lWC,aXC)
_(cUC,lWC)
_(oTC,cUC)
var tYC=_mz(z,'view',['bindtap',58,'class',1],[],e,s,gg)
var eZC=_mz(z,'image',['class',60,'src',1],[],e,s,gg)
_(tYC,eZC)
var b1C=_n('view')
_rz(z,b1C,'class',62,e,s,gg)
var o2C=_oz(z,63,e,s,gg)
_(b1C,o2C)
_(tYC,b1C)
_(oTC,tYC)
var x3C=_mz(z,'view',['bindtap',64,'class',1],[],e,s,gg)
var o4C=_mz(z,'image',['class',66,'src',1],[],e,s,gg)
_(x3C,o4C)
var f5C=_n('view')
_rz(z,f5C,'class',68,e,s,gg)
var c6C=_oz(z,69,e,s,gg)
_(f5C,c6C)
_(x3C,f5C)
_(oTC,x3C)
var h7C=_mz(z,'view',['bindtap',70,'class',1],[],e,s,gg)
var o8C=_mz(z,'image',['class',72,'src',1],[],e,s,gg)
_(h7C,o8C)
var c9C=_n('view')
_rz(z,c9C,'class',74,e,s,gg)
var o0C=_oz(z,75,e,s,gg)
_(c9C,o0C)
_(h7C,c9C)
_(oTC,h7C)
_(bMC,oTC)
var lAD=_n('view')
_rz(z,lAD,'class',76,e,s,gg)
var aBD=_n('view')
_rz(z,aBD,'class',77,e,s,gg)
_(lAD,aBD)
var tCD=_mz(z,'mtSlider',['activeColor',78,'backgroundColor',1,'bindchange',2,'bindchanging',3,'blockColor',4,'class',5,'highlightActive',6,'id',7,'max',8,'rectHeight',9,'rectRadius',10,'rectText',11,'rectWidth',12,'showOriginPoint',13,'sliderLineHeight',14,'sliderLineRadius',15,'useRect',16,'value',17],[],e,s,gg)
_(lAD,tCD)
_(bMC,lAD)
var eDD=_n('view')
_rz(z,eDD,'class',96,e,s,gg)
var bED=_n('view')
_rz(z,bED,'class',97,e,s,gg)
var oFD=_mz(z,'image',['bindtap',98,'class',1,'src',2],[],e,s,gg)
_(bED,oFD)
var xGD=_mz(z,'image',['bindtap',101,'class',1,'src',2],[],e,s,gg)
_(bED,xGD)
var oHD=_mz(z,'image',['bindtap',104,'class',1,'data-name',2,'src',3],[],e,s,gg)
_(bED,oHD)
var fID=_mz(z,'image',['bindtap',108,'class',1,'src',2],[],e,s,gg)
_(bED,fID)
var cJD=_mz(z,'image',['bindtap',111,'class',1,'src',2],[],e,s,gg)
_(bED,cJD)
_(eDD,bED)
_(bMC,eDD)
_(hEC,bMC)
var hKD=_mz(z,'view',['catchtap',114,'class',1],[],e,s,gg)
_(hEC,hKD)
var oLD=_n('view')
_rz(z,oLD,'class',116,e,s,gg)
var cMD=_n('view')
_rz(z,cMD,'class',117,e,s,gg)
var oND=_oz(z,118,e,s,gg)
_(cMD,oND)
_(oLD,cMD)
var lOD=_n('view')
_rz(z,lOD,'class',119,e,s,gg)
var aPD=_n('view')
_rz(z,aPD,'class',120,e,s,gg)
var tQD=_n('text')
_rz(z,tQD,'class',121,e,s,gg)
var eRD=_oz(z,122,e,s,gg)
_(tQD,eRD)
_(aPD,tQD)
var bSD=_n('text')
_rz(z,bSD,'class',123,e,s,gg)
var oTD=_oz(z,124,e,s,gg)
_(bSD,oTD)
_(aPD,bSD)
_(lOD,aPD)
var xUD=_mz(z,'view',['bindtap',125,'class',1],[],e,s,gg)
var oVD=_mz(z,'image',['class',127,'src',1],[],e,s,gg)
_(xUD,oVD)
var fWD=_n('text')
_rz(z,fWD,'class',129,e,s,gg)
var cXD=_oz(z,130,e,s,gg)
_(fWD,cXD)
_(xUD,fWD)
_(lOD,xUD)
_(oLD,lOD)
var hYD=_mz(z,'audio-content',['allChapterList',131,'bind:tapChapterAudio',1,'currentAudioChapterId',2,'playStatus',3,'showContent',4,'stepPercent',5,'targetOrder',6,'useShortHeight',7,'windowHeight',8],[],e,s,gg)
_(oLD,hYD)
var oZD=_mz(z,'view',['bindtap',140,'class',1],[],e,s,gg)
var c1D=_n('view')
_rz(z,c1D,'class',142,e,s,gg)
var o2D=_oz(z,143,e,s,gg)
_(c1D,o2D)
_(oZD,c1D)
_(oLD,oZD)
_(hEC,oLD)
var l3D=_mz(z,'view',['catchtap',144,'class',1],[],e,s,gg)
_(hEC,l3D)
var a4D=_n('view')
_rz(z,a4D,'class',146,e,s,gg)
var t5D=_mz(z,'playbackRateSelector',['bind:changePlaybackRate',147,'bind:closePlaybackRateSetting',1,'playbackRate',2],[],e,s,gg)
_(a4D,t5D)
_(hEC,a4D)
_(c3B,hEC)
o4B.wxXCkey=1
_(r,c3B)
return r
}
e_[x[4]]={f:m4,j:[],i:[],ti:[],ic:[]}
d_[x[5]]={}
var m5=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_6()
return r
}
e_[x[5]]={f:m5,j:[],i:[],ti:[],ic:[]}
d_[x[6]]={}
var m6=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_7()
return r
}
e_[x[6]]={f:m6,j:[],i:[],ti:[],ic:[]}
d_[x[7]]={}
var m7=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_8()
var x9D=_mz(z,'view',['bindtap',0,'bindtouchcancel',1,'bindtouchend',1,'bindtouchmove',2,'class',3,'hidden',4],[],e,s,gg)
var o0D=_mz(z,'view',['catchtap',6,'class',1,'style',2],[],e,s,gg)
var fAE=_mz(z,'view',['bindtap',9,'class',1],[],e,s,gg)
_(o0D,fAE)
var cBE=_n('view')
_rz(z,cBE,'class',11,e,s,gg)
var hCE=_mz(z,'view',['catchtap',12,'class',1],[],e,s,gg)
var oDE=_n('view')
var cEE=_mz(z,'image',['class',14,'src',1],[],e,s,gg)
_(oDE,cEE)
_(hCE,oDE)
var oFE=_n('view')
_rz(z,oFE,'class',16,e,s,gg)
var lGE=_mz(z,'view',['class',17,'style',1],[],e,s,gg)
var aHE=_oz(z,19,e,s,gg)
_(lGE,aHE)
_(oFE,lGE)
var tIE=_mz(z,'view',['class',20,'style',1],[],e,s,gg)
var eJE=_oz(z,22,e,s,gg)
_(tIE,eJE)
_(oFE,tIE)
_(hCE,oFE)
_(cBE,hCE)
var bKE=_n('view')
_rz(z,bKE,'class',23,e,s,gg)
var oLE=_mz(z,'view',['class',24,'style',1],[],e,s,gg)
var xME=_oz(z,26,e,s,gg)
_(oLE,xME)
_(bKE,oLE)
var oNE=_mz(z,'view',['catchtap',27,'class',1,'style',2],[],e,s,gg)
var fOE=_mz(z,'image',['class',30,'src',1,'style',2],[],e,s,gg)
_(oNE,fOE)
var cPE=_oz(z,33,e,s,gg)
_(oNE,cPE)
_(bKE,oNE)
_(cBE,bKE)
_(o0D,cBE)
var hQE=_mz(z,'view',['catchtap',34,'class',1],[],e,s,gg)
var oRE=_n('view')
_rz(z,oRE,'class',36,e,s,gg)
var cSE=_v()
_(oRE,cSE)
if(_oz(z,37,e,s,gg)){cSE.wxVkey=1
var oTE=_mz(z,'view',['catch:touchstart',38,'change:quickScrollTop',1,'change:volumnList',2,'class',3,'id',4,'quickScrollTop',5,'volumnList',6],[],e,s,gg)
_(cSE,oTE)
}
var lUE=_mz(z,'scroll-view',['bindscroll',45,'class',1,'id',2,'scrollTop',3,'scrollY',4,'showScrollbar',5],[],e,s,gg)
var aVE=_v()
_(lUE,aVE)
var tWE=function(bYE,eXE,oZE,gg){
var o2E=_mz(z,'view',['class',53,'id',1],[],bYE,eXE,gg)
var f3E=_v()
_(o2E,f3E)
if(_oz(z,55,bYE,eXE,gg)){f3E.wxVkey=1
var c4E=_v()
_(f3E,c4E)
var h5E=function(c7E,o6E,o8E,gg){
var a0E=_v()
_(o8E,a0E)
if(_oz(z,59,c7E,o6E,gg)){a0E.wxVkey=1
var tAF=_mz(z,'view',['catchtap',60,'class',1,'data-volume-name',2,'style',3],[],c7E,o6E,gg)
var eBF=_oz(z,64,c7E,o6E,gg)
_(tAF,eBF)
_(a0E,tAF)
}
else{a0E.wxVkey=2
var bCF=_v()
_(a0E,bCF)
if(_oz(z,65,c7E,o6E,gg)){bCF.wxVkey=1
var oDF=_mz(z,'view',['bindtap',66,'class',1,'data-chapter-id',2,'data-chapter-url',3],[],c7E,o6E,gg)
var oFF=_mz(z,'view',['class',70,'style',1],[],c7E,o6E,gg)
var fGF=_oz(z,72,c7E,o6E,gg)
_(oFF,fGF)
_(oDF,oFF)
var xEF=_v()
_(oDF,xEF)
if(_oz(z,73,c7E,o6E,gg)){xEF.wxVkey=1
var cHF=_mz(z,'view',['class',74,'style',1],[],c7E,o6E,gg)
var hIF=_oz(z,76,c7E,o6E,gg)
_(cHF,hIF)
_(xEF,cHF)
}
xEF.wxXCkey=1
_(bCF,oDF)
}
else{bCF.wxVkey=2
var oJF=_mz(z,'view',['bindtap',77,'class',1,'data-chapter-id',2,'data-chapter-url',3],[],c7E,o6E,gg)
var oLF=_mz(z,'view',['class',81,'style',1],[],c7E,o6E,gg)
var lMF=_oz(z,83,c7E,o6E,gg)
_(oLF,lMF)
_(oJF,oLF)
var cKF=_v()
_(oJF,cKF)
if(_oz(z,84,c7E,o6E,gg)){cKF.wxVkey=1
var aNF=_mz(z,'view',['class',85,'style',1],[],c7E,o6E,gg)
var tOF=_oz(z,87,c7E,o6E,gg)
_(aNF,tOF)
_(cKF,aNF)
}
cKF.wxXCkey=1
_(bCF,oJF)
}
bCF.wxXCkey=1
}
a0E.wxXCkey=1
return o8E
}
c4E.wxXCkey=2
_2z(z,58,h5E,bYE,eXE,gg,c4E,'contentInfo','contentIndex','')
}
else{f3E.wxVkey=2
var ePF=_n('view')
_rz(z,ePF,'style',88,bYE,eXE,gg)
_(f3E,ePF)
}
f3E.wxXCkey=1
_(oZE,o2E)
return oZE
}
aVE.wxXCkey=2
_2z(z,51,tWE,e,s,gg,aVE,'item','index','index')
_(oRE,lUE)
cSE.wxXCkey=1
_(hQE,oRE)
_(o0D,hQE)
_(x9D,o0D)
_(r,x9D)
return r
}
e_[x[7]]={f:m7,j:[],i:[],ti:[],ic:[]}
d_[x[8]]={}
var m8=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_9()
var oRF=_mz(z,'view',['catchtouchmove',0,'class',1],[],e,s,gg)
var xSF=_n('view')
_rz(z,xSF,'class',2,e,s,gg)
var oTF=_mz(z,'image',['catchtap',3,'class',1,'data-name',2,'src',3],[],e,s,gg)
_(xSF,oTF)
var fUF=_n('view')
_rz(z,fUF,'class',7,e,s,gg)
var cVF=_oz(z,8,e,s,gg)
_(fUF,cVF)
_(xSF,fUF)
var hWF=_n('view')
_rz(z,hWF,'class',9,e,s,gg)
var oXF=_n('view')
_rz(z,oXF,'class',10,e,s,gg)
var cYF=_oz(z,11,e,s,gg)
_(oXF,cYF)
_(hWF,oXF)
var oZF=_n('view')
_rz(z,oZF,'class',12,e,s,gg)
var l1F=_oz(z,13,e,s,gg)
_(oZF,l1F)
_(hWF,oZF)
var a2F=_n('view')
_rz(z,a2F,'class',14,e,s,gg)
var t3F=_oz(z,15,e,s,gg)
_(a2F,t3F)
_(hWF,a2F)
_(xSF,hWF)
var e4F=_mz(z,'image',['class',16,'mode',1,'src',2],[],e,s,gg)
_(xSF,e4F)
var b5F=_n('view')
_rz(z,b5F,'class',19,e,s,gg)
var o6F=_mz(z,'view',['catchtap',20,'class',1,'data-btn-name',2,'data-name',3],[],e,s,gg)
var x7F=_n('view')
_rz(z,x7F,'class',24,e,s,gg)
var o8F=_oz(z,25,e,s,gg)
_(x7F,o8F)
_(o6F,x7F)
_(b5F,o6F)
var f9F=_mz(z,'view',['catchtap',26,'class',1],[],e,s,gg)
var c0F=_n('view')
_rz(z,c0F,'class',28,e,s,gg)
var hAG=_oz(z,29,e,s,gg)
_(c0F,hAG)
_(f9F,c0F)
_(b5F,f9F)
_(xSF,b5F)
_(oRF,xSF)
_(r,oRF)
return r
}
e_[x[8]]={f:m8,j:[],i:[],ti:[],ic:[]}
d_[x[9]]={}
var m9=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_10()
return r
}
e_[x[9]]={f:m9,j:[],i:[],ti:[],ic:[]}
d_[x[10]]={}
var m10=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_11()
return r
}
e_[x[10]]={f:m10,j:[],i:[],ti:[],ic:[]}
d_[x[11]]={}
var m11=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_12()
return r
}
e_[x[11]]={f:m11,j:[],i:[],ti:[],ic:[]}
d_[x[12]]={}
var m12=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_13()
return r
}
e_[x[12]]={f:m12,j:[],i:[],ti:[],ic:[]}
d_[x[13]]={}
var m13=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_14()
return r
}
e_[x[13]]={f:m13,j:[],i:[],ti:[],ic:[]}
d_[x[14]]={}
var m14=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_15()
var eHG=_v()
_(r,eHG)
if(_oz(z,0,e,s,gg)){eHG.wxVkey=1
var bIG=_n('view')
_rz(z,bIG,'class',1,e,s,gg)
_(eHG,bIG)
var oJG=_n('view')
_rz(z,oJG,'class',2,e,s,gg)
var xKG=_mz(z,'view',['bindtap',3,'class',1],[],e,s,gg)
var fMG=_n('text')
var cNG=_oz(z,5,e,s,gg)
_(fMG,cNG)
_(xKG,fMG)
var oLG=_v()
_(xKG,oLG)
if(_oz(z,6,e,s,gg)){oLG.wxVkey=1
var hOG=_n('text')
_rz(z,hOG,'style',7,e,s,gg)
var oPG=_oz(z,8,e,s,gg)
_(hOG,oPG)
_(oLG,hOG)
var cQG=_oz(z,9,e,s,gg)
_(oLG,cQG)
}
oLG.wxXCkey=1
_(oJG,xKG)
_(eHG,oJG)
}
eHG.wxXCkey=1
return r
}
e_[x[14]]={f:m14,j:[],i:[],ti:[],ic:[]}
d_[x[15]]={}
var m15=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_16()
var lSG=_mz(z,'view',['bindtap',0,'class',1,'hidden',1],[],e,s,gg)
var aTG=_mz(z,'view',['catch:tap',3,'class',1],[],e,s,gg)
var tUG=_mz(z,'view',['bindtap',5,'class',1],[],e,s,gg)
_(aTG,tUG)
var eVG=_n('view')
_rz(z,eVG,'class',7,e,s,gg)
var bWG=_oz(z,8,e,s,gg)
_(eVG,bWG)
_(aTG,eVG)
var oXG=_n('view')
_rz(z,oXG,'class',9,e,s,gg)
var xYG=_n('slot')
_(oXG,xYG)
_(aTG,oXG)
_(lSG,aTG)
_(r,lSG)
return r
}
e_[x[15]]={f:m15,j:[],i:[],ti:[],ic:[]}
d_[x[16]]={}
var m16=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_17()
return r
}
e_[x[16]]={f:m16,j:[],i:[],ti:[],ic:[]}
d_[x[17]]={}
var m17=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_18()
var c2G=_n('view')
_rz(z,c2G,'class',0,e,s,gg)
var h3G=_n('view')
_rz(z,h3G,'class',1,e,s,gg)
var o4G=_n('view')
_rz(z,o4G,'class',2,e,s,gg)
var c5G=_n('view')
_rz(z,c5G,'class',3,e,s,gg)
var o6G=_oz(z,4,e,s,gg)
_(c5G,o6G)
_(o4G,c5G)
var l7G=_mz(z,'view',['bindtap',5,'class',1],[],e,s,gg)
var a8G=_n('view')
_rz(z,a8G,'class',7,e,s,gg)
var t9G=_oz(z,8,e,s,gg)
_(a8G,t9G)
_(l7G,a8G)
var e0G=_n('view')
_rz(z,e0G,'class',9,e,s,gg)
_(l7G,e0G)
_(o4G,l7G)
_(h3G,o4G)
var bAH=_n('view')
_rz(z,bAH,'class',10,e,s,gg)
var oBH=_v()
_(bAH,oBH)
var xCH=function(fEH,oDH,cFH,gg){
var oHH=_mz(z,'view',['bindtap',15,'class',1,'data-book-id',2,'data-book-index',3,'data-collected',4],[],fEH,oDH,gg)
var cIH=_v()
_(oHH,cIH)
if(_oz(z,20,fEH,oDH,gg)){cIH.wxVkey=1
var aLH=_n('view')
_rz(z,aLH,'class',21,fEH,oDH,gg)
var eNH=_mz(z,'image',['class',22,'src',1],[],fEH,oDH,gg)
_(aLH,eNH)
var tMH=_v()
_(aLH,tMH)
if(_oz(z,24,fEH,oDH,gg)){tMH.wxVkey=1
var bOH=_n('view')
_rz(z,bOH,'class',25,fEH,oDH,gg)
var oPH=_n('view')
_rz(z,oPH,'class',26,fEH,oDH,gg)
var xQH=_oz(z,27,fEH,oDH,gg)
_(oPH,xQH)
_(bOH,oPH)
_(tMH,bOH)
}
tMH.wxXCkey=1
_(cIH,aLH)
}
var oJH=_v()
_(oHH,oJH)
if(_oz(z,28,fEH,oDH,gg)){oJH.wxVkey=1
var oRH=_n('view')
_rz(z,oRH,'class',29,fEH,oDH,gg)
var fSH=_oz(z,30,fEH,oDH,gg)
_(oRH,fSH)
_(oJH,oRH)
}
var lKH=_v()
_(oHH,lKH)
if(_oz(z,31,fEH,oDH,gg)){lKH.wxVkey=1
var cTH=_n('view')
_rz(z,cTH,'class',32,fEH,oDH,gg)
var hUH=_n('view')
_rz(z,hUH,'class',33,fEH,oDH,gg)
var oVH=_oz(z,34,fEH,oDH,gg)
_(hUH,oVH)
_(cTH,hUH)
var cWH=_n('view')
_rz(z,cWH,'class',35,fEH,oDH,gg)
var oXH=_oz(z,36,fEH,oDH,gg)
_(cWH,oXH)
_(cTH,cWH)
_(lKH,cTH)
}
cIH.wxXCkey=1
oJH.wxXCkey=1
lKH.wxXCkey=1
_(cFH,oHH)
return cFH
}
oBH.wxXCkey=2
_2z(z,13,xCH,e,s,gg,oBH,'book','index','book.bookId')
_(h3G,bAH)
_(c2G,h3G)
_(r,c2G)
return r
}
e_[x[17]]={f:m17,j:[],i:[],ti:[],ic:[]}
d_[x[18]]={}
var m18=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_19()
var aZH=_mz(z,'view',['catchtouchmove',0,'class',1],[],e,s,gg)
var t1H=_mz(z,'view',['class',2,'style',1],[],e,s,gg)
var e2H=_n('view')
_rz(z,e2H,'class',4,e,s,gg)
var b3H=_oz(z,5,e,s,gg)
_(e2H,b3H)
_(t1H,e2H)
var o4H=_n('view')
_rz(z,o4H,'class',6,e,s,gg)
var x5H=_oz(z,7,e,s,gg)
_(o4H,x5H)
_(t1H,o4H)
var o6H=_n('view')
_rz(z,o6H,'class',8,e,s,gg)
var f7H=_v()
_(o6H,f7H)
if(_oz(z,9,e,s,gg)){f7H.wxVkey=1
var c8H=_n('image')
_rz(z,c8H,'class',10,e,s,gg)
_(f7H,c8H)
}
var h9H=_mz(z,'image',['class',11,'src',1],[],e,s,gg)
_(o6H,h9H)
f7H.wxXCkey=1
_(t1H,o6H)
var o0H=_n('view')
_rz(z,o0H,'class',13,e,s,gg)
var cAI=_mz(z,'view',['catchtap',14,'class',1,'data-btn-name',2],[],e,s,gg)
var oBI=_n('view')
_rz(z,oBI,'class',17,e,s,gg)
var lCI=_oz(z,18,e,s,gg)
_(oBI,lCI)
_(cAI,oBI)
_(o0H,cAI)
var aDI=_mz(z,'view',['catchtap',19,'class',1],[],e,s,gg)
var tEI=_n('view')
_rz(z,tEI,'class',21,e,s,gg)
var eFI=_oz(z,22,e,s,gg)
_(tEI,eFI)
_(aDI,tEI)
_(o0H,aDI)
_(t1H,o0H)
_(aZH,t1H)
_(r,aZH)
return r
}
e_[x[18]]={f:m18,j:[],i:[],ti:[],ic:[]}
d_[x[19]]={}
var m19=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_20()
return r
}
e_[x[19]]={f:m19,j:[],i:[],ti:[],ic:[]}
d_[x[20]]={}
var m20=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_21()
var xII=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var fKI=_n('view')
_rz(z,fKI,'class',2,e,s,gg)
var cLI=_mz(z,'image',['class',3,'src',1],[],e,s,gg)
_(fKI,cLI)
_(xII,fKI)
var oJI=_v()
_(xII,oJI)
if(_oz(z,5,e,s,gg)){oJI.wxVkey=1
var hMI=_n('view')
var oNI=_mz(z,'swiper',['autoplay',6,'bindchange',1,'circular',2,'class',3,'duration',4,'interval',5,'vertical',6],[],e,s,gg)
var cOI=_v()
_(oNI,cOI)
var oPI=function(aRI,lQI,tSI,gg){
var bUI=_v()
_(tSI,bUI)
if(_oz(z,15,aRI,lQI,gg)){bUI.wxVkey=1
var oVI=_mz(z,'swiper-item',['catchtouchmove',16,'class',1],[],aRI,lQI,gg)
var xWI=_n('view')
_rz(z,xWI,'class',18,aRI,lQI,gg)
var oXI=_oz(z,19,aRI,lQI,gg)
_(xWI,oXI)
_(oVI,xWI)
_(bUI,oVI)
}
bUI.wxXCkey=1
return tSI
}
cOI.wxXCkey=2
_2z(z,13,oPI,e,s,gg,cOI,'item','index','index')
_(hMI,oNI)
_(oJI,hMI)
}
else{oJI.wxVkey=2
var fYI=_n('view')
_rz(z,fYI,'class',20,e,s,gg)
var cZI=_oz(z,21,e,s,gg)
_(fYI,cZI)
_(oJI,fYI)
}
oJI.wxXCkey=1
_(r,xII)
return r
}
e_[x[20]]={f:m20,j:[],i:[],ti:[],ic:[]}
d_[x[21]]={}
var m21=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_22()
var o2I=_v()
_(r,o2I)
if(_oz(z,0,e,s,gg)){o2I.wxVkey=1
var c3I=_mz(z,'view',['bindtap',1,'class',1],[],e,s,gg)
var o4I=_mz(z,'view',['class',3,'style',1],[],e,s,gg)
_(c3I,o4I)
var l5I=_n('view')
_rz(z,l5I,'class',5,e,s,gg)
var a6I=_n('view')
_rz(z,a6I,'class',6,e,s,gg)
var t7I=_mz(z,'image',['class',7,'src',1],[],e,s,gg)
_(a6I,t7I)
_(l5I,a6I)
var e8I=_mz(z,'swiper',['autoplay',9,'circular',1,'class',2,'current',3,'easingFunction',4,'indicatorDots',5,'vertical',6],[],e,s,gg)
var b9I=_v()
_(e8I,b9I)
var o0I=function(oBJ,xAJ,fCJ,gg){
var hEJ=_n('swiper-item')
_rz(z,hEJ,'catchtouchmove',17,oBJ,xAJ,gg)
var oFJ=_n('view')
_rz(z,oFJ,'class',18,oBJ,xAJ,gg)
var cGJ=_oz(z,19,oBJ,xAJ,gg)
_(oFJ,cGJ)
_(hEJ,oFJ)
_(fCJ,hEJ)
return fCJ
}
b9I.wxXCkey=2
_2z(z,16,o0I,e,s,gg,b9I,'item','index','')
_(l5I,e8I)
var oHJ=_n('view')
_rz(z,oHJ,'class',20,e,s,gg)
var lIJ=_mz(z,'image',['class',21,'src',1],[],e,s,gg)
_(oHJ,lIJ)
_(l5I,oHJ)
_(c3I,l5I)
_(o2I,c3I)
}
o2I.wxXCkey=1
return r
}
e_[x[21]]={f:m21,j:[],i:[],ti:[],ic:[]}
d_[x[22]]={}
var m22=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_23()
return r
}
e_[x[22]]={f:m22,j:[],i:[],ti:[],ic:[]}
d_[x[23]]={}
var m23=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_24()
var eLJ=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var bMJ=_n('view')
_rz(z,bMJ,'class',2,e,s,gg)
var oNJ=_mz(z,'image',['class',3,'src',1],[],e,s,gg)
_(bMJ,oNJ)
var xOJ=_n('view')
_rz(z,xOJ,'class',5,e,s,gg)
var oPJ=_oz(z,6,e,s,gg)
_(xOJ,oPJ)
_(bMJ,xOJ)
_(eLJ,bMJ)
_(r,eLJ)
return r
}
e_[x[23]]={f:m23,j:[],i:[],ti:[],ic:[]}
d_[x[24]]={}
var m24=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_25()
var cRJ=_v()
_(r,cRJ)
if(_oz(z,0,e,s,gg)){cRJ.wxVkey=1
var hSJ=_mz(z,'view',['catchtap',1,'catchtouchmove',1,'class',2],[],e,s,gg)
var oTJ=_n('view')
_rz(z,oTJ,'class',4,e,s,gg)
var cUJ=_n('view')
_rz(z,cUJ,'class',5,e,s,gg)
var oVJ=_n('view')
_rz(z,oVJ,'class',6,e,s,gg)
var lWJ=_oz(z,7,e,s,gg)
_(oVJ,lWJ)
_(cUJ,oVJ)
_(oTJ,cUJ)
var aXJ=_n('view')
_rz(z,aXJ,'class',8,e,s,gg)
var tYJ=_mz(z,'view',['catchtap',9,'class',1],[],e,s,gg)
var eZJ=_oz(z,11,e,s,gg)
_(tYJ,eZJ)
_(aXJ,tYJ)
var b1J=_mz(z,'view',['catchtap',12,'class',1],[],e,s,gg)
var o2J=_oz(z,14,e,s,gg)
_(b1J,o2J)
_(aXJ,b1J)
_(oTJ,aXJ)
_(hSJ,oTJ)
_(cRJ,hSJ)
}
cRJ.wxXCkey=1
return r
}
e_[x[24]]={f:m24,j:[],i:[],ti:[],ic:[]}
d_[x[25]]={}
var m25=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_26()
var o4J=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var f5J=_mz(z,'view',['catchtap',2,'class',1],[],e,s,gg)
var c6J=_n('text')
_rz(z,c6J,'class',4,e,s,gg)
var h7J=_oz(z,5,e,s,gg)
_(c6J,h7J)
_(f5J,c6J)
var o8J=_n('view')
_rz(z,o8J,'class',6,e,s,gg)
_(f5J,o8J)
var c9J=_n('view')
_rz(z,c9J,'class',7,e,s,gg)
var o0J=_n('text')
_rz(z,o0J,'class',8,e,s,gg)
var lAK=_oz(z,9,e,s,gg)
_(o0J,lAK)
_(c9J,o0J)
_(f5J,c9J)
var aBK=_mz(z,'view',['bindtap',10,'class',1],[],e,s,gg)
var tCK=_oz(z,12,e,s,gg)
_(aBK,tCK)
_(f5J,aBK)
var eDK=_mz(z,'view',['bindtap',13,'class',1],[],e,s,gg)
var bEK=_n('view')
_rz(z,bEK,'class',15,e,s,gg)
_(eDK,bEK)
_(f5J,eDK)
_(o4J,f5J)
_(r,o4J)
return r
}
e_[x[25]]={f:m25,j:[],i:[],ti:[],ic:[]}
d_[x[26]]={}
var m26=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_27()
var xGK=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var oHK=_mz(z,'image',['class',2,'src',1],[],e,s,gg)
_(xGK,oHK)
var fIK=_n('view')
_rz(z,fIK,'class',4,e,s,gg)
var cJK=_oz(z,5,e,s,gg)
_(fIK,cJK)
_(xGK,fIK)
var hKK=_n('view')
_rz(z,hKK,'class',6,e,s,gg)
var oLK=_oz(z,7,e,s,gg)
_(hKK,oLK)
_(xGK,hKK)
var cMK=_n('slot')
_(xGK,cMK)
_(r,xGK)
return r
}
e_[x[26]]={f:m26,j:[],i:[],ti:[],ic:[]}
d_[x[27]]={}
var m27=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_28()
var lOK=_v()
_(r,lOK)
if(_oz(z,0,e,s,gg)){lOK.wxVkey=1
var aPK=_n('view')
_rz(z,aPK,'class',1,e,s,gg)
var tQK=_n('view')
_rz(z,tQK,'style',2,e,s,gg)
_(aPK,tQK)
var eRK=_mz(z,'view',['bindtap',3,'class',1],[],e,s,gg)
var bSK=_mz(z,'image',['class',5,'src',1],[],e,s,gg)
_(eRK,bSK)
_(aPK,eRK)
_(lOK,aPK)
}
else{lOK.wxVkey=2
var oTK=_mz(z,'view',['class',7,'style',1],[],e,s,gg)
var xUK=_n('view')
_rz(z,xUK,'class',9,e,s,gg)
var oVK=_mz(z,'view',['bindtap',10,'class',1],[],e,s,gg)
var fWK=_mz(z,'image',['class',12,'src',1],[],e,s,gg)
_(oVK,fWK)
_(xUK,oVK)
_(oTK,xUK)
_(lOK,oTK)
}
var cXK=_n('view')
_rz(z,cXK,'class',14,e,s,gg)
var hYK=_mz(z,'image',['class',15,'src',1],[],e,s,gg)
_(cXK,hYK)
var oZK=_n('view')
_rz(z,oZK,'class',17,e,s,gg)
var c1K=_oz(z,18,e,s,gg)
_(oZK,c1K)
_(cXK,oZK)
var o2K=_n('view')
_rz(z,o2K,'class',19,e,s,gg)
var l3K=_oz(z,20,e,s,gg)
_(o2K,l3K)
_(cXK,o2K)
var a4K=_mz(z,'view',['bindtap',21,'class',1],[],e,s,gg)
var t5K=_n('view')
_rz(z,t5K,'class',23,e,s,gg)
var e6K=_oz(z,24,e,s,gg)
_(t5K,e6K)
_(a4K,t5K)
_(cXK,a4K)
_(r,cXK)
lOK.wxXCkey=1
return r
}
e_[x[27]]={f:m27,j:[],i:[],ti:[],ic:[]}
d_[x[28]]={}
var m28=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_29()
var o8K=_mz(z,'view',['catchtouchmove',0,'class',1],[],e,s,gg)
_(r,o8K)
var x9K=_mz(z,'view',['catchtouchmove',2,'class',1],[],e,s,gg)
var o0K=_v()
_(x9K,o0K)
var fAL=function(hCL,cBL,oDL,gg){
var oFL=_mz(z,'view',['bindtap',5,'class',1,'data-corner-icon-type',2,'data-corner-type',3,'data-name',4,'data-page-path',5,'data-route-suffix',6,'data-tab-id',7],[],hCL,cBL,gg)
var lGL=_n('view')
_rz(z,lGL,'class',13,hCL,cBL,gg)
var aHL=_v()
_(lGL,aHL)
if(_oz(z,14,hCL,cBL,gg)){aHL.wxVkey=1
var tIL=_n('view')
_rz(z,tIL,'class',15,hCL,cBL,gg)
var eJL=_oz(z,16,hCL,cBL,gg)
_(tIL,eJL)
_(aHL,tIL)
}
else if(_oz(z,17,hCL,cBL,gg)){aHL.wxVkey=2
var bKL=_mz(z,'view',['class',18,'style',1],[],hCL,cBL,gg)
_(aHL,bKL)
}
else if(_oz(z,20,hCL,cBL,gg)){aHL.wxVkey=3
var oLL=_n('view')
_rz(z,oLL,'class',21,hCL,cBL,gg)
_(aHL,oLL)
}
else if(_oz(z,22,hCL,cBL,gg)){aHL.wxVkey=4
var xML=_n('view')
_rz(z,xML,'class',23,hCL,cBL,gg)
var oNL=_oz(z,24,hCL,cBL,gg)
_(xML,oNL)
_(aHL,xML)
}
var fOL=_n('image')
_rz(z,fOL,'src',25,hCL,cBL,gg)
_(lGL,fOL)
aHL.wxXCkey=1
_(oFL,lGL)
var cPL=_n('view')
_rz(z,cPL,'class',26,hCL,cBL,gg)
var hQL=_oz(z,27,hCL,cBL,gg)
_(cPL,hQL)
_(oFL,cPL)
_(oDL,oFL)
return oDL
}
o0K.wxXCkey=2
_2z(z,4,fAL,e,s,gg,o0K,'item','index','')
_(r,x9K)
return r
}
e_[x[28]]={f:m28,j:[],i:[],ti:[],ic:[]}
d_[x[29]]={}
var m29=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_30()
var cSL=_v()
_(r,cSL)
if(_oz(z,0,e,s,gg)){cSL.wxVkey=1
var oTL=_n('view')
_rz(z,oTL,'class',1,e,s,gg)
var lUL=_n('view')
_rz(z,lUL,'class',2,e,s,gg)
var aVL=_oz(z,3,e,s,gg)
_(lUL,aVL)
_(oTL,lUL)
var tWL=_n('view')
_rz(z,tWL,'class',4,e,s,gg)
var eXL=_v()
_(tWL,eXL)
if(_oz(z,5,e,s,gg)){eXL.wxVkey=1
var oZL=_v()
_(eXL,oZL)
var x1L=function(f3L,o2L,c4L,gg){
var o6L=_mz(z,'recommendListBookComp',['class',10,'isSkeleton',1],[],f3L,o2L,gg)
_(c4L,o6L)
return c4L
}
oZL.wxXCkey=4
_2z(z,8,x1L,e,s,gg,oZL,'bookInfo','bookIndex','bookIndex')
}
else if(_oz(z,12,e,s,gg)){eXL.wxVkey=2
var c7L=_v()
_(eXL,c7L)
var o8L=function(a0L,l9L,tAM,gg){
var bCM=_mz(z,'view',['class',15,'data-index',1],[],a0L,l9L,gg)
var oDM=_v()
_(bCM,oDM)
if(_oz(z,17,a0L,l9L,gg)){oDM.wxVkey=1
var xEM=_v()
_(oDM,xEM)
var oFM=function(cHM,fGM,hIM,gg){
var cKM=_mz(z,'recommendListBookComp',['bindtap',22,'bookInfo',1,'class',2,'data-book-id',3,'data-index',4,'isSkeleton',5],[],cHM,fGM,gg)
_(hIM,cKM)
return hIM
}
xEM.wxXCkey=4
_2z(z,20,oFM,a0L,l9L,gg,xEM,'bookInfo','bookIndex','bookIndex')
}
else{oDM.wxVkey=2
var oLM=_n('view')
_rz(z,oLM,'style',28,a0L,l9L,gg)
_(oDM,oLM)
}
oDM.wxXCkey=1
oDM.wxXCkey=3
_(tAM,bCM)
return tAM
}
c7L.wxXCkey=4
_2z(z,13,o8L,e,s,gg,c7L,'item','index','index')
}
var bYL=_v()
_(tWL,bYL)
if(_oz(z,29,e,s,gg)){bYL.wxVkey=1
var lMM=_mz(z,'view',['bindtap',30,'class',1],[],e,s,gg)
var aNM=_oz(z,32,e,s,gg)
_(lMM,aNM)
_(bYL,lMM)
}
else{bYL.wxVkey=2
var tOM=_n('view')
_rz(z,tOM,'class',33,e,s,gg)
var ePM=_oz(z,34,e,s,gg)
_(tOM,ePM)
_(bYL,tOM)
}
eXL.wxXCkey=1
eXL.wxXCkey=3
eXL.wxXCkey=3
bYL.wxXCkey=1
_(oTL,tWL)
_(cSL,oTL)
}
cSL.wxXCkey=1
cSL.wxXCkey=3
return r
}
e_[x[29]]={f:m29,j:[],i:[],ti:[],ic:[]}
d_[x[30]]={}
var m30=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_31()
var oRM=_v()
_(r,oRM)
if(_oz(z,0,e,s,gg)){oRM.wxVkey=1
var xSM=_n('view')
_rz(z,xSM,'class',1,e,s,gg)
var oTM=_mz(z,'view',['bindtap',2,'class',1],[],e,s,gg)
var cVM=_n('view')
_rz(z,cVM,'class',4,e,s,gg)
var hWM=_oz(z,5,e,s,gg)
_(cVM,hWM)
_(oTM,cVM)
var fUM=_v()
_(oTM,fUM)
if(_oz(z,6,e,s,gg)){fUM.wxVkey=1
var oXM=_n('view')
_rz(z,oXM,'class',7,e,s,gg)
var cYM=_oz(z,8,e,s,gg)
_(oXM,cYM)
_(fUM,oXM)
var oZM=_n('view')
_rz(z,oZM,'class',9,e,s,gg)
_(fUM,oZM)
}
fUM.wxXCkey=1
_(xSM,oTM)
var l1M=_mz(z,'scroll-view',['class',10,'scrollX',1],[],e,s,gg)
var a2M=_n('view')
_rz(z,a2M,'class',12,e,s,gg)
var t3M=_v()
_(a2M,t3M)
var e4M=function(o6M,b5M,x7M,gg){
var f9M=_mz(z,'view',['bindtap',15,'class',1,'data-index',2,'style',3],[],o6M,b5M,gg)
var c0M=_v()
_(f9M,c0M)
if(_oz(z,19,o6M,b5M,gg)){c0M.wxVkey=1
var hAN=_mz(z,'view',['class',20,'style',1],[],o6M,b5M,gg)
_(c0M,hAN)
}
var oBN=_mz(z,'image',['class',22,'src',1],[],o6M,b5M,gg)
_(f9M,oBN)
var cCN=_n('view')
_rz(z,cCN,'class',24,o6M,b5M,gg)
var lEN=_n('view')
_rz(z,lEN,'class',25,o6M,b5M,gg)
var aFN=_oz(z,26,o6M,b5M,gg)
_(lEN,aFN)
_(cCN,lEN)
var oDN=_v()
_(cCN,oDN)
if(_oz(z,27,o6M,b5M,gg)){oDN.wxVkey=1
var tGN=_n('view')
_rz(z,tGN,'class',28,o6M,b5M,gg)
_(oDN,tGN)
}
oDN.wxXCkey=1
_(f9M,cCN)
var eHN=_n('view')
_rz(z,eHN,'class',29,o6M,b5M,gg)
var bIN=_oz(z,30,o6M,b5M,gg)
_(eHN,bIN)
_(f9M,eHN)
c0M.wxXCkey=1
_(x7M,f9M)
return x7M
}
t3M.wxXCkey=2
_2z(z,13,e4M,e,s,gg,t3M,'item','index','bookId')
_(l1M,a2M)
_(xSM,l1M)
_(oRM,xSM)
}
oRM.wxXCkey=1
return r
}
e_[x[30]]={f:m30,j:[],i:[],ti:[],ic:[]}
d_[x[31]]={}
var m31=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_32()
var xKN=_v()
_(r,xKN)
if(_oz(z,0,e,s,gg)){xKN.wxVkey=1
var oLN=_n('view')
_rz(z,oLN,'class',1,e,s,gg)
var fMN=_n('view')
_rz(z,fMN,'class',2,e,s,gg)
var cNN=_oz(z,3,e,s,gg)
_(fMN,cNN)
_(oLN,fMN)
var hON=_mz(z,'scroll-view',['class',4,'scrollX',1],[],e,s,gg)
var oPN=_n('view')
_rz(z,oPN,'class',6,e,s,gg)
var cQN=_v()
_(oPN,cQN)
var oRN=function(aTN,lSN,tUN,gg){
var bWN=_mz(z,'view',['bindtap',9,'class',1,'data-index',2],[],aTN,lSN,gg)
var oXN=_mz(z,'image',['class',12,'src',1],[],aTN,lSN,gg)
_(bWN,oXN)
var xYN=_n('view')
_rz(z,xYN,'class',14,aTN,lSN,gg)
var f1N=_n('view')
_rz(z,f1N,'class',15,aTN,lSN,gg)
var c2N=_oz(z,16,aTN,lSN,gg)
_(f1N,c2N)
_(xYN,f1N)
var oZN=_v()
_(xYN,oZN)
if(_oz(z,17,aTN,lSN,gg)){oZN.wxVkey=1
var h3N=_n('view')
_rz(z,h3N,'class',18,aTN,lSN,gg)
_(oZN,h3N)
}
oZN.wxXCkey=1
_(bWN,xYN)
var o4N=_n('view')
_rz(z,o4N,'class',19,aTN,lSN,gg)
var c5N=_oz(z,20,aTN,lSN,gg)
_(o4N,c5N)
_(bWN,o4N)
_(tUN,bWN)
return tUN
}
cQN.wxXCkey=2
_2z(z,7,oRN,e,s,gg,cQN,'item','index','bookId')
_(hON,oPN)
_(oLN,hON)
_(xKN,oLN)
}
else if(_oz(z,21,e,s,gg)){xKN.wxVkey=2
var o6N=_n('view')
_rz(z,o6N,'class',22,e,s,gg)
var l7N=_n('view')
_rz(z,l7N,'class',23,e,s,gg)
_(o6N,l7N)
var a8N=_n('view')
_rz(z,a8N,'class',24,e,s,gg)
var t9N=_n('view')
_rz(z,t9N,'class',25,e,s,gg)
var e0N=_v()
_(t9N,e0N)
var bAO=function(xCO,oBO,oDO,gg){
var cFO=_n('view')
_rz(z,cFO,'class',28,xCO,oBO,gg)
var hGO=_n('view')
_rz(z,hGO,'class',29,xCO,oBO,gg)
_(cFO,hGO)
var oHO=_n('view')
_rz(z,oHO,'class',30,xCO,oBO,gg)
_(cFO,oHO)
var cIO=_mz(z,'view',['class',31,'style',1],[],xCO,oBO,gg)
_(cFO,cIO)
_(oDO,cFO)
return oDO
}
e0N.wxXCkey=2
_2z(z,26,bAO,e,s,gg,e0N,'item','index','index')
_(a8N,t9N)
_(o6N,a8N)
_(xKN,o6N)
}
xKN.wxXCkey=1
return r
}
e_[x[31]]={f:m31,j:[],i:[],ti:[],ic:[]}
d_[x[32]]={}
var m32=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_33()
var lKO=_v()
_(r,lKO)
if(_oz(z,0,e,s,gg)){lKO.wxVkey=1
var aLO=_n('view')
_rz(z,aLO,'class',1,e,s,gg)
var tMO=_mz(z,'image',['class',2,'src',1],[],e,s,gg)
_(aLO,tMO)
var eNO=_n('view')
_rz(z,eNO,'class',4,e,s,gg)
var bOO=_n('view')
_rz(z,bOO,'class',5,e,s,gg)
var oPO=_v()
_(bOO,oPO)
if(_oz(z,6,e,s,gg)){oPO.wxVkey=1
var xQO=_n('text')
_rz(z,xQO,'class',7,e,s,gg)
var oRO=_oz(z,8,e,s,gg)
_(xQO,oRO)
_(oPO,xQO)
var fSO=_n('text')
_rz(z,fSO,'class',9,e,s,gg)
var cTO=_oz(z,10,e,s,gg)
_(fSO,cTO)
_(oPO,fSO)
}
oPO.wxXCkey=1
_(eNO,bOO)
var hUO=_n('view')
_rz(z,hUO,'class',11,e,s,gg)
var oVO=_n('view')
_rz(z,oVO,'class',12,e,s,gg)
var cWO=_oz(z,13,e,s,gg)
_(oVO,cWO)
_(hUO,oVO)
_(eNO,hUO)
var oXO=_n('view')
_rz(z,oXO,'class',14,e,s,gg)
var lYO=_n('text')
var aZO=_oz(z,15,e,s,gg)
_(lYO,aZO)
_(oXO,lYO)
_(eNO,oXO)
var t1O=_n('view')
_rz(z,t1O,'class',16,e,s,gg)
var e2O=_oz(z,17,e,s,gg)
_(t1O,e2O)
_(eNO,t1O)
_(aLO,eNO)
_(lKO,aLO)
}
else{lKO.wxVkey=2
var b3O=_n('view')
_rz(z,b3O,'class',18,e,s,gg)
var o4O=_n('view')
_rz(z,o4O,'class',19,e,s,gg)
_(b3O,o4O)
var x5O=_n('view')
_rz(z,x5O,'class',20,e,s,gg)
var o6O=_n('view')
_rz(z,o6O,'class',21,e,s,gg)
var f7O=_n('view')
_rz(z,f7O,'class',22,e,s,gg)
_(o6O,f7O)
_(x5O,o6O)
var c8O=_n('view')
_rz(z,c8O,'class',23,e,s,gg)
_(x5O,c8O)
var h9O=_n('view')
_rz(z,h9O,'class',24,e,s,gg)
_(x5O,h9O)
_(b3O,x5O)
_(lKO,b3O)
}
lKO.wxXCkey=1
return r
}
e_[x[32]]={f:m32,j:[],i:[],ti:[],ic:[]}
d_[x[33]]={}
var m33=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_34()
var cAP=_n('view')
_rz(z,cAP,'class',0,e,s,gg)
var oBP=_mz(z,'image',['class',1,'src',1],[],e,s,gg)
_(cAP,oBP)
var lCP=_n('view')
_rz(z,lCP,'class',3,e,s,gg)
var aDP=_n('view')
_rz(z,aDP,'class',4,e,s,gg)
var tEP=_v()
_(aDP,tEP)
if(_oz(z,5,e,s,gg)){tEP.wxVkey=1
var eFP=_mz(z,'image',['class',6,'src',1],[],e,s,gg)
_(tEP,eFP)
}
else{tEP.wxVkey=2
var bGP=_n('view')
_rz(z,bGP,'class',8,e,s,gg)
var oHP=_oz(z,9,e,s,gg)
_(bGP,oHP)
_(tEP,bGP)
}
tEP.wxXCkey=1
_(lCP,aDP)
var xIP=_n('view')
_rz(z,xIP,'class',10,e,s,gg)
var oJP=_n('view')
_rz(z,oJP,'class',11,e,s,gg)
var fKP=_oz(z,12,e,s,gg)
_(oJP,fKP)
_(xIP,oJP)
var cLP=_n('view')
_rz(z,cLP,'class',13,e,s,gg)
var hMP=_oz(z,14,e,s,gg)
_(cLP,hMP)
_(xIP,cLP)
_(lCP,xIP)
_(cAP,lCP)
_(r,cAP)
return r
}
e_[x[33]]={f:m33,j:[],i:[],ti:[],ic:[]}
d_[x[34]]={}
var m34=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_35()
var cOP=_n('view')
_rz(z,cOP,'class',0,e,s,gg)
var oPP=_v()
_(cOP,oPP)
var lQP=function(tSP,aRP,eTP,gg){
var oVP=_mz(z,'text',['bindtap',2,'class',1,'data-tab-key',2,'data-tab-title',3],[],tSP,aRP,gg)
var xWP=_oz(z,6,tSP,aRP,gg)
_(oVP,xWP)
_(eTP,oVP)
return eTP
}
oPP.wxXCkey=2
_2z(z,1,lQP,e,s,gg,oPP,'item','index','')
_(r,cOP)
var oXP=_n('view')
_rz(z,oXP,'class',7,e,s,gg)
var fYP=_n('view')
_rz(z,fYP,'class',8,e,s,gg)
var h1P=_n('view')
_rz(z,h1P,'class',9,e,s,gg)
var o2P=_v()
_(h1P,o2P)
var c3P=function(l5P,o4P,a6P,gg){
var e8P=_mz(z,'text',['bindtap',11,'class',1,'data-sub-tab-index',2,'data-sub-tab-key',3,'data-sub-tab-title',4],[],l5P,o4P,gg)
var b9P=_oz(z,16,l5P,o4P,gg)
_(e8P,b9P)
_(a6P,e8P)
return a6P
}
o2P.wxXCkey=2
_2z(z,10,c3P,e,s,gg,o2P,'item','index','')
_(fYP,h1P)
var cZP=_v()
_(fYP,cZP)
if(_oz(z,17,e,s,gg)){cZP.wxVkey=1
var o0P=_n('view')
_rz(z,o0P,'class',18,e,s,gg)
var xAQ=_mz(z,'swiper',['class',19,'nextMargin',1],[],e,s,gg)
var oBQ=_v()
_(xAQ,oBQ)
var fCQ=function(hEQ,cDQ,oFQ,gg){
var oHQ=_v()
_(oFQ,oHQ)
if(_oz(z,24,hEQ,cDQ,gg)){oHQ.wxVkey=1
var lIQ=_n('swiper-item')
_rz(z,lIQ,'class',25,hEQ,cDQ,gg)
var aJQ=_v()
_(lIQ,aJQ)
var tKQ=function(bMQ,eLQ,oNQ,gg){
var oPQ=_mz(z,'rank-list-book',['bindtap',29,'bookInfo',1,'class',2,'data-book-Id',3,'data-collected',4,'data-index',5,'rank',6],[],bMQ,eLQ,gg)
_(oNQ,oPQ)
return oNQ
}
aJQ.wxXCkey=4
_2z(z,26,tKQ,hEQ,cDQ,gg,aJQ,'item','index','index')
_(oHQ,lIQ)
}
oHQ.wxXCkey=1
oHQ.wxXCkey=3
return oFQ
}
oBQ.wxXCkey=4
_2z(z,23,fCQ,e,s,gg,oBQ,'bookList','groupIndex','')
_(o0P,xAQ)
var fQQ=_n('view')
_rz(z,fQQ,'class',36,e,s,gg)
_(o0P,fQQ)
_(cZP,o0P)
}
else if(_oz(z,37,e,s,gg)){cZP.wxVkey=2
var cRQ=_mz(z,'nodata',['imageUrl',38,'subTitle',1,'title',2,'top',3],[],e,s,gg)
var hSQ=_mz(z,'view',['bindtap',42,'class',1],[],e,s,gg)
var oTQ=_oz(z,44,e,s,gg)
_(hSQ,oTQ)
_(cRQ,hSQ)
_(cZP,cRQ)
}
else{cZP.wxVkey=3
var cUQ=_n('view')
_rz(z,cUQ,'class',45,e,s,gg)
var oVQ=_n('view')
_rz(z,oVQ,'class',46,e,s,gg)
_(cUQ,oVQ)
var lWQ=_n('text')
_rz(z,lWQ,'class',47,e,s,gg)
var aXQ=_oz(z,48,e,s,gg)
_(lWQ,aXQ)
_(cUQ,lWQ)
_(cZP,cUQ)
}
cZP.wxXCkey=1
cZP.wxXCkey=3
cZP.wxXCkey=3
_(oXP,fYP)
_(r,oXP)
return r
}
e_[x[34]]={f:m34,j:[],i:[],ti:[],ic:[]}
d_[x[35]]={}
var m35=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_36()
var eZQ=_mz(z,'view',['class',0,'hidden',1,'style',1],[],e,s,gg)
var b1Q=_v()
_(eZQ,b1Q)
if(_oz(z,3,e,s,gg)){b1Q.wxVkey=1
var o2Q=_v()
_(b1Q,o2Q)
if(_oz(z,4,e,s,gg)){o2Q.wxVkey=1
var x3Q=_mz(z,'view',['catchtap',5,'class',1,'data-name',2,'style',3],[],e,s,gg)
var o4Q=_mz(z,'image',['class',9,'src',1],[],e,s,gg)
_(x3Q,o4Q)
var f5Q=_oz(z,11,e,s,gg)
_(x3Q,f5Q)
_(o2Q,x3Q)
}
else{o2Q.wxVkey=2
var c6Q=_mz(z,'view',['class',12,'style',1],[],e,s,gg)
var h7Q=_oz(z,14,e,s,gg)
_(c6Q,h7Q)
_(o2Q,c6Q)
}
o2Q.wxXCkey=1
}
var o8Q=_mz(z,'view',['class',15,'hidden',1],[],e,s,gg)
var c9Q=_v()
_(o8Q,c9Q)
if(_oz(z,17,e,s,gg)){c9Q.wxVkey=1
var o0Q=_v()
_(c9Q,o0Q)
if(_oz(z,18,e,s,gg)){o0Q.wxVkey=1
var aBR=_mz(z,'view',['bindtap',19,'class',1],[],e,s,gg)
var tCR=_oz(z,21,e,s,gg)
_(aBR,tCR)
_(o0Q,aBR)
}
else{o0Q.wxVkey=2
var eDR=_mz(z,'view',['bindtap',22,'class',1],[],e,s,gg)
var bER=_oz(z,24,e,s,gg)
_(eDR,bER)
_(o0Q,eDR)
}
var oFR=_n('view')
_rz(z,oFR,'class',25,e,s,gg)
var xGR=_mz(z,'mtSlider',['activeColor',26,'backgroundColor',1,'bind:showOriginPoint',2,'bindchange',3,'bindchanging',4,'blockColor',5,'blockSize',6,'class',7,'id',8,'max',9,'originColor',10,'showOriginPoint',11,'value',12],[],e,s,gg)
_(oFR,xGR)
_(c9Q,oFR)
var lAR=_v()
_(c9Q,lAR)
if(_oz(z,39,e,s,gg)){lAR.wxVkey=1
var oHR=_mz(z,'view',['bindtap',40,'class',1],[],e,s,gg)
var fIR=_oz(z,42,e,s,gg)
_(oHR,fIR)
_(lAR,oHR)
}
else{lAR.wxVkey=2
var cJR=_mz(z,'view',['bindtap',43,'class',1],[],e,s,gg)
var hKR=_oz(z,45,e,s,gg)
_(cJR,hKR)
_(lAR,cJR)
}
o0Q.wxXCkey=1
lAR.wxXCkey=1
}
c9Q.wxXCkey=1
c9Q.wxXCkey=3
_(eZQ,o8Q)
var oLR=_mz(z,'view',['class',46,'hidden',1],[],e,s,gg)
var oNR=_n('view')
_rz(z,oNR,'class',48,e,s,gg)
var lOR=_mz(z,'view',['class',49,'style',1],[],e,s,gg)
var aPR=_oz(z,51,e,s,gg)
_(lOR,aPR)
_(oNR,lOR)
var tQR=_n('view')
_rz(z,tQR,'class',52,e,s,gg)
var eRR=_mz(z,'mtSlider',['activeColor',53,'backgroundColor',1,'bindchange',2,'bindchanging',3,'blockColor',4,'blockSize',5,'class',6,'max',7,'originColor',8,'value',9],[],e,s,gg)
_(tQR,eRR)
_(oNR,tQR)
_(oLR,oNR)
var bSR=_n('view')
_rz(z,bSR,'class',63,e,s,gg)
var oTR=_mz(z,'view',['class',64,'style',1],[],e,s,gg)
var xUR=_oz(z,66,e,s,gg)
_(oTR,xUR)
_(bSR,oTR)
var oVR=_n('view')
_rz(z,oVR,'class',67,e,s,gg)
var fWR=_mz(z,'view',['catchtap',68,'class',1,'style',2],[],e,s,gg)
var cXR=_oz(z,71,e,s,gg)
_(fWR,cXR)
var hYR=_mz(z,'view',['class',72,'style',1],[],e,s,gg)
_(fWR,hYR)
_(oVR,fWR)
var oZR=_mz(z,'view',['class',74,'style',1],[],e,s,gg)
var c1R=_oz(z,76,e,s,gg)
_(oZR,c1R)
_(oVR,oZR)
var o2R=_mz(z,'view',['catchtap',77,'class',1,'style',2],[],e,s,gg)
var l3R=_oz(z,80,e,s,gg)
_(o2R,l3R)
var a4R=_mz(z,'view',['class',81,'style',1],[],e,s,gg)
_(o2R,a4R)
_(oVR,o2R)
_(bSR,oVR)
_(oLR,bSR)
var t5R=_n('view')
_rz(z,t5R,'class',83,e,s,gg)
var e6R=_mz(z,'view',['class',84,'style',1],[],e,s,gg)
var b7R=_oz(z,86,e,s,gg)
_(e6R,b7R)
_(t5R,e6R)
var o8R=_n('view')
_rz(z,o8R,'class',87,e,s,gg)
var x9R=_mz(z,'view',['catchtap',88,'class',1,'data-theme',2,'style',3],[],e,s,gg)
_(o8R,x9R)
var o0R=_mz(z,'view',['catchtap',92,'class',1,'data-theme',2,'style',3],[],e,s,gg)
_(o8R,o0R)
var fAS=_mz(z,'view',['catchtap',96,'class',1,'data-theme',2,'style',3],[],e,s,gg)
_(o8R,fAS)
var cBS=_mz(z,'view',['catchtap',100,'class',1,'data-theme',2,'style',3],[],e,s,gg)
_(o8R,cBS)
_(t5R,o8R)
_(oLR,t5R)
var cMR=_v()
_(oLR,cMR)
if(_oz(z,104,e,s,gg)){cMR.wxVkey=1
var hCS=_n('view')
_rz(z,hCS,'class',105,e,s,gg)
var oDS=_mz(z,'view',['class',106,'style',1],[],e,s,gg)
var cES=_oz(z,108,e,s,gg)
_(oDS,cES)
_(hCS,oDS)
var oFS=_n('view')
_rz(z,oFS,'class',109,e,s,gg)
var lGS=_v()
_(oFS,lGS)
var aHS=function(eJS,tIS,bKS,gg){
var xMS=_mz(z,'view',['catchtap',111,'class',1,'data-turn',2,'style',3],[],eJS,tIS,gg)
var oNS=_oz(z,115,eJS,tIS,gg)
_(xMS,oNS)
var fOS=_mz(z,'view',['class',116,'style',1],[],eJS,tIS,gg)
_(xMS,fOS)
_(bKS,xMS)
return bKS
}
lGS.wxXCkey=2
_2z(z,110,aHS,e,s,gg,lGS,'item','index','')
var cPS=_v()
_(oFS,cPS)
var hQS=function(cSS,oRS,oTS,gg){
var aVS=_mz(z,'view',['class',119,'style',1],[],cSS,oRS,gg)
_(oTS,aVS)
return oTS
}
cPS.wxXCkey=2
_2z(z,118,hQS,e,s,gg,cPS,'item','index','')
_(hCS,oFS)
_(cMR,hCS)
}
cMR.wxXCkey=1
_(eZQ,oLR)
var tWS=_mz(z,'view',['class',121,'style',1],[],e,s,gg)
var eXS=_mz(z,'view',['catchtap',123,'class',1,'data-btn-name',2],[],e,s,gg)
var bYS=_v()
_(eXS,bYS)
if(_oz(z,126,e,s,gg)){bYS.wxVkey=1
var oZS=_mz(z,'image',['class',127,'src',1],[],e,s,gg)
_(bYS,oZS)
}
else{bYS.wxVkey=2
var x1S=_mz(z,'image',['class',129,'src',1],[],e,s,gg)
_(bYS,x1S)
}
var o2S=_mz(z,'text',['class',131,'style',1],[],e,s,gg)
var f3S=_oz(z,133,e,s,gg)
_(o2S,f3S)
_(eXS,o2S)
bYS.wxXCkey=1
_(tWS,eXS)
var c4S=_mz(z,'view',['catchtap',134,'class',1],[],e,s,gg)
var h5S=_mz(z,'image',['class',136,'src',1],[],e,s,gg)
_(c4S,h5S)
var o6S=_mz(z,'text',['class',138,'style',1],[],e,s,gg)
var c7S=_oz(z,140,e,s,gg)
_(o6S,c7S)
_(c4S,o6S)
_(tWS,c4S)
var o8S=_mz(z,'view',['catchtap',141,'class',1],[],e,s,gg)
var l9S=_n('view')
_rz(z,l9S,'class',143,e,s,gg)
var a0S=_v()
_(l9S,a0S)
if(_oz(z,144,e,s,gg)){a0S.wxVkey=1
var eBT=_mz(z,'image',['class',145,'src',1],[],e,s,gg)
_(a0S,eBT)
}
else{a0S.wxVkey=2
var bCT=_mz(z,'image',['class',147,'src',1],[],e,s,gg)
_(a0S,bCT)
}
var tAT=_v()
_(l9S,tAT)
if(_oz(z,149,e,s,gg)){tAT.wxVkey=1
var oDT=_mz(z,'image',['class',150,'src',1],[],e,s,gg)
_(tAT,oDT)
}
a0S.wxXCkey=1
tAT.wxXCkey=1
_(o8S,l9S)
var xET=_mz(z,'text',['class',152,'style',1],[],e,s,gg)
var oFT=_oz(z,154,e,s,gg)
_(xET,oFT)
_(o8S,xET)
_(tWS,o8S)
_(eZQ,tWS)
var fGT=_n('view')
var cHT=_mz(z,'bookContent',['bind:goToChapterById',155,'bind:goToCover',1,'bind:hideBookContents',2,'bind:triggerSendReport',3,'bookAuthor',4,'bookCover',5,'bookTitle',6,'currentChapterId',7,'hideBookContentPanel',8,'readingPercent',9,'themeConfig',10,'updateInfo',11,'volumeList',12,'windowWidth',13],[],e,s,gg)
_(fGT,cHT)
_(eZQ,fGT)
b1Q.wxXCkey=1
_(r,eZQ)
return r
}
e_[x[35]]={f:m35,j:[],i:[],ti:[],ic:[]}
d_[x[36]]={}
var m36=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_37()
var oJT=_v()
_(r,oJT)
if(_oz(z,0,e,s,gg)){oJT.wxVkey=1
var cKT=_mz(z,'view',['bindtap',1,'class',1],[],e,s,gg)
var oLT=_mz(z,'view',['catchtap',3,'class',1],[],e,s,gg)
var lMT=_n('text')
_rz(z,lMT,'class',5,e,s,gg)
var aNT=_oz(z,6,e,s,gg)
_(lMT,aNT)
var tOT=_n('text')
_rz(z,tOT,'class',7,e,s,gg)
var ePT=_oz(z,8,e,s,gg)
_(tOT,ePT)
_(lMT,tOT)
var bQT=_oz(z,9,e,s,gg)
_(lMT,bQT)
_(oLT,lMT)
var oRT=_n('view')
_rz(z,oRT,'class',10,e,s,gg)
_(oLT,oRT)
var xST=_n('text')
_rz(z,xST,'class',11,e,s,gg)
var oTT=_oz(z,12,e,s,gg)
_(xST,oTT)
_(oLT,xST)
var fUT=_n('view')
_rz(z,fUT,'class',13,e,s,gg)
var cVT=_mz(z,'view',['bindtap',14,'class',1],[],e,s,gg)
var hWT=_oz(z,16,e,s,gg)
_(cVT,hWT)
_(fUT,cVT)
var oXT=_mz(z,'view',['bindtap',17,'class',1],[],e,s,gg)
var cYT=_oz(z,19,e,s,gg)
_(oXT,cYT)
_(fUT,oXT)
_(oLT,fUT)
var oZT=_mz(z,'view',['bindtap',20,'class',1],[],e,s,gg)
var l1T=_n('view')
_rz(z,l1T,'class',22,e,s,gg)
_(oZT,l1T)
_(oLT,oZT)
_(cKT,oLT)
_(oJT,cKT)
}
oJT.wxXCkey=1
return r
}
e_[x[36]]={f:m36,j:[],i:[],ti:[],ic:[]}
d_[x[37]]={}
var m37=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_38()
return r
}
e_[x[37]]={f:m37,j:[],i:[],ti:[],ic:[]}
d_[x[38]]={}
var m38=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_39()
var e4T=_n('view')
_rz(z,e4T,'class',0,e,s,gg)
var b5T=_mz(z,'view',['bindtap',1,'class',1],[],e,s,gg)
var o6T=_mz(z,'image',['class',3,'src',1],[],e,s,gg)
_(b5T,o6T)
_(e4T,b5T)
var x7T=_mz(z,'image',['bindtap',5,'class',1,'src',2],[],e,s,gg)
_(e4T,x7T)
var o8T=_n('view')
_rz(z,o8T,'class',8,e,s,gg)
var f9T=_mz(z,'view',['bindtap',9,'class',1],[],e,s,gg)
var c0T=_oz(z,11,e,s,gg)
_(f9T,c0T)
_(o8T,f9T)
var hAU=_mz(z,'view',['bindtap',12,'class',1],[],e,s,gg)
var oBU=_oz(z,14,e,s,gg)
_(hAU,oBU)
_(o8T,hAU)
_(e4T,o8T)
var cCU=_mz(z,'view',['bindtap',15,'class',1],[],e,s,gg)
var oDU=_n('view')
_rz(z,oDU,'class',17,e,s,gg)
var lEU=_oz(z,18,e,s,gg)
_(oDU,lEU)
_(cCU,oDU)
_(e4T,cCU)
_(r,e4T)
return r
}
e_[x[38]]={f:m38,j:[],i:[],ti:[],ic:[]}
d_[x[39]]={}
var m39=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_40()
var tGU=_n('view')
_rz(z,tGU,'class',0,e,s,gg)
var eHU=_mz(z,'image',['class',1,'src',1],[],e,s,gg)
_(tGU,eHU)
var bIU=_n('view')
_rz(z,bIU,'class',3,e,s,gg)
var xKU=_n('view')
_rz(z,xKU,'class',4,e,s,gg)
var oLU=_n('view')
_rz(z,oLU,'class',5,e,s,gg)
var fMU=_oz(z,6,e,s,gg)
_(oLU,fMU)
_(xKU,oLU)
var cNU=_n('view')
_rz(z,cNU,'class',7,e,s,gg)
var hOU=_v()
_(cNU,hOU)
if(_oz(z,8,e,s,gg)){hOU.wxVkey=1
var cQU=_n('text')
_rz(z,cQU,'class',9,e,s,gg)
var oRU=_oz(z,10,e,s,gg)
_(cQU,oRU)
_(hOU,cQU)
}
var oPU=_v()
_(cNU,oPU)
if(_oz(z,11,e,s,gg)){oPU.wxVkey=1
var lSU=_n('text')
_rz(z,lSU,'class',12,e,s,gg)
var aTU=_oz(z,13,e,s,gg)
_(lSU,aTU)
_(oPU,lSU)
}
hOU.wxXCkey=1
oPU.wxXCkey=1
_(xKU,cNU)
_(bIU,xKU)
var oJU=_v()
_(bIU,oJU)
if(_oz(z,14,e,s,gg)){oJU.wxVkey=1
var tUU=_n('view')
_rz(z,tUU,'class',15,e,s,gg)
var eVU=_v()
_(tUU,eVU)
if(_oz(z,16,e,s,gg)){eVU.wxVkey=1
var oXU=_n('view')
_rz(z,oXU,'class',17,e,s,gg)
var xYU=_oz(z,18,e,s,gg)
_(oXU,xYU)
_(eVU,oXU)
}
var bWU=_v()
_(tUU,bWU)
if(_oz(z,19,e,s,gg)){bWU.wxVkey=1
var oZU=_v()
_(bWU,oZU)
var f1U=function(h3U,c2U,o4U,gg){
var o6U=_n('view')
_rz(z,o6U,'class',21,h3U,c2U,gg)
var l7U=_oz(z,22,h3U,c2U,gg)
_(o6U,l7U)
_(o4U,o6U)
return o4U
}
oZU.wxXCkey=2
_2z(z,20,f1U,e,s,gg,oZU,'item','index','')
}
eVU.wxXCkey=1
bWU.wxXCkey=1
_(oJU,tUU)
}
else{oJU.wxVkey=2
var a8U=_n('view')
_rz(z,a8U,'class',23,e,s,gg)
var t9U=_n('text')
var e0U=_oz(z,24,e,s,gg)
_(t9U,e0U)
_(a8U,t9U)
_(oJU,a8U)
}
var bAV=_n('view')
_rz(z,bAV,'class',25,e,s,gg)
var oBV=_oz(z,26,e,s,gg)
_(bAV,oBV)
_(bIU,bAV)
oJU.wxXCkey=1
_(tGU,bIU)
_(r,tGU)
return r
}
e_[x[39]]={f:m39,j:[],i:[],ti:[],ic:[]}
d_[x[40]]={}
var m40=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_41()
return r
}
e_[x[40]]={f:m40,j:[],i:[],ti:[],ic:[]}
d_[x[41]]={}
var m41=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_42()
return r
}
e_[x[41]]={f:m41,j:[],i:[],ti:[],ic:[]}
d_[x[42]]={}
var m42=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_43()
var cFV=_mz(z,'view',['bind:touchcancel',0,'bind:touchend',1,'bind:touchmove',1,'class',2,'style',3],[],e,s,gg)
var hGV=_n('view')
_rz(z,hGV,'class',5,e,s,gg)
var oHV=_mz(z,'view',['class',6,'style',1],[],e,s,gg)
_(hGV,oHV)
var cIV=_mz(z,'view',['class',8,'id',1,'style',2],[],e,s,gg)
_(hGV,cIV)
var oJV=_mz(z,'view',['class',11,'id',1],[],e,s,gg)
var lKV=_v()
_(oJV,lKV)
if(_oz(z,13,e,s,gg)){lKV.wxVkey=1
var tMV=_mz(z,'view',['catch:tap',14,'class',1,'style',2],[],e,s,gg)
_(lKV,tMV)
}
var aLV=_v()
_(oJV,aLV)
if(_oz(z,17,e,s,gg)){aLV.wxVkey=1
var eNV=_mz(z,'view',['change:max',18,'change:originData',1,'change:value',2,'class',3,'id',4,'max',5,'originData',6,'style',7,'value',8],[],e,s,gg)
var bOV=_mz(z,'view',['bind:touchstart',27,'class',1,'style',2],[],e,s,gg)
_(eNV,bOV)
_(aLV,eNV)
}
else{aLV.wxVkey=2
var oPV=_mz(z,'view',['change:disableDrag',30,'change:max',1,'change:originData',2,'change:useRect',3,'change:value',4,'class',5,'disableDrag',6,'hidden',7,'id',8,'max',9,'originData',10,'style',11,'useRect',12,'value',13],[],e,s,gg)
var xQV=_mz(z,'view',['class',44,'hidden',1],[],e,s,gg)
var oRV=_oz(z,46,e,s,gg)
_(xQV,oRV)
_(oPV,xQV)
var fSV=_mz(z,'view',['bind:touchstart',47,'style',1],[],e,s,gg)
var cTV=_n('view')
_rz(z,cTV,'style',49,e,s,gg)
var hUV=_mz(z,'view',['class',50,'style',1],[],e,s,gg)
var oVV=_oz(z,52,e,s,gg)
_(hUV,oVV)
_(cTV,hUV)
_(fSV,cTV)
_(oPV,fSV)
_(aLV,oPV)
}
lKV.wxXCkey=1
aLV.wxXCkey=1
_(hGV,oJV)
_(cFV,hGV)
_(r,cFV)
return r
}
e_[x[42]]={f:m42,j:[],i:[],ti:[],ic:[]}
d_[x[43]]={}
var m43=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_44()
var oXV=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var lYV=_mz(z,'view',['catchtap',2,'class',1],[],e,s,gg)
var e2V=_n('text')
_rz(z,e2V,'class',4,e,s,gg)
var b3V=_oz(z,5,e,s,gg)
_(e2V,b3V)
_(lYV,e2V)
var o4V=_mz(z,'scroll-view',['scrollY',-1,'class',6],[],e,s,gg)
var o6V=_v()
_(o4V,o6V)
var f7V=function(h9V,c8V,o0V,gg){
var oBW=_mz(z,'view',['catchtap',11,'class',1,'data-book',2],[],h9V,c8V,gg)
var lCW=_mz(z,'image',['class',14,'src',1],[],h9V,c8V,gg)
_(oBW,lCW)
var aDW=_n('view')
_rz(z,aDW,'class',16,h9V,c8V,gg)
var bGW=_n('view')
_rz(z,bGW,'class',17,h9V,c8V,gg)
var oHW=_oz(z,18,h9V,c8V,gg)
_(bGW,oHW)
_(aDW,bGW)
var xIW=_n('view')
_rz(z,xIW,'class',19,h9V,c8V,gg)
var oJW=_oz(z,20,h9V,c8V,gg)
_(xIW,oJW)
_(aDW,xIW)
var tEW=_v()
_(aDW,tEW)
if(_oz(z,21,h9V,c8V,gg)){tEW.wxVkey=1
var fKW=_n('view')
_rz(z,fKW,'class',22,h9V,c8V,gg)
var cOW=_oz(z,23,h9V,c8V,gg)
_(fKW,cOW)
var cLW=_v()
_(fKW,cLW)
if(_oz(z,24,h9V,c8V,gg)){cLW.wxVkey=1
var oPW=_n('text')
var lQW=_oz(z,25,h9V,c8V,gg)
_(oPW,lQW)
_(cLW,oPW)
}
var hMW=_v()
_(fKW,hMW)
if(_oz(z,26,h9V,c8V,gg)){hMW.wxVkey=1
var aRW=_n('text')
var tSW=_oz(z,27,h9V,c8V,gg)
_(aRW,tSW)
_(hMW,aRW)
}
var oNW=_v()
_(fKW,oNW)
if(_oz(z,28,h9V,c8V,gg)){oNW.wxVkey=1
var eTW=_n('text')
var bUW=_oz(z,29,h9V,c8V,gg)
_(eTW,bUW)
_(oNW,eTW)
}
cLW.wxXCkey=1
hMW.wxXCkey=1
oNW.wxXCkey=1
_(tEW,fKW)
}
var eFW=_v()
_(aDW,eFW)
if(_oz(z,30,h9V,c8V,gg)){eFW.wxVkey=1
var oVW=_n('view')
_rz(z,oVW,'class',31,h9V,c8V,gg)
var xWW=_n('text')
_rz(z,xWW,'class',32,h9V,c8V,gg)
var oXW=_oz(z,33,h9V,c8V,gg)
_(xWW,oXW)
_(oVW,xWW)
var fYW=_n('text')
_rz(z,fYW,'class',34,h9V,c8V,gg)
var cZW=_oz(z,35,h9V,c8V,gg)
_(fYW,cZW)
_(oVW,fYW)
_(eFW,oVW)
}
var h1W=_mz(z,'view',['catchtap',36,'class',1,'data-book',2],[],h9V,c8V,gg)
var o2W=_oz(z,39,h9V,c8V,gg)
_(h1W,o2W)
_(aDW,h1W)
tEW.wxXCkey=1
eFW.wxXCkey=1
_(oBW,aDW)
_(o0V,oBW)
return o0V
}
o6V.wxXCkey=2
_2z(z,9,f7V,e,s,gg,o6V,'book','index','index')
var x5V=_v()
_(o4V,x5V)
if(_oz(z,40,e,s,gg)){x5V.wxVkey=1
var c3W=_mz(z,'view',['bindtap',41,'class',1],[],e,s,gg)
var o4W=_n('text')
var l5W=_oz(z,43,e,s,gg)
_(o4W,l5W)
_(c3W,o4W)
var a6W=_mz(z,'image',['class',44,'src',1],[],e,s,gg)
_(c3W,a6W)
_(x5V,c3W)
}
x5V.wxXCkey=1
_(lYV,o4V)
var aZV=_v()
_(lYV,aZV)
if(_oz(z,46,e,s,gg)){aZV.wxVkey=1
var t7W=_mz(z,'view',['bindtap',47,'class',1],[],e,s,gg)
var e8W=_oz(z,49,e,s,gg)
_(t7W,e8W)
_(aZV,t7W)
}
var t1V=_v()
_(lYV,t1V)
if(_oz(z,50,e,s,gg)){t1V.wxVkey=1
var b9W=_mz(z,'view',['bindtap',51,'class',1],[],e,s,gg)
var o0W=_oz(z,53,e,s,gg)
_(b9W,o0W)
_(t1V,b9W)
}
var xAX=_mz(z,'view',['bindtap',54,'class',1],[],e,s,gg)
var oBX=_n('view')
_rz(z,oBX,'class',56,e,s,gg)
_(xAX,oBX)
_(lYV,xAX)
aZV.wxXCkey=1
t1V.wxXCkey=1
_(oXV,lYV)
_(r,oXV)
return r
}
e_[x[43]]={f:m43,j:[],i:[],ti:[],ic:[]}
d_[x[44]]={}
var m44=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_45()
var cDX=_v()
_(r,cDX)
if(_oz(z,0,e,s,gg)){cDX.wxVkey=1
var hEX=_n('view')
_rz(z,hEX,'class',1,e,s,gg)
var cGX=_mz(z,'view',['bindtap',2,'class',1,'style',2],[],e,s,gg)
var oHX=_mz(z,'view',['class',5,'style',1],[],e,s,gg)
_(cGX,oHX)
var lIX=_n('view')
_rz(z,lIX,'class',7,e,s,gg)
var aJX=_n('view')
_rz(z,aJX,'class',8,e,s,gg)
var tKX=_mz(z,'image',['class',9,'src',1],[],e,s,gg)
_(aJX,tKX)
_(lIX,aJX)
var eLX=_mz(z,'swiper',['autoplay',11,'circular',1,'class',2,'current',3,'easingFunction',4,'indicatorDots',5,'vertical',6],[],e,s,gg)
var bMX=_v()
_(eLX,bMX)
var oNX=function(oPX,xOX,fQX,gg){
var hSX=_n('swiper-item')
_rz(z,hSX,'catchtouchmove',19,oPX,xOX,gg)
var oTX=_n('view')
_rz(z,oTX,'class',20,oPX,xOX,gg)
var cUX=_oz(z,21,oPX,xOX,gg)
_(oTX,cUX)
_(hSX,oTX)
_(fQX,hSX)
return fQX
}
bMX.wxXCkey=2
_2z(z,18,oNX,e,s,gg,bMX,'item','index','')
_(lIX,eLX)
var oVX=_n('view')
_rz(z,oVX,'class',22,e,s,gg)
var lWX=_v()
_(oVX,lWX)
if(_oz(z,23,e,s,gg)){lWX.wxVkey=1
var aXX=_mz(z,'image',['class',24,'src',1],[],e,s,gg)
_(lWX,aXX)
}
else{lWX.wxVkey=2
var tYX=_mz(z,'image',['class',26,'src',1],[],e,s,gg)
_(lWX,tYX)
}
lWX.wxXCkey=1
_(lIX,oVX)
_(cGX,lIX)
_(hEX,cGX)
var eZX=_mz(z,'view',['class',28,'style',1],[],e,s,gg)
_(hEX,eZX)
var b1X=_mz(z,'view',['class',30,'style',1],[],e,s,gg)
_(hEX,b1X)
var oFX=_v()
_(hEX,oFX)
if(_oz(z,32,e,s,gg)){oFX.wxVkey=1
var o2X=_mz(z,'view',['bindtap',33,'class',1,'style',2],[],e,s,gg)
var x3X=_v()
_(o2X,x3X)
if(_oz(z,36,e,s,gg)){x3X.wxVkey=1
var o4X=_n('view')
_rz(z,o4X,'class',37,e,s,gg)
var f5X=_n('text')
_rz(z,f5X,'class',38,e,s,gg)
var c6X=_oz(z,39,e,s,gg)
_(f5X,c6X)
_(o4X,f5X)
_(x3X,o4X)
}
var h7X=_mz(z,'image',['class',40,'src',1],[],e,s,gg)
_(o2X,h7X)
x3X.wxXCkey=1
_(oFX,o2X)
}
oFX.wxXCkey=1
_(cDX,hEX)
}
cDX.wxXCkey=1
return r
}
e_[x[44]]={f:m44,j:[],i:[],ti:[],ic:[]}
d_[x[45]]={}
var m45=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_46()
var c9X=_v()
_(r,c9X)
if(_oz(z,0,e,s,gg)){c9X.wxVkey=1
var o0X=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var lAY=_v()
_(o0X,lAY)
if(_oz(z,3,e,s,gg)){lAY.wxVkey=1
var aBY=_n('view')
_rz(z,aBY,'class',4,e,s,gg)
var tCY=_v()
_(aBY,tCY)
if(_oz(z,5,e,s,gg)){tCY.wxVkey=1
var eDY=_n('text')
_rz(z,eDY,'class',6,e,s,gg)
var bEY=_oz(z,7,e,s,gg)
_(eDY,bEY)
_(tCY,eDY)
var oFY=_mz(z,'text',['bindtap',8,'class',1],[],e,s,gg)
var xGY=_oz(z,10,e,s,gg)
_(oFY,xGY)
_(tCY,oFY)
}
else{tCY.wxVkey=2
var oHY=_n('text')
_rz(z,oHY,'class',11,e,s,gg)
var fIY=_oz(z,12,e,s,gg)
_(oHY,fIY)
_(tCY,oHY)
var cJY=_mz(z,'text',['bindtap',13,'class',1],[],e,s,gg)
var hKY=_oz(z,15,e,s,gg)
_(cJY,hKY)
_(tCY,cJY)
}
var oLY=_mz(z,'view',['bindtap',16,'class',1],[],e,s,gg)
var cMY=_mz(z,'image',['class',18,'src',1],[],e,s,gg)
_(oLY,cMY)
_(aBY,oLY)
tCY.wxXCkey=1
_(lAY,aBY)
}
else{lAY.wxVkey=2
var oNY=_n('view')
_rz(z,oNY,'class',20,e,s,gg)
var lOY=_n('view')
_rz(z,lOY,'class',21,e,s,gg)
var aPY=_oz(z,22,e,s,gg)
_(lOY,aPY)
var tQY=_n('text')
_rz(z,tQY,'class',23,e,s,gg)
var eRY=_oz(z,24,e,s,gg)
_(tQY,eRY)
_(lOY,tQY)
var bSY=_oz(z,25,e,s,gg)
_(lOY,bSY)
_(oNY,lOY)
_(lAY,oNY)
}
lAY.wxXCkey=1
_(c9X,o0X)
}
c9X.wxXCkey=1
return r
}
e_[x[45]]={f:m45,j:[],i:[],ti:[],ic:[]}
d_[x[46]]={}
var m46=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_47()
return r
}
e_[x[46]]={f:m46,j:[],i:[],ti:[],ic:[]}
d_[x[47]]={}
var m47=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_48()
return r
}
e_[x[47]]={f:m47,j:[],i:[],ti:[],ic:[]}
d_[x[48]]={}
var m48=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_49()
var fWY=_v()
_(r,fWY)
if(_oz(z,0,e,s,gg)){fWY.wxVkey=1
var cXY=_mz(z,'view',['catch:touchcancel',1,'catch:touchend',1,'catch:touchmove',2,'catch:touchstart',3,'change:safePosition',4,'class',5,'id',6,'safePosition',7,'style',8],[],e,s,gg)
var hYY=_mz(z,'image',['bind:touchend',10,'bind:touchstart',1,'class',2,'height',3,'id',4,'mode',5,'src',6,'width',7],[],e,s,gg)
_(cXY,hYY)
var oZY=_mz(z,'view',['bind:touchend',18,'bind:touchstart',1,'class',2,'id',3],[],e,s,gg)
var c1Y=_mz(z,'image',['class',22,'height',1,'mode',2,'src',3,'width',4],[],e,s,gg)
_(oZY,c1Y)
_(cXY,oZY)
_(fWY,cXY)
}
fWY.wxXCkey=1
return r
}
e_[x[48]]={f:m48,j:[],i:[],ti:[],ic:[]}
d_[x[49]]={}
var m49=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_50()
return r
}
e_[x[49]]={f:m49,j:[],i:[],ti:[],ic:[]}
d_[x[50]]={}
var m50=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_51()
var a4Y=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var e6Y=_mz(z,'view',['class',2,'style',1],[],e,s,gg)
var b7Y=_mz(z,'view',['class',4,'style',1],[],e,s,gg)
var o8Y=_v()
_(b7Y,o8Y)
if(_oz(z,6,e,s,gg)){o8Y.wxVkey=1
var x9Y=_mz(z,'view',['bindtap',7,'class',1],[],e,s,gg)
_(o8Y,x9Y)
}
var o0Y=_n('view')
_rz(z,o0Y,'class',9,e,s,gg)
var fAZ=_oz(z,10,e,s,gg)
_(o0Y,fAZ)
_(b7Y,o0Y)
o8Y.wxXCkey=1
_(e6Y,b7Y)
_(a4Y,e6Y)
var cBZ=_n('view')
_rz(z,cBZ,'class',11,e,s,gg)
var hCZ=_v()
_(cBZ,hCZ)
var oDZ=function(oFZ,cEZ,lGZ,gg){
var tIZ=_v()
_(lGZ,tIZ)
var eJZ=function(oLZ,bKZ,xMZ,gg){
var fOZ=_mz(z,'view',['bindtap',18,'class',1,'data-bookid',2,'data-collected',3,'data-idx',4,'data-index',5],[],oLZ,bKZ,gg)
var cPZ=_n('view')
_rz(z,cPZ,'class',24,oLZ,bKZ,gg)
var hQZ=_n('view')
_rz(z,hQZ,'class',25,oLZ,bKZ,gg)
var oRZ=_mz(z,'image',['class',26,'src',1],[],oLZ,bKZ,gg)
_(hQZ,oRZ)
_(cPZ,hQZ)
var cSZ=_n('view')
_rz(z,cSZ,'class',28,oLZ,bKZ,gg)
var oTZ=_n('view')
_rz(z,oTZ,'class',29,oLZ,bKZ,gg)
var lUZ=_oz(z,30,oLZ,bKZ,gg)
_(oTZ,lUZ)
_(cSZ,oTZ)
var aVZ=_n('view')
_rz(z,aVZ,'class',31,oLZ,bKZ,gg)
var tWZ=_oz(z,32,oLZ,bKZ,gg)
_(aVZ,tWZ)
_(cSZ,aVZ)
var eXZ=_n('view')
_rz(z,eXZ,'class',33,oLZ,bKZ,gg)
var bYZ=_oz(z,34,oLZ,bKZ,gg)
_(eXZ,bYZ)
_(cSZ,eXZ)
_(cPZ,cSZ)
var oZZ=_n('view')
_rz(z,oZZ,'class',35,oLZ,bKZ,gg)
var x1Z=_n('view')
var o2Z=_oz(z,36,oLZ,bKZ,gg)
_(x1Z,o2Z)
_(oZZ,x1Z)
var f3Z=_n('view')
_rz(z,f3Z,'class',37,oLZ,bKZ,gg)
var c4Z=_oz(z,38,oLZ,bKZ,gg)
_(f3Z,c4Z)
_(oZZ,f3Z)
_(cPZ,oZZ)
_(fOZ,cPZ)
_(xMZ,fOZ)
return xMZ
}
tIZ.wxXCkey=2
_2z(z,16,eJZ,oFZ,cEZ,gg,tIZ,'item','index','{{item.bookId}}')
return lGZ
}
hCZ.wxXCkey=2
_2z(z,14,oDZ,e,s,gg,hCZ,'bookListData','idx','{{idx}}')
_(a4Y,cBZ)
var t5Y=_v()
_(a4Y,t5Y)
if(_oz(z,39,e,s,gg)){t5Y.wxVkey=1
var h5Z=_mz(z,'nodata',['imageUrl',40,'subTitle',1,'title',2],[],e,s,gg)
var o6Z=_v()
_(h5Z,o6Z)
if(_oz(z,43,e,s,gg)){o6Z.wxVkey=1
var c7Z=_mz(z,'view',['bindtap',44,'class',1],[],e,s,gg)
var o8Z=_oz(z,46,e,s,gg)
_(c7Z,o8Z)
_(o6Z,c7Z)
}
o6Z.wxXCkey=1
_(t5Y,h5Z)
}
t5Y.wxXCkey=1
t5Y.wxXCkey=3
_(r,a4Y)
return r
}
e_[x[50]]={f:m50,j:[],i:[],ti:[],ic:[]}
d_[x[51]]={}
var m51=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_52()
var a0Z=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var eB1=_mz(z,'view',['class',2,'style',1],[],e,s,gg)
var bC1=_mz(z,'view',['class',4,'style',1],[],e,s,gg)
var oD1=_v()
_(bC1,oD1)
if(_oz(z,6,e,s,gg)){oD1.wxVkey=1
var xE1=_mz(z,'view',['bindtap',7,'class',1],[],e,s,gg)
_(oD1,xE1)
}
var oF1=_n('view')
_rz(z,oF1,'class',9,e,s,gg)
var fG1=_oz(z,10,e,s,gg)
_(oF1,fG1)
_(bC1,oF1)
oD1.wxXCkey=1
_(eB1,bC1)
var cH1=_mz(z,'view',['class',11,'style',1],[],e,s,gg)
var hI1=_v()
_(cH1,hI1)
if(_oz(z,13,e,s,gg)){hI1.wxVkey=1
var oJ1=_mz(z,'view',['bindtap',14,'class',1,'data-edit',2],[],e,s,gg)
var cK1=_oz(z,17,e,s,gg)
_(oJ1,cK1)
_(hI1,oJ1)
}
else{hI1.wxVkey=2
var oL1=_mz(z,'view',['bindtap',18,'class',1,'data-edit',2],[],e,s,gg)
var lM1=_oz(z,21,e,s,gg)
_(oL1,lM1)
_(hI1,oL1)
}
hI1.wxXCkey=1
_(eB1,cH1)
_(a0Z,eB1)
var aN1=_n('view')
_rz(z,aN1,'class',22,e,s,gg)
var tO1=_v()
_(aN1,tO1)
var eP1=function(oR1,bQ1,xS1,gg){
var fU1=_v()
_(xS1,fU1)
var cV1=function(oX1,hW1,cY1,gg){
var l11=_mz(z,'view',['bindtap',29,'class',1,'data-bookid',2,'data-collected',3,'data-idx',4,'data-index',5],[],oX1,hW1,gg)
var a21=_n('view')
_rz(z,a21,'class',35,oX1,hW1,gg)
var t31=_mz(z,'image',['class',36,'src',1],[],oX1,hW1,gg)
_(a21,t31)
var e41=_n('view')
_rz(z,e41,'class',38,oX1,hW1,gg)
var o61=_n('view')
_rz(z,o61,'class',39,oX1,hW1,gg)
var x71=_oz(z,40,oX1,hW1,gg)
_(o61,x71)
_(e41,o61)
var b51=_v()
_(e41,b51)
if(_oz(z,41,oX1,hW1,gg)){b51.wxVkey=1
var o81=_n('view')
_rz(z,o81,'class',42,oX1,hW1,gg)
var f91=_oz(z,43,oX1,hW1,gg)
_(o81,f91)
_(b51,o81)
var c01=_n('view')
_rz(z,c01,'class',44,oX1,hW1,gg)
var hA2=_v()
_(c01,hA2)
if(_oz(z,45,oX1,hW1,gg)){hA2.wxVkey=1
var oB2=_n('text')
var cC2=_oz(z,46,oX1,hW1,gg)
_(oB2,cC2)
_(hA2,oB2)
}
var oD2=_oz(z,47,oX1,hW1,gg)
_(c01,oD2)
hA2.wxXCkey=1
_(b51,c01)
}
else{b51.wxVkey=2
var lE2=_n('view')
_rz(z,lE2,'class',48,oX1,hW1,gg)
var aF2=_oz(z,49,oX1,hW1,gg)
_(lE2,aF2)
_(b51,lE2)
}
b51.wxXCkey=1
_(a21,e41)
_(l11,a21)
var tG2=_n('view')
_rz(z,tG2,'class',50,oX1,hW1,gg)
var eH2=_v()
_(tG2,eH2)
if(_oz(z,51,oX1,hW1,gg)){eH2.wxVkey=1
var oJ2=_n('view')
_rz(z,oJ2,'class',52,oX1,hW1,gg)
_(eH2,oJ2)
}
var bI2=_v()
_(tG2,bI2)
if(_oz(z,53,oX1,hW1,gg)){bI2.wxVkey=1
var xK2=_v()
_(bI2,xK2)
if(_oz(z,54,oX1,hW1,gg)){xK2.wxVkey=1
var oL2=_mz(z,'view',['catchtap',55,'class',1,'data-id',2,'data-idx',3,'data-index',4],[],oX1,hW1,gg)
var fM2=_oz(z,60,oX1,hW1,gg)
_(oL2,fM2)
_(xK2,oL2)
}
else{xK2.wxVkey=2
var cN2=_n('view')
_rz(z,cN2,'class',61,oX1,hW1,gg)
var hO2=_oz(z,62,oX1,hW1,gg)
_(cN2,hO2)
_(xK2,cN2)
}
xK2.wxXCkey=1
}
eH2.wxXCkey=1
bI2.wxXCkey=1
_(l11,tG2)
_(cY1,l11)
return cY1
}
fU1.wxXCkey=2
_2z(z,27,cV1,oR1,bQ1,gg,fU1,'item','index','{{item.bookId}}')
return xS1
}
tO1.wxXCkey=2
_2z(z,25,eP1,e,s,gg,tO1,'bookListData','idx','{{idx}}')
_(a0Z,aN1)
var oP2=_mz(z,'delete-btn',['bindclick',63,'length',1,'show',2],[],e,s,gg)
_(a0Z,oP2)
var tA1=_v()
_(a0Z,tA1)
if(_oz(z,66,e,s,gg)){tA1.wxVkey=1
var cQ2=_mz(z,'nodata',['imageUrl',67,'subTitle',1,'title',2],[],e,s,gg)
var oR2=_v()
_(cQ2,oR2)
if(_oz(z,70,e,s,gg)){oR2.wxVkey=1
var lS2=_mz(z,'view',['bindtap',71,'class',1],[],e,s,gg)
var aT2=_oz(z,73,e,s,gg)
_(lS2,aT2)
_(oR2,lS2)
}
oR2.wxXCkey=1
_(tA1,cQ2)
}
var tU2=_mz(z,'modal',['bindcancel',74,'bindconfirm',1,'show',2,'title',3],[],e,s,gg)
_(a0Z,tU2)
var eV2=_mz(z,'modal',['bindcancel',78,'bindconfirm',1,'show',2,'title',3],[],e,s,gg)
_(a0Z,eV2)
tA1.wxXCkey=1
tA1.wxXCkey=3
_(r,a0Z)
return r
}
e_[x[51]]={f:m51,j:[],i:[],ti:[],ic:[]}
d_[x[52]]={}
var m52=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_53()
var c22=_n('view')
_rz(z,c22,'class',0,e,s,gg)
var o62=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var l72=_mz(z,'view',['class',3,'style',1],[],e,s,gg)
_(o62,l72)
var a82=_mz(z,'view',['class',5,'style',1],[],e,s,gg)
var t92=_v()
_(a82,t92)
if(_oz(z,7,e,s,gg)){t92.wxVkey=1
var bA3=_mz(z,'view',['bindtap',8,'class',1,'style',2],[],e,s,gg)
var oB3=_mz(z,'image',['src',11,'style',1],[],e,s,gg)
_(bA3,oB3)
_(t92,bA3)
}
var xC3=_mz(z,'view',['class',13,'style',1],[],e,s,gg)
var oD3=_v()
_(xC3,oD3)
if(_oz(z,15,e,s,gg)){oD3.wxVkey=1
var cF3=_n('view')
_rz(z,cF3,'class',16,e,s,gg)
var hG3=_oz(z,17,e,s,gg)
_(cF3,hG3)
_(oD3,cF3)
var fE3=_v()
_(oD3,fE3)
if(_oz(z,18,e,s,gg)){fE3.wxVkey=1
var oH3=_mz(z,'view',['bindtap',19,'class',1],[],e,s,gg)
var cI3=_oz(z,21,e,s,gg)
_(oH3,cI3)
_(fE3,oH3)
}
fE3.wxXCkey=1
}
else{oD3.wxVkey=2
var oJ3=_n('view')
_rz(z,oJ3,'class',22,e,s,gg)
var lK3=_oz(z,23,e,s,gg)
_(oJ3,lK3)
_(oD3,oJ3)
}
oD3.wxXCkey=1
_(a82,xC3)
var e02=_v()
_(a82,e02)
if(_oz(z,24,e,s,gg)){e02.wxVkey=1
var aL3=_mz(z,'view',['class',25,'style',1],[],e,s,gg)
var tM3=_v()
_(aL3,tM3)
if(_oz(z,27,e,s,gg)){tM3.wxVkey=1
var eN3=_v()
_(tM3,eN3)
if(_oz(z,28,e,s,gg)){eN3.wxVkey=1
var bO3=_mz(z,'view',['bindtap',29,'class',1],[],e,s,gg)
var oP3=_oz(z,31,e,s,gg)
_(bO3,oP3)
_(eN3,bO3)
}
else{eN3.wxVkey=2
var xQ3=_mz(z,'view',['catchtap',32,'class',1],[],e,s,gg)
var oR3=_v()
_(xQ3,oR3)
if(_oz(z,34,e,s,gg)){oR3.wxVkey=1
var hU3=_n('view')
_rz(z,hU3,'class',35,e,s,gg)
var oV3=_n('view')
_rz(z,oV3,'class',36,e,s,gg)
var cW3=_oz(z,37,e,s,gg)
_(oV3,cW3)
_(hU3,oV3)
var oX3=_mz(z,'view',['catchtap',38,'class',1],[],e,s,gg)
var lY3=_n('view')
_rz(z,lY3,'class',40,e,s,gg)
_(oX3,lY3)
_(hU3,oX3)
_(oR3,hU3)
}
var fS3=_v()
_(xQ3,fS3)
if(_oz(z,41,e,s,gg)){fS3.wxVkey=1
var aZ3=_n('view')
_rz(z,aZ3,'class',42,e,s,gg)
_(fS3,aZ3)
}
var cT3=_v()
_(xQ3,cT3)
if(_oz(z,43,e,s,gg)){cT3.wxVkey=1
var t13=_n('view')
_rz(z,t13,'class',44,e,s,gg)
var e23=_n('view')
_rz(z,e23,'class',45,e,s,gg)
_(t13,e23)
var b33=_mz(z,'view',['catchtap',46,'class',1,'data-edit',2],[],e,s,gg)
var o43=_n('view')
_rz(z,o43,'class',49,e,s,gg)
_(b33,o43)
var x53=_n('view')
_rz(z,x53,'class',50,e,s,gg)
var o63=_oz(z,51,e,s,gg)
_(x53,o63)
_(b33,x53)
_(t13,b33)
var f73=_n('view')
_rz(z,f73,'class',52,e,s,gg)
_(t13,f73)
var c83=_mz(z,'view',['catchtap',53,'class',1],[],e,s,gg)
var o03=_n('view')
_rz(z,o03,'class',55,e,s,gg)
_(c83,o03)
var cA4=_n('view')
_rz(z,cA4,'class',56,e,s,gg)
var oB4=_oz(z,57,e,s,gg)
_(cA4,oB4)
_(c83,cA4)
var h93=_v()
_(c83,h93)
if(_oz(z,58,e,s,gg)){h93.wxVkey=1
var lC4=_n('view')
_rz(z,lC4,'class',59,e,s,gg)
_(h93,lC4)
}
h93.wxXCkey=1
_(t13,c83)
_(cT3,t13)
}
oR3.wxXCkey=1
fS3.wxXCkey=1
cT3.wxXCkey=1
_(eN3,xQ3)
}
eN3.wxXCkey=1
}
else{tM3.wxVkey=2
var aD4=_mz(z,'view',['bindtap',60,'class',1,'data-edit',2],[],e,s,gg)
var tE4=_oz(z,63,e,s,gg)
_(aD4,tE4)
_(tM3,aD4)
}
tM3.wxXCkey=1
_(e02,aL3)
}
t92.wxXCkey=1
e02.wxXCkey=1
_(o62,a82)
_(c22,o62)
var eF4=_mz(z,'view',['class',64,'style',1],[],e,s,gg)
_(c22,eF4)
var h32=_v()
_(c22,h32)
if(_oz(z,66,e,s,gg)){h32.wxVkey=1
var bG4=_n('view')
_rz(z,bG4,'style',67,e,s,gg)
_(h32,bG4)
}
else{h32.wxVkey=2
var oH4=_n('view')
_rz(z,oH4,'class',68,e,s,gg)
var xI4=_v()
_(oH4,xI4)
if(_oz(z,69,e,s,gg)){xI4.wxVkey=1
var oJ4=_n('view')
_rz(z,oJ4,'class',70,e,s,gg)
var fK4=_n('view')
_rz(z,fK4,'class',71,e,s,gg)
var cL4=_oz(z,72,e,s,gg)
_(fK4,cL4)
_(oJ4,fK4)
var hM4=_mz(z,'view',['bindtap',73,'class',1],[],e,s,gg)
var oN4=_oz(z,75,e,s,gg)
_(hM4,oN4)
_(oJ4,hM4)
_(xI4,oJ4)
}
var cO4=_n('view')
_rz(z,cO4,'class',76,e,s,gg)
var oP4=_v()
_(cO4,oP4)
if(_oz(z,77,e,s,gg)){oP4.wxVkey=1
var lQ4=_mz(z,'view',['bindtap',78,'class',1,'data-edit',2],[],e,s,gg)
var aR4=_oz(z,81,e,s,gg)
_(lQ4,aR4)
_(oP4,lQ4)
}
else{oP4.wxVkey=2
var tS4=_mz(z,'view',['bindtap',82,'class',1,'data-edit',2],[],e,s,gg)
var eT4=_oz(z,85,e,s,gg)
_(tS4,eT4)
_(oP4,tS4)
}
oP4.wxXCkey=1
_(oH4,cO4)
xI4.wxXCkey=1
_(h32,oH4)
}
var o42=_v()
_(c22,o42)
if(_oz(z,86,e,s,gg)){o42.wxVkey=1
var bU4=_n('view')
_rz(z,bU4,'class',87,e,s,gg)
var xW4=_v()
_(bU4,xW4)
var oX4=function(cZ4,fY4,h14,gg){
var c34=_v()
_(h14,c34)
var o44=function(a64,l54,t74,gg){
var b94=_mz(z,'view',['bindtap',94,'class',1,'data-bookid',2,'data-idx',3,'data-index',4,'data-status',5],[],a64,l54,gg)
var o04=_n('view')
_rz(z,o04,'class',100,a64,l54,gg)
var oB5=_mz(z,'image',['class',101,'src',1],[],a64,l54,gg)
_(o04,oB5)
var xA5=_v()
_(o04,xA5)
if(_oz(z,103,a64,l54,gg)){xA5.wxVkey=1
var fC5=_n('view')
_rz(z,fC5,'class',104,a64,l54,gg)
_(xA5,fC5)
}
var cD5=_mz(z,'image',['class',105,'src',1],[],a64,l54,gg)
_(o04,cD5)
xA5.wxXCkey=1
_(b94,o04)
var hE5=_n('view')
_rz(z,hE5,'class',107,a64,l54,gg)
var oF5=_oz(z,108,a64,l54,gg)
_(hE5,oF5)
_(b94,hE5)
var cG5=_n('view')
_rz(z,cG5,'class',109,a64,l54,gg)
var oH5=_v()
_(cG5,oH5)
if(_oz(z,110,a64,l54,gg)){oH5.wxVkey=1
var lI5=_n('text')
var aJ5=_oz(z,111,a64,l54,gg)
_(lI5,aJ5)
_(oH5,lI5)
}
oH5.wxXCkey=1
_(b94,cG5)
_(t74,b94)
return t74
}
c34.wxXCkey=2
_2z(z,92,o44,cZ4,fY4,gg,c34,'item','index','{{item.bookId}}')
return h14
}
xW4.wxXCkey=2
_2z(z,90,oX4,e,s,gg,xW4,'bookListData','idx','{{idx}}')
var oV4=_v()
_(bU4,oV4)
if(_oz(z,112,e,s,gg)){oV4.wxVkey=1
var tK5=_mz(z,'view',['bindtap',113,'class',1],[],e,s,gg)
var eL5=_n('view')
_rz(z,eL5,'class',115,e,s,gg)
var bM5=_mz(z,'image',['class',116,'src',1],[],e,s,gg)
_(eL5,bM5)
_(tK5,eL5)
var oN5=_n('view')
_rz(z,oN5,'class',118,e,s,gg)
var xO5=_oz(z,119,e,s,gg)
_(oN5,xO5)
_(tK5,oN5)
_(oV4,tK5)
}
oV4.wxXCkey=1
_(o42,bU4)
}
var oP5=_mz(z,'delete-btn',['bindclick',120,'length',1,'show',2],[],e,s,gg)
_(c22,oP5)
var c52=_v()
_(c22,c52)
if(_oz(z,123,e,s,gg)){c52.wxVkey=1
var fQ5=_mz(z,'nodata',['imageUrl',124,'subTitle',1,'title',2],[],e,s,gg)
var cR5=_v()
_(fQ5,cR5)
if(_oz(z,127,e,s,gg)){cR5.wxVkey=1
var oT5=_mz(z,'view',['bindtap',128,'class',1],[],e,s,gg)
var cU5=_oz(z,130,e,s,gg)
_(oT5,cU5)
_(cR5,oT5)
}
var hS5=_v()
_(fQ5,hS5)
if(_oz(z,131,e,s,gg)){hS5.wxVkey=1
var oV5=_mz(z,'view',['bindtap',132,'class',1],[],e,s,gg)
var lW5=_oz(z,134,e,s,gg)
_(oV5,lW5)
_(hS5,oV5)
}
cR5.wxXCkey=1
hS5.wxXCkey=1
_(c52,fQ5)
}
var aX5=_mz(z,'modal',['bindcancel',135,'bindconfirm',1,'show',2,'title',3],[],e,s,gg)
_(c22,aX5)
var tY5=_mz(z,'modal',['bindcancel',139,'bindconfirm',1,'show',2,'title',3],[],e,s,gg)
_(c22,tY5)
h32.wxXCkey=1
o42.wxXCkey=1
c52.wxXCkey=1
c52.wxXCkey=3
_(r,c22)
var eZ5=_mz(z,'welfare-aside',['bind:reportAsideMC',143,'navHeight',1,'pageSource',2],[],e,s,gg)
_(r,eZ5)
var b15=_n('view')
_rz(z,b15,'hidden',146,e,s,gg)
var o25=_v()
_(b15,o25)
if(_oz(z,147,e,s,gg)){o25.wxVkey=1
var x35=_mz(z,'view',['bindtap',148,'class',1],[],e,s,gg)
var o45=_n('view')
_rz(z,o45,'class',150,e,s,gg)
var f55=_n('text')
_rz(z,f55,'class',151,e,s,gg)
var c65=_oz(z,152,e,s,gg)
_(f55,c65)
_(o45,f55)
var h75=_n('view')
_rz(z,h75,'class',153,e,s,gg)
var o85=_oz(z,154,e,s,gg)
_(h75,o85)
_(o45,h75)
_(x35,o45)
_(o25,x35)
}
var c95=_n('novel-tab-bar')
_rz(z,c95,'bind:triggerLxReport',155,e,s,gg)
_(b15,c95)
o25.wxXCkey=1
_(r,b15)
var oX2=_v()
_(r,oX2)
if(_oz(z,156,e,s,gg)){oX2.wxVkey=1
var o05=_mz(z,'bookstoreLeaveModal',['bind:hideModal',157,'bind:navBack',1],[],e,s,gg)
_(oX2,o05)
}
var xY2=_v()
_(r,xY2)
if(_oz(z,159,e,s,gg)){xY2.wxVkey=1
var lA6=_mz(z,'updatePushModal',['bind:closeUpdatePushModal',160,'token',1],[],e,s,gg)
_(xY2,lA6)
}
var oZ2=_v()
_(r,oZ2)
if(_oz(z,162,e,s,gg)){oZ2.wxVkey=1
var aB6=_mz(z,'view',['catchtouchmove',163,'class',1],[],e,s,gg)
_(oZ2,aB6)
}
var f12=_v()
_(r,f12)
if(_oz(z,165,e,s,gg)){f12.wxVkey=1
var tC6=_mz(z,'scene-task-modal',['amount',166,'bind:closeSceneTaskModal',1,'compVisible',2,'entranceType',3,'isTabPage',4,'modalType',5,'showSceneTaskSubscribe',6,'sourcePageCid',7],[],e,s,gg)
_(f12,tC6)
}
oX2.wxXCkey=1
oX2.wxXCkey=3
xY2.wxXCkey=1
xY2.wxXCkey=3
oZ2.wxXCkey=1
f12.wxXCkey=1
f12.wxXCkey=3
return r
}
e_[x[52]]={f:m52,j:[],i:[],ti:[],ic:[]}
d_[x[53]]={}
var m53=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_54()
var oF6=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var xG6=_mz(z,'view',['class',2,'style',1],[],e,s,gg)
_(oF6,xG6)
var oH6=_mz(z,'view',['class',4,'style',1],[],e,s,gg)
var fI6=_n('view')
_rz(z,fI6,'class',6,e,s,gg)
var cJ6=_mz(z,'image',['bindtap',7,'class',1,'src',2],[],e,s,gg)
_(fI6,cJ6)
_(oH6,fI6)
_(oF6,oH6)
_(r,oF6)
var bE6=_v()
_(r,bE6)
if(_oz(z,10,e,s,gg)){bE6.wxVkey=1
var hK6=_n('view')
var oL6=_n('view')
_rz(z,oL6,'class',11,e,s,gg)
_(hK6,oL6)
var cM6=_n('view')
var oN6=_n('view')
_rz(z,oN6,'class',12,e,s,gg)
var lO6=_mz(z,'view',['class',13,'style',1],[],e,s,gg)
var aP6=_oz(z,15,e,s,gg)
_(lO6,aP6)
_(oN6,lO6)
var tQ6=_n('view')
_rz(z,tQ6,'class',16,e,s,gg)
var eR6=_oz(z,17,e,s,gg)
_(tQ6,eR6)
_(oN6,tQ6)
_(cM6,oN6)
var bS6=_n('view')
_rz(z,bS6,'class',18,e,s,gg)
var oT6=_v()
_(bS6,oT6)
var xU6=function(fW6,oV6,cX6,gg){
var oZ6=_n('view')
_rz(z,oZ6,'class',21,fW6,oV6,gg)
var c16=_n('view')
_rz(z,c16,'class',22,fW6,oV6,gg)
var o26=_oz(z,23,fW6,oV6,gg)
_(c16,o26)
_(oZ6,c16)
var l36=_n('view')
_rz(z,l36,'class',24,fW6,oV6,gg)
var t56=_v()
_(l36,t56)
var e66=function(o86,b76,x96,gg){
var fA7=_mz(z,'view',['bindtap',27,'class',1,'data-cate-en-title',2,'data-cate-title',3,'data-id',4,'data-item-name',5,'data-status',6,'data-sub-index',7],[],o86,b76,gg)
var cB7=_oz(z,35,o86,b76,gg)
_(fA7,cB7)
_(x96,fA7)
return x96
}
t56.wxXCkey=2
_2z(z,26,e66,fW6,oV6,gg,t56,'subItem','index','')
var a46=_v()
_(l36,a46)
if(_oz(z,36,fW6,oV6,gg)){a46.wxVkey=1
var hC7=_n('view')
_rz(z,hC7,'class',37,fW6,oV6,gg)
_(a46,hC7)
}
a46.wxXCkey=1
_(oZ6,l36)
_(cX6,oZ6)
return cX6
}
oT6.wxXCkey=2
_2z(z,20,xU6,e,s,gg,oT6,'item','subIndex','')
var oD7=_n('view')
_rz(z,oD7,'class',38,e,s,gg)
_(bS6,oD7)
_(cM6,bS6)
var cE7=_n('view')
_rz(z,cE7,'class',39,e,s,gg)
var oF7=_mz(z,'view',['bindtap',40,'class',1],[],e,s,gg)
var lG7=_oz(z,42,e,s,gg)
_(oF7,lG7)
_(cE7,oF7)
var aH7=_mz(z,'view',['bindtap',43,'class',1],[],e,s,gg)
var tI7=_oz(z,45,e,s,gg)
_(aH7,tI7)
var eJ7=_n('text')
_rz(z,eJ7,'class',46,e,s,gg)
var bK7=_oz(z,47,e,s,gg)
_(eJ7,bK7)
_(aH7,eJ7)
_(cE7,aH7)
_(cM6,cE7)
_(hK6,cM6)
_(bE6,hK6)
}
else{bE6.wxVkey=2
var oL7=_n('view')
_rz(z,oL7,'style',48,e,s,gg)
var xM7=_mz(z,'nodata',['imageUrl',49,'subTitle',1,'title',2,'top',3],[],e,s,gg)
var oN7=_mz(z,'view',['bindtap',53,'class',1],[],e,s,gg)
var fO7=_oz(z,55,e,s,gg)
_(oN7,fO7)
_(xM7,oN7)
_(oL7,xM7)
_(bE6,oL7)
}
bE6.wxXCkey=1
bE6.wxXCkey=3
return r
}
e_[x[53]]={f:m53,j:[],i:[],ti:[],ic:[]}
d_[x[54]]={}
var m54=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_55()
var lU7=_mz(z,'view',['class',0,'hidden',1,'style',1],[],e,s,gg)
var aV7=_mz(z,'view',['class',3,'style',1],[],e,s,gg)
_(lU7,aV7)
var tW7=_mz(z,'view',['class',5,'style',1],[],e,s,gg)
var eX7=_n('view')
_rz(z,eX7,'class',7,e,s,gg)
var bY7=_mz(z,'image',['bindtap',8,'src',1,'style',2],[],e,s,gg)
_(eX7,bY7)
_(tW7,eX7)
_(lU7,tW7)
_(r,lU7)
var oZ7=_n('view')
_rz(z,oZ7,'hidden',11,e,s,gg)
var x17=_mz(z,'select-taste',['bind:hideTasteEvent',12,'bind:trigerNavBack',1,'fmpStartTime',2,'shouldAttach',3],[],e,s,gg)
_(oZ7,x17)
_(r,oZ7)
var o27=_n('view')
_rz(z,o27,'hidden',16,e,s,gg)
var f37=_mz(z,'view',['class',17,'style',1],[],e,s,gg)
var c47=_mz(z,'view',['class',19,'style',1],[],e,s,gg)
_(f37,c47)
var h57=_mz(z,'view',['class',21,'style',1],[],e,s,gg)
var o67=_n('view')
_rz(z,o67,'class',23,e,s,gg)
var c77=_mz(z,'image',['bindtap',24,'src',1,'style',2],[],e,s,gg)
_(o67,c77)
_(h57,o67)
var o87=_n('index-search-bar')
_rz(z,o87,'bind:triggerSendReport',27,e,s,gg)
_(h57,o87)
_(f37,h57)
_(o27,f37)
var l97=_mz(z,'view',['class',28,'style',1],[],e,s,gg)
_(o27,l97)
var a07=_n('view')
_rz(z,a07,'class',30,e,s,gg)
var eB8=_n('view')
_rz(z,eB8,'class',31,e,s,gg)
_(a07,eB8)
var bC8=_n('view')
_rz(z,bC8,'class',32,e,s,gg)
_(a07,bC8)
var oD8=_mz(z,'rank-list',['bind:triggerLxReport',33,'bind:triggerPerformanceReport',1,'bind:triggerTabChange',2,'novelScene',3,'rankBookRefreshTag',4,'tabRefreshTag',5],[],e,s,gg)
_(a07,oD8)
var tA8=_v()
_(a07,tA8)
if(_oz(z,39,e,s,gg)){tA8.wxVkey=1
var xE8=_mz(z,'highScoreCard',['bind:goBookHighScore',40,'bind:triggerLxReport',1,'pureCurrentTabTitle',2,'pureHighScoreBookList',3,'pureHighScoreGlobalId',4,'pureNovelScene',5],[],e,s,gg)
_(tA8,xE8)
}
var oF8=_n('view')
_rz(z,oF8,'class',46,e,s,gg)
var fG8=_n('view')
_rz(z,fG8,'class',47,e,s,gg)
var cH8=_n('view')
_rz(z,cH8,'class',48,e,s,gg)
var hI8=_n('view')
_rz(z,hI8,'class',49,e,s,gg)
var oJ8=_oz(z,50,e,s,gg)
_(hI8,oJ8)
_(cH8,hI8)
var cK8=_mz(z,'view',['bindtap',51,'class',1],[],e,s,gg)
var oL8=_n('view')
_rz(z,oL8,'class',53,e,s,gg)
var lM8=_oz(z,54,e,s,gg)
_(oL8,lM8)
_(cK8,oL8)
var aN8=_mz(z,'image',['class',55,'src',1],[],e,s,gg)
_(cK8,aN8)
_(cH8,cK8)
_(fG8,cH8)
var tO8=_mz(z,'view',['class',57,'style',1],[],e,s,gg)
var eP8=_v()
_(tO8,eP8)
if(_oz(z,59,e,s,gg)){eP8.wxVkey=1
var bQ8=_v()
_(eP8,bQ8)
var oR8=function(oT8,xS8,fU8,gg){
var hW8=_mz(z,'view',['class',62,'id',1],[],oT8,xS8,gg)
var oX8=_v()
_(hW8,oX8)
if(_oz(z,64,oT8,xS8,gg)){oX8.wxVkey=1
var cY8=_v()
_(oX8,cY8)
var oZ8=function(a28,l18,t38,gg){
var b58=_mz(z,'recommend-list-book',['bindtap',69,'bookInfo',1,'class',2,'data-book-id',3,'data-collected',4,'data-index',5],[],a28,l18,gg)
_(t38,b58)
return t38
}
cY8.wxXCkey=4
_2z(z,67,oZ8,oT8,xS8,gg,cY8,'bookInfo','bookIndex','bookIndex')
}
else{oX8.wxVkey=2
var o68=_n('view')
_rz(z,o68,'style',75,oT8,xS8,gg)
_(oX8,o68)
}
oX8.wxXCkey=1
oX8.wxXCkey=3
_(fU8,hW8)
return fU8
}
bQ8.wxXCkey=4
_2z(z,60,oR8,e,s,gg,bQ8,'item','index','index')
var x78=_mz(z,'view',['bindtap',76,'class',1],[],e,s,gg)
var o88=_oz(z,78,e,s,gg)
_(x78,o88)
_(eP8,x78)
}
else if(_oz(z,79,e,s,gg)){eP8.wxVkey=2
var f98=_mz(z,'nodata',['imageUrl',80,'subTitle',1,'title',2,'top',3],[],e,s,gg)
var c08=_mz(z,'view',['bindtap',84,'class',1],[],e,s,gg)
var hA9=_oz(z,86,e,s,gg)
_(c08,hA9)
_(f98,c08)
_(eP8,f98)
}
eP8.wxXCkey=1
eP8.wxXCkey=3
eP8.wxXCkey=3
_(fG8,tO8)
_(oF8,fG8)
_(a07,oF8)
tA8.wxXCkey=1
tA8.wxXCkey=3
_(o27,a07)
_(r,o27)
var hQ7=_v()
_(r,hQ7)
if(_oz(z,87,e,s,gg)){hQ7.wxVkey=1
var oB9=_n('view')
_rz(z,oB9,'class',88,e,s,gg)
var cC9=_mz(z,'readingBanner',['bannerInfo',89,'bind:bannerMcUpload',1,'bind:hideBanner',2,'bind:jumpToReaderInComp',3],[],e,s,gg)
_(oB9,cC9)
_(hQ7,oB9)
}
var oD9=_n('view')
_rz(z,oD9,'hidden',93,e,s,gg)
var lE9=_mz(z,'novel-tab-bar',['bind:triggerLxReport',94,'class',1],[],e,s,gg)
_(oD9,lE9)
_(r,oD9)
var aF9=_mz(z,'welfare-aside',['bind:reportAsideMC',96,'navHeight',1,'pageSource',2,'showReadingBanner',3],[],e,s,gg)
_(r,aF9)
var oR7=_v()
_(r,oR7)
if(_oz(z,100,e,s,gg)){oR7.wxVkey=1
var tG9=_mz(z,'bookstoreLeaveModal',['bind:hideModal',101,'bind:navBack',1,'bind:triggerLxUpload',2,'novelScene',3],[],e,s,gg)
_(oR7,tG9)
}
var cS7=_v()
_(r,cS7)
if(_oz(z,105,e,s,gg)){cS7.wxVkey=1
var eH9=_mz(z,'audioPlayer',['albumZIndex',106,'hideBottomConfig',1,'id',2,'listenPageInfo',3,'playerZIndex',4,'showListenBtn',5,'showPlayerAndInit',6,'themeName',7],[],e,s,gg)
_(cS7,eH9)
}
var oT7=_v()
_(r,oT7)
if(_oz(z,114,e,s,gg)){oT7.wxVkey=1
var bI9=_mz(z,'scene-task-modal',['amount',115,'bind:closeSceneTaskModal',1,'compVisible',2,'entranceType',3,'isTabPage',4,'modalType',5,'sourcePageCid',6],[],e,s,gg)
_(oT7,bI9)
}
hQ7.wxXCkey=1
hQ7.wxXCkey=3
oR7.wxXCkey=1
oR7.wxXCkey=3
cS7.wxXCkey=1
cS7.wxXCkey=3
oT7.wxXCkey=1
oT7.wxXCkey=3
return r
}
e_[x[54]]={f:m54,j:[],i:[],ti:[],ic:[]}
d_[x[55]]={}
var m55=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_56()
var xK9=_n('view')
_rz(z,xK9,'class',0,e,s,gg)
var oL9=_v()
_(xK9,oL9)
var fM9=function(hO9,cN9,oP9,gg){
var oR9=_n('view')
var lS9=_n('view')
_rz(z,lS9,'class',2,hO9,cN9,gg)
var aT9=_oz(z,3,hO9,cN9,gg)
_(lS9,aT9)
_(oR9,lS9)
var tU9=_n('view')
_rz(z,tU9,'class',4,hO9,cN9,gg)
var eV9=_oz(z,5,hO9,cN9,gg)
_(tU9,eV9)
_(oR9,tU9)
_(oP9,oR9)
return oP9
}
oL9.wxXCkey=2
_2z(z,1,fM9,e,s,gg,oL9,'item','index','')
_(r,xK9)
return r
}
e_[x[55]]={f:m55,j:[],i:[],ti:[],ic:[]}
d_[x[56]]={}
var m56=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_57()
return r
}
e_[x[56]]={f:m56,j:[],i:[],ti:[],ic:[]}
d_[x[57]]={}
var m57=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_58()
return r
}
e_[x[57]]={f:m57,j:[],i:[],ti:[],ic:[]}
d_[x[58]]={}
var m58=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_59()
return r
}
e_[x[58]]={f:m58,j:[],i:[],ti:[],ic:[]}
d_[x[59]]={}
var m59=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_60()
return r
}
e_[x[59]]={f:m59,j:[],i:[],ti:[],ic:[]}
d_[x[60]]={}
var m60=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_61()
var c29=_v()
_(r,c29)
if(_oz(z,0,e,s,gg)){c29.wxVkey=1
var bA0=_v()
_(c29,bA0)
if(_oz(z,1,e,s,gg)){bA0.wxVkey=1
var cF0=_mz(z,'view',['class',2,'hidden',1,'style',2],[],e,s,gg)
var hG0=_n('view')
_rz(z,hG0,'style',5,e,s,gg)
_(cF0,hG0)
var oH0=_n('view')
_rz(z,oH0,'class',6,e,s,gg)
var cI0=_mz(z,'image',['bindtap',7,'class',1,'src',2],[],e,s,gg)
_(oH0,cI0)
var oJ0=_n('view')
_rz(z,oJ0,'class',10,e,s,gg)
var lK0=_v()
_(oJ0,lK0)
if(_oz(z,11,e,s,gg)){lK0.wxVkey=1
var tM0=_mz(z,'view',['catchtap',12,'class',1],[],e,s,gg)
var eN0=_mz(z,'view',['class',14,'style',1],[],e,s,gg)
var bO0=_oz(z,16,e,s,gg)
_(eN0,bO0)
_(tM0,eN0)
_(lK0,tM0)
}
else{lK0.wxVkey=2
var oP0=_mz(z,'view',['class',17,'style',1],[],e,s,gg)
var xQ0=_oz(z,19,e,s,gg)
_(oP0,xQ0)
_(lK0,oP0)
}
var aL0=_v()
_(oJ0,aL0)
if(_oz(z,20,e,s,gg)){aL0.wxVkey=1
var oR0=_mz(z,'button',['class',21,'openType',1],[],e,s,gg)
var fS0=_mz(z,'image',['class',23,'src',1],[],e,s,gg)
_(oR0,fS0)
_(aL0,oR0)
}
lK0.wxXCkey=1
aL0.wxXCkey=1
_(oH0,oJ0)
_(cF0,oH0)
_(bA0,cF0)
var cT0=_mz(z,'view',['class',25,'hidden',1,'style',2],[],e,s,gg)
var hU0=_n('view')
_rz(z,hU0,'style',28,e,s,gg)
_(cT0,hU0)
var oV0=_n('view')
_rz(z,oV0,'class',29,e,s,gg)
var cW0=_v()
_(oV0,cW0)
if(_oz(z,30,e,s,gg)){cW0.wxVkey=1
var oX0=_mz(z,'image',['class',31,'src',1],[],e,s,gg)
_(cW0,oX0)
var lY0=_n('view')
_rz(z,lY0,'class',33,e,s,gg)
var aZ0=_oz(z,34,e,s,gg)
_(lY0,aZ0)
_(cW0,lY0)
}
cW0.wxXCkey=1
_(cT0,oV0)
_(bA0,cT0)
}
else{bA0.wxVkey=2
var t10=_mz(z,'view',['class',35,'style',1],[],e,s,gg)
var e20=_n('view')
_rz(z,e20,'class',37,e,s,gg)
var o40=_mz(z,'view',['bindtap',38,'class',1],[],e,s,gg)
var x50=_mz(z,'image',['class',40,'src',1],[],e,s,gg)
_(o40,x50)
_(e20,o40)
var b30=_v()
_(e20,b30)
if(_oz(z,42,e,s,gg)){b30.wxVkey=1
var o60=_n('view')
_rz(z,o60,'class',43,e,s,gg)
var f70=_v()
_(o60,f70)
if(_oz(z,44,e,s,gg)){f70.wxVkey=1
var c80=_mz(z,'loginReminder',['bookId',45,'globalId',1,'themeConfig',2],[],e,s,gg)
_(f70,c80)
}
else{f70.wxVkey=2
var h90=_mz(z,'taskCapsule',['audioPlayerShow',48,'bind:triggerSendReport',1,'bind:triggerTokenInvalid',2,'bookId',3,'themeConfigName',4],[],e,s,gg)
_(f70,h90)
var o00=_mz(z,'couponGuide',['bind:getCouponInfo',53,'bind:saveTaskInfo',1,'bind:sendCoupon',2,'bind:showCouponTask',3,'bind:triggerTokenInvalid',4,'customHeight',5,'getGuideTag',6,'isMMP',7,'novelScene',8,'themeConfig',9],[],e,s,gg)
_(f70,o00)
}
f70.wxXCkey=1
f70.wxXCkey=3
f70.wxXCkey=3
_(b30,o60)
}
b30.wxXCkey=1
b30.wxXCkey=3
_(t10,e20)
_(bA0,t10)
}
var cAAB=_n('view')
var oBAB=_mz(z,'canvas',['bindtap',63,'bindtouchcancel',1,'bindtouchend',2,'bindtouchmove',3,'bindtouchstart',4,'canvasId',5,'class',6,'disableScroll',7,'height',8,'id',9,'style',10,'type',11,'width',12],[],e,s,gg)
_(cAAB,oBAB)
_(c29,cAAB)
var oB0=_v()
_(c29,oB0)
if(_oz(z,76,e,s,gg)){oB0.wxVkey=1
var lCAB=_mz(z,'view',['bindtap',77,'class',1,'style',2],[],e,s,gg)
var aDAB=_mz(z,'scroll-view',['bindscroll',80,'class',1,'scrollIntoView',2,'scrollTop',3,'scrollY',4],[],e,s,gg)
var tEAB=_n('view')
_rz(z,tEAB,'class',85,e,s,gg)
var eFAB=_v()
_(tEAB,eFAB)
if(_oz(z,86,e,s,gg)){eFAB.wxVkey=1
var oHAB=_n('view')
_rz(z,oHAB,'class',87,e,s,gg)
var xIAB=_mz(z,'view',['class',88,'style',1],[],e,s,gg)
_(oHAB,xIAB)
var oJAB=_mz(z,'view',['class',90,'style',1],[],e,s,gg)
_(oHAB,oJAB)
var fKAB=_mz(z,'image',['class',92,'src',1],[],e,s,gg)
_(oHAB,fKAB)
var cLAB=_n('view')
_rz(z,cLAB,'class',94,e,s,gg)
var hMAB=_oz(z,95,e,s,gg)
_(cLAB,hMAB)
_(oHAB,cLAB)
var oNAB=_n('view')
_rz(z,oNAB,'class',96,e,s,gg)
var cOAB=_oz(z,97,e,s,gg)
_(oNAB,cOAB)
_(oHAB,oNAB)
var oPAB=_n('view')
_rz(z,oPAB,'class',98,e,s,gg)
var lQAB=_n('view')
_rz(z,lQAB,'class',99,e,s,gg)
var aRAB=_mz(z,'view',['class',100,'style',1],[],e,s,gg)
var tSAB=_oz(z,102,e,s,gg)
_(aRAB,tSAB)
var eTAB=_mz(z,'text',['class',103,'style',1],[],e,s,gg)
var bUAB=_oz(z,105,e,s,gg)
_(eTAB,bUAB)
_(aRAB,eTAB)
_(lQAB,aRAB)
var oVAB=_mz(z,'view',['class',106,'style',1],[],e,s,gg)
var xWAB=_oz(z,108,e,s,gg)
_(oVAB,xWAB)
_(lQAB,oVAB)
_(oPAB,lQAB)
var oXAB=_n('view')
_rz(z,oXAB,'class',109,e,s,gg)
var fYAB=_mz(z,'view',['class',110,'style',1],[],e,s,gg)
var cZAB=_oz(z,112,e,s,gg)
_(fYAB,cZAB)
var h1AB=_mz(z,'text',['class',113,'style',1],[],e,s,gg)
var o2AB=_oz(z,115,e,s,gg)
_(h1AB,o2AB)
_(fYAB,h1AB)
_(oXAB,fYAB)
var c3AB=_mz(z,'view',['class',116,'style',1],[],e,s,gg)
var o4AB=_oz(z,118,e,s,gg)
_(c3AB,o4AB)
_(oXAB,c3AB)
_(oPAB,oXAB)
var l5AB=_n('view')
_rz(z,l5AB,'class',119,e,s,gg)
var a6AB=_mz(z,'view',['class',120,'style',1],[],e,s,gg)
var t7AB=_oz(z,122,e,s,gg)
_(a6AB,t7AB)
var e8AB=_mz(z,'text',['class',123,'style',1],[],e,s,gg)
var b9AB=_oz(z,125,e,s,gg)
_(e8AB,b9AB)
_(a6AB,e8AB)
_(l5AB,a6AB)
var o0AB=_mz(z,'view',['class',126,'style',1],[],e,s,gg)
var xABB=_oz(z,128,e,s,gg)
_(o0AB,xABB)
_(l5AB,o0AB)
_(oPAB,l5AB)
_(oHAB,oPAB)
var oBBB=_n('view')
_rz(z,oBBB,'class',129,e,s,gg)
_(oHAB,oBBB)
var fCBB=_mz(z,'view',['class',130,'style',1],[],e,s,gg)
var cDBB=_oz(z,132,e,s,gg)
_(fCBB,cDBB)
_(oHAB,fCBB)
var hEBB=_mz(z,'view',['class',133,'style',1],[],e,s,gg)
var oFBB=_oz(z,135,e,s,gg)
_(hEBB,oFBB)
_(oHAB,hEBB)
var cGBB=_mz(z,'view',['catchtap',136,'class',1],[],e,s,gg)
var oHBB=_mz(z,'image',['class',138,'src',1],[],e,s,gg)
_(cGBB,oHBB)
var lIBB=_mz(z,'view',['class',140,'style',1],[],e,s,gg)
var aJBB=_oz(z,142,e,s,gg)
_(lIBB,aJBB)
_(cGBB,lIBB)
_(oHAB,cGBB)
_(eFAB,oHAB)
var tKBB=_mz(z,'view',['class',143,'style',1],[],e,s,gg)
var eLBB=_mz(z,'image',['class',145,'src',1],[],e,s,gg)
_(tKBB,eLBB)
var bMBB=_n('view')
_rz(z,bMBB,'class',147,e,s,gg)
var oNBB=_oz(z,148,e,s,gg)
_(bMBB,oNBB)
_(tKBB,bMBB)
_(eFAB,tKBB)
}
var xOBB=_mz(z,'view',['class',149,'style',1],[],e,s,gg)
var oPBB=_oz(z,151,e,s,gg)
_(xOBB,oPBB)
_(tEAB,xOBB)
var fQBB=_mz(z,'view',['class',152,'id',1,'style',2],[],e,s,gg)
var cRBB=_v()
_(fQBB,cRBB)
var hSBB=function(cUBB,oTBB,oVBB,gg){
var aXBB=_mz(z,'view',['class',156,'id',1],[],cUBB,oTBB,gg)
var tYBB=_v()
_(aXBB,tYBB)
if(_oz(z,158,cUBB,oTBB,gg)){tYBB.wxVkey=1
var eZBB=_v()
_(tYBB,eZBB)
var b1BB=function(x3BB,o2BB,o4BB,gg){
var c6BB=_v()
_(o4BB,c6BB)
if(_oz(z,162,x3BB,o2BB,gg)){c6BB.wxVkey=1
var h7BB=_n('text')
_rz(z,h7BB,'id',163,x3BB,o2BB,gg)
var o8BB=_oz(z,164,x3BB,o2BB,gg)
_(h7BB,o8BB)
_(c6BB,h7BB)
}
else{c6BB.wxVkey=2
var c9BB=_oz(z,165,x3BB,o2BB,gg)
_(c6BB,c9BB)
}
c6BB.wxXCkey=1
return o4BB
}
eZBB.wxXCkey=2
_2z(z,161,b1BB,cUBB,oTBB,gg,eZBB,'singleText','idx','')
}
else{tYBB.wxVkey=2
var o0BB=_oz(z,166,cUBB,oTBB,gg)
_(tYBB,o0BB)
}
tYBB.wxXCkey=1
_(oVBB,aXBB)
return oVBB
}
cRBB.wxXCkey=2
_2z(z,155,hSBB,e,s,gg,cRBB,'item','index','')
_(tEAB,fQBB)
var bGAB=_v()
_(tEAB,bGAB)
if(_oz(z,167,e,s,gg)){bGAB.wxVkey=1
var lACB=_n('view')
_rz(z,lACB,'class',168,e,s,gg)
var aBCB=_v()
_(lACB,aBCB)
if(_oz(z,169,e,s,gg)){aBCB.wxVkey=1
var eDCB=_mz(z,'view',['catchtap',170,'class',1],[],e,s,gg)
var bECB=_oz(z,172,e,s,gg)
_(eDCB,bECB)
_(aBCB,eDCB)
}
else{aBCB.wxVkey=2
var oFCB=_mz(z,'view',['catchtap',173,'class',1],[],e,s,gg)
var xGCB=_oz(z,175,e,s,gg)
_(oFCB,xGCB)
_(aBCB,oFCB)
}
var oHCB=_mz(z,'view',['catchtap',176,'class',1],[],e,s,gg)
var fICB=_oz(z,178,e,s,gg)
_(oHCB,fICB)
_(lACB,oHCB)
var tCCB=_v()
_(lACB,tCCB)
if(_oz(z,179,e,s,gg)){tCCB.wxVkey=1
var cJCB=_mz(z,'view',['catchtap',180,'class',1],[],e,s,gg)
var hKCB=_oz(z,182,e,s,gg)
_(cJCB,hKCB)
_(tCCB,cJCB)
}
else{tCCB.wxVkey=2
var oLCB=_mz(z,'view',['catchtap',183,'class',1],[],e,s,gg)
var cMCB=_oz(z,185,e,s,gg)
_(oLCB,cMCB)
_(tCCB,oLCB)
}
aBCB.wxXCkey=1
tCCB.wxXCkey=1
_(bGAB,lACB)
}
var oNCB=_n('view')
_rz(z,oNCB,'class',186,e,s,gg)
_(tEAB,oNCB)
eFAB.wxXCkey=1
bGAB.wxXCkey=1
_(aDAB,tEAB)
_(lCAB,aDAB)
_(oB0,lCAB)
}
var xC0=_v()
_(c29,xC0)
if(_oz(z,187,e,s,gg)){xC0.wxVkey=1
var lOCB=_mz(z,'view',['class',188,'hidden',1],[],e,s,gg)
var aPCB=_n('view')
_rz(z,aPCB,'style',190,e,s,gg)
_(lOCB,aPCB)
var tQCB=_n('view')
_rz(z,tQCB,'class',191,e,s,gg)
var eRCB=_mz(z,'couponGuide',['bind:getCouponInfo',192,'bind:saveTaskInfo',1,'bind:sendCoupon',2,'bind:showCouponTask',3,'bind:triggerTokenInvalid',4,'customHeight',5,'getGuideTag',6,'isCanvasBelow',7,'isMMP',8,'novelScene',9,'themeConfig',10],[],e,s,gg)
_(tQCB,eRCB)
_(lOCB,tQCB)
_(xC0,lOCB)
}
var oD0=_v()
_(c29,oD0)
if(_oz(z,203,e,s,gg)){oD0.wxVkey=1
var bSCB=_mz(z,'view',['class',204,'style',1],[],e,s,gg)
var oTCB=_n('view')
_rz(z,oTCB,'class',206,e,s,gg)
var xUCB=_oz(z,207,e,s,gg)
_(oTCB,xUCB)
_(bSCB,oTCB)
var oVCB=_n('view')
_rz(z,oVCB,'class',208,e,s,gg)
var fWCB=_oz(z,209,e,s,gg)
_(oVCB,fWCB)
_(bSCB,oVCB)
_(oD0,bSCB)
}
var fE0=_v()
_(c29,fE0)
if(_oz(z,210,e,s,gg)){fE0.wxVkey=1
var cXCB=_n('view')
_rz(z,cXCB,'class',211,e,s,gg)
var hYCB=_mz(z,'view',['catchtap',212,'class',1],[],e,s,gg)
_(cXCB,hYCB)
var oZCB=_mz(z,'view',['catchtap',214,'class',1],[],e,s,gg)
_(cXCB,oZCB)
var c1CB=_mz(z,'view',['catchtap',216,'class',1],[],e,s,gg)
var o2CB=_mz(z,'image',['class',218,'src',1],[],e,s,gg)
_(c1CB,o2CB)
var l3CB=_n('text')
_rz(z,l3CB,'class',220,e,s,gg)
var a4CB=_oz(z,221,e,s,gg)
_(l3CB,a4CB)
_(c1CB,l3CB)
_(cXCB,c1CB)
_(fE0,cXCB)
}
var t5CB=_mz(z,'readerConfig',['bind:addShelf',222,'bind:changeContent',1,'bind:changeWhiteBlackTheme',2,'bind:dialogChange',3,'bind:dragSlider',4,'bind:fontSizeChange',5,'bind:goToChapterById',6,'bind:goToCover',7,'bind:goToNextChapterInConfig',8,'bind:goToPrevChapterInConfig',9,'bind:hideRedDot',10,'bind:showOriginPoint',11,'bind:themeChange',12,'bind:triggerSendReport',13,'bind:turnChange',14,'bookId',15,'collected',16,'contentPadding',17,'currentChapterId',18,'currentTurn',19,'fontSize',20,'id',21,'nextChapterExist',22,'prevChapterExist',23,'readingPercent',24,'shelfTop',25,'showConfig',26,'showSetRedDot',27,'sliderMax',28,'sliderValue',29,'themeConfig',30,'windowWidth',31],[],e,s,gg)
_(c29,t5CB)
bA0.wxXCkey=1
bA0.wxXCkey=3
oB0.wxXCkey=1
xC0.wxXCkey=1
xC0.wxXCkey=3
oD0.wxXCkey=1
fE0.wxXCkey=1
}
else if(_oz(z,254,e,s,gg)){c29.wxVkey=2
var e6CB=_mz(z,'notValidBook',['bind:btnClick',255,'bind:navBack',1,'btnInfo',2,'customHeight',3,'customTop',4,'errorInfo',5,'errorTitle',6,'isMMP',7,'statusBarHeight',8],[],e,s,gg)
_(c29,e6CB)
}
else{c29.wxVkey=3
var b7CB=_mz(z,'notValidBook',['bind:btnClick',264,'bind:navBack',1,'customHeight',2,'customTop',3,'isMMP',4,'statusBarHeight',5],[],e,s,gg)
_(c29,b7CB)
}
var h39=_v()
_(r,h39)
if(_oz(z,270,e,s,gg)){h39.wxVkey=1
var o8CB=_mz(z,'hookModal',['backgroundImageUrl',271,'bind:hideHookModal',1,'cancelText',2,'confirmText',3,'imageUrl',4,'jumpUrl',5,'novelScene',6,'showModal',7,'subTitle',8,'title',9,'typeForLx',10],[],e,s,gg)
_(h39,o8CB)
}
var o49=_v()
_(r,o49)
if(_oz(z,282,e,s,gg)){o49.wxVkey=1
var x9CB=_mz(z,'taskOfCoin',['taskIdKey',283,'ttzqEnv',1],[],e,s,gg)
_(o49,x9CB)
}
var c59=_v()
_(r,c59)
if(_oz(z,285,e,s,gg)){c59.wxVkey=1
var o0CB=_mz(z,'couponModal',['awardInfo',286,'bind:closeCouponModal',1,'bind:retryCouponInfo',2,'bind:triggerLxReport',3],[],e,s,gg)
_(c59,o0CB)
}
var o69=_v()
_(r,o69)
if(_oz(z,290,e,s,gg)){o69.wxVkey=1
var fADB=_mz(z,'couponTask',['activityId',291,'bind:hideCouponTask',1,'bind:triggerLxReport',2,'curTaskId',3,'currentTime',4,'novelScene',5,'remainingTime',6],[],e,s,gg)
_(o69,fADB)
}
var l79=_v()
_(r,l79)
if(_oz(z,298,e,s,gg)){l79.wxVkey=1
var cBDB=_mz(z,'view',['bindtouchcancel',299,'bindtouchend',1,'bindtouchmove',2,'bindtouchstart',3,'class',4],[],e,s,gg)
var hCDB=_n('view')
_rz(z,hCDB,'class',304,e,s,gg)
_(cBDB,hCDB)
var oDDB=_n('view')
_rz(z,oDDB,'class',305,e,s,gg)
_(cBDB,oDDB)
_(l79,cBDB)
}
var a89=_v()
_(r,a89)
if(_oz(z,306,e,s,gg)){a89.wxVkey=1
var cEDB=_mz(z,'audioPlayer',['allChapterList',307,'audioStartChapterId',1,'authorName',2,'bind:addToShelf',3,'bind:checkListenGuide',4,'bind:goToChapterForAudio',5,'bind:listenWordUpdate',6,'bind:recordAudioModeStatus',7,'bind:recordAudioPlayerStatus',8,'bind:recordUserAction',9,'bind:triggerAutoTurnPage',10,'bind:triggerLxReportForListen',11,'bind:triggerReportEveryTime',12,'bookId',13,'bookName',14,'bookStatusText',15,'collected',16,'coverImageUrl',17,'currentChapterInfo',18,'hideBottomConfig',19,'id',20,'isReadModeHorizental',21,'sliderInfoIsVisible',22,'sliderMax',23,'statusBarHeight',24,'themeName',25,'ttsSentence',26],[],e,s,gg)
_(a89,cEDB)
}
var oFDB=_mz(z,'canvas',['class',334,'id',1,'type',2],[],e,s,gg)
_(r,oFDB)
var t99=_v()
_(r,t99)
if(_oz(z,337,e,s,gg)){t99.wxVkey=1
var lGDB=_mz(z,'addToShelfModal',['bind:addToShelf',338,'bind:closeAddToShelfModal',1,'bind:triggerSendReport',2,'bookHeat',3,'bookTitle',4,'novelScene',5],[],e,s,gg)
_(t99,lGDB)
}
var e09=_v()
_(r,e09)
if(_oz(z,344,e,s,gg)){e09.wxVkey=1
var aHDB=_mz(z,'readerLeaveModal',['bind:closeLeaveModal',345,'bind:triggerSendReport',1],[],e,s,gg)
_(e09,aHDB)
}
c29.wxXCkey=1
c29.wxXCkey=3
c29.wxXCkey=3
c29.wxXCkey=3
h39.wxXCkey=1
h39.wxXCkey=3
o49.wxXCkey=1
o49.wxXCkey=3
c59.wxXCkey=1
c59.wxXCkey=3
o69.wxXCkey=1
o69.wxXCkey=3
l79.wxXCkey=1
a89.wxXCkey=1
a89.wxXCkey=3
t99.wxXCkey=1
t99.wxXCkey=3
e09.wxXCkey=1
e09.wxXCkey=3
return r
}
e_[x[60]]={f:m60,j:[],i:[],ti:[],ic:[]}
d_[x[61]]={}
d_[x[61]]["navBar"]=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_62()
var b=x[61]+':navBar'
r.wxVkey=b
gg.f=$gdc(f_["./pages/welfareArea/components/base/index.wxml"],"",1)
if(p_[b]){_wl(b,x[61]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['class',60,'style',1],[],e,s,gg)
var xC=_n('view')
_rz(z,xC,'style',62,e,s,gg)
_(oB,xC)
var oD=_mz(z,'view',['class',63,'style',1],[],e,s,gg)
var fE=_mz(z,'view',['bindtap',65,'class',1],[],e,s,gg)
var cF=_mz(z,'image',['class',67,'src',1],[],e,s,gg)
_(fE,cF)
_(oD,fE)
var hG=_n('view')
_rz(z,hG,'class',69,e,s,gg)
var oH=_n('text')
_rz(z,oH,'class',70,e,s,gg)
var cI=_oz(z,71,e,s,gg)
_(oH,cI)
_(hG,oH)
_(oD,hG)
_(oB,oD)
_(r,oB)
var oJ=_n('view')
_rz(z,oJ,'style',72,e,s,gg)
_(r,oJ)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[61]]["ruleModal"]=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_62()
var b=x[61]+':ruleModal'
r.wxVkey=b
gg.f=$gdc(f_["./pages/welfareArea/components/base/index.wxml"],"",1)
if(p_[b]){_wl(b,x[61]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,74,e,s,gg)){oB.wxVkey=1
var xC=_n('view')
_rz(z,xC,'class',75,e,s,gg)
var oD=_n('view')
_rz(z,oD,'class',76,e,s,gg)
var fE=_n('view')
_rz(z,fE,'class',77,e,s,gg)
var cF=_oz(z,78,e,s,gg)
_(fE,cF)
_(oD,fE)
var hG=_mz(z,'view',['bindtap',79,'class',1],[],e,s,gg)
_(oD,hG)
var oH=_n('view')
_rz(z,oH,'class',81,e,s,gg)
var cI=_n('view')
_rz(z,cI,'class',82,e,s,gg)
var oJ=_v()
_(cI,oJ)
var lK=function(tM,aL,eN,gg){
var oP=_n('view')
_rz(z,oP,'class',85,tM,aL,gg)
var xQ=_oz(z,86,tM,aL,gg)
_(oP,xQ)
_(eN,oP)
return eN
}
oJ.wxXCkey=2
_2z(z,83,lK,e,s,gg,oJ,'item','index','index')
_(oH,cI)
_(oD,oH)
var oR=_mz(z,'view',['bindtap',87,'class',1],[],e,s,gg)
var fS=_oz(z,89,e,s,gg)
_(oR,fS)
_(oD,oR)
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
var m61=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_62()
var eJDB=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var oLDB=_v()
_(eJDB,oLDB)
var xMDB=_oz(z,3,e,s,gg)
var oNDB=_gd(x[61],xMDB,e_,d_)
if(oNDB){
var fODB=_1z(z,2,e,s,gg) || {}
var cur_globalf=gg.f
oLDB.wxXCkey=3
oNDB(fODB,fODB,oLDB,gg)
gg.f=cur_globalf
}
else _w(xMDB,x[61],1,101)
var bKDB=_v()
_(eJDB,bKDB)
if(_oz(z,4,e,s,gg)){bKDB.wxVkey=1
var cPDB=_n('view')
_rz(z,cPDB,'class',5,e,s,gg)
var hQDB=_n('view')
_rz(z,hQDB,'class',6,e,s,gg)
var oRDB=_oz(z,7,e,s,gg)
_(hQDB,oRDB)
_(cPDB,hQDB)
var cSDB=_n('view')
_rz(z,cSDB,'class',8,e,s,gg)
var oTDB=_oz(z,9,e,s,gg)
_(cSDB,oTDB)
_(cPDB,cSDB)
var lUDB=_mz(z,'view',['bindtap',10,'class',1],[],e,s,gg)
var aVDB=_oz(z,12,e,s,gg)
_(lUDB,aVDB)
_(cPDB,lUDB)
_(bKDB,cPDB)
}
else{bKDB.wxVkey=2
var tWDB=_v()
_(bKDB,tWDB)
if(_oz(z,13,e,s,gg)){tWDB.wxVkey=1
var x1DB=_mz(z,'sign-area',['bind:closeErrorPageObserver',14,'bind:lxReportWithCtx',1,'bind:openRuleModal',2,'bind:openWithdrawModal',3,'bind:refreshCoinAmount',4,'bind:refreshPageData',5,'bind:setFMPEndTime',6,'coinAmount',7,'equalMoney',8,'isTabPage',9,'refreshKey',10],[],e,s,gg)
_(tWDB,x1DB)
}
var eXDB=_v()
_(bKDB,eXDB)
if(_oz(z,25,e,s,gg)){eXDB.wxVkey=1
var o2DB=_n('cash-task-card')
_rz(z,o2DB,'cardType',26,e,s,gg)
_(eXDB,o2DB)
}
var bYDB=_v()
_(bKDB,bYDB)
if(_oz(z,27,e,s,gg)){bYDB.wxVkey=1
var f3DB=_mz(z,'task-area',['bind:closeErrorPageObserver',28,'bind:lxReportWithCtx',1,'bind:openSceneTaskModal',2,'bind:openWithdrawModal',3,'bind:refreshCoinAmount',4,'bind:refreshPageData',5,'bind:triggerPerformanceReport',6,'bind:updateSceneTaskAmount',7,'bind:updateShareInfo',8,'isTabPage',9,'refreshKey',10],[],e,s,gg)
_(bYDB,f3DB)
}
var c4DB=_mz(z,'withdraw-area',['bind:closeWithdrawModal',39,'bind:lxReportWithCtx',1,'bind:refreshCoinAmount',2,'bind:refreshPageData',3,'coinAmount',4,'equalMoney',5,'isTabPage',6,'refreshKey',7,'withdrawModalVisible',8],[],e,s,gg)
_(bKDB,c4DB)
var oZDB=_v()
_(bKDB,oZDB)
if(_oz(z,48,e,s,gg)){oZDB.wxVkey=1
var h5DB=_mz(z,'scene-task-modal',['amount',49,'bind:closeSceneTaskModal',1,'compVisible',2,'entranceType',3,'isTabPage',4,'modalType',5,'showSceneTaskSubscribe',6,'sourcePageCid',7],[],e,s,gg)
_(oZDB,h5DB)
}
tWDB.wxXCkey=1
tWDB.wxXCkey=3
eXDB.wxXCkey=1
eXDB.wxXCkey=3
bYDB.wxXCkey=1
bYDB.wxXCkey=3
oZDB.wxXCkey=1
oZDB.wxXCkey=3
}
var o6DB=_v()
_(eJDB,o6DB)
var c7DB=_oz(z,58,e,s,gg)
var o8DB=_gd(x[61],c7DB,e_,d_)
if(o8DB){
var l9DB=_1z(z,57,e,s,gg) || {}
var cur_globalf=gg.f
o6DB.wxXCkey=3
o8DB(l9DB,l9DB,o6DB,gg)
gg.f=cur_globalf
}
else _w(c7DB,x[61],1,2208)
bKDB.wxXCkey=1
bKDB.wxXCkey=3
_(r,eJDB)
return r
}
e_[x[61]]={f:m61,j:[],i:[],ti:[],ic:[]}
d_[x[62]]={}
d_[x[62]]["award"]=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_63()
var b=x[62]+':award'
r.wxVkey=b
gg.f=$gdc(f_["./pages/welfareArea/components/signArea/index.wxml"],"",1)
if(p_[b]){_wl(b,x[62]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['class',88,'style',1],[],e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,90,e,s,gg)){xC.wxVkey=1
var fE=_n('view')
_rz(z,fE,'class',91,e,s,gg)
var cF=_mz(z,'image',['class',92,'mode',1,'src',2],[],e,s,gg)
_(fE,cF)
_(xC,fE)
}
var oD=_v()
_(oB,oD)
if(_oz(z,95,e,s,gg)){oD.wxVkey=1
var hG=_n('view')
_rz(z,hG,'class',96,e,s,gg)
_(oD,hG)
}
else{oD.wxVkey=2
var oH=_n('view')
_rz(z,oH,'class',97,e,s,gg)
var cI=_oz(z,98,e,s,gg)
_(oH,cI)
_(oD,oH)
}
var oJ=_n('view')
_rz(z,oJ,'class',99,e,s,gg)
var lK=_oz(z,100,e,s,gg)
_(oJ,lK)
_(oB,oJ)
xC.wxXCkey=1
oD.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[62]]["signModal"]=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_63()
var b=x[62]+':signModal'
r.wxVkey=b
gg.f=$gdc(f_["./pages/welfareArea/components/signArea/index.wxml"],"",1)
if(p_[b]){_wl(b,x[62]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',102,e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,103,e,s,gg)){xC.wxVkey=1
var hG=_v()
_(xC,hG)
var oH=_oz(z,104,e,s,gg)
var cI=_gd(x[62],oH,e_,d_)
if(cI){
var oJ={}
var cur_globalf=gg.f
hG.wxXCkey=3
cI(oJ,oJ,hG,gg)
gg.f=cur_globalf
}
else _w(oH,x[62],1,3687)
}
var lK=_mz(z,'view',['bindtap',105,'class',1,'data-type',2],[],e,s,gg)
_(oB,lK)
var oD=_v()
_(oB,oD)
if(_oz(z,108,e,s,gg)){oD.wxVkey=1
var aL=_n('view')
_rz(z,aL,'class',109,e,s,gg)
var tM=_oz(z,110,e,s,gg)
_(aL,tM)
_(oD,aL)
}
var fE=_v()
_(oB,fE)
if(_oz(z,111,e,s,gg)){fE.wxVkey=1
var eN=_mz(z,'view',['class',112,'style',1],[],e,s,gg)
var bO=_n('view')
_rz(z,bO,'class',114,e,s,gg)
var oP=_oz(z,115,e,s,gg)
_(bO,oP)
_(eN,bO)
var xQ=_n('view')
_rz(z,xQ,'class',116,e,s,gg)
var oR=_v()
_(xQ,oR)
var fS=function(hU,cT,oV,gg){
var oX=_mz(z,'view',['bindtap',118,'class',1,'data-book-id',2,'data-book-index',3,'data-type',4],[],hU,cT,gg)
var lY=_mz(z,'image',['class',123,'src',1],[],hU,cT,gg)
_(oX,lY)
var aZ=_n('view')
_rz(z,aZ,'class',125,hU,cT,gg)
_(oX,aZ)
var t1=_n('view')
_rz(z,t1,'class',126,hU,cT,gg)
var e2=_oz(z,127,hU,cT,gg)
_(t1,e2)
_(oX,t1)
var b3=_mz(z,'view',['catchtap',128,'class',1,'data-book-id',2,'data-book-index',3,'data-type',4],[],hU,cT,gg)
var o4=_oz(z,133,hU,cT,gg)
_(b3,o4)
_(oX,b3)
_(oV,oX)
return oV
}
oR.wxXCkey=2
_2z(z,117,fS,e,s,gg,oR,'item','index','')
_(eN,xQ)
_(fE,eN)
}
else{fE.wxVkey=2
var x5=_mz(z,'view',['class',134,'style',1],[],e,s,gg)
var o6=_n('view')
_rz(z,o6,'class',136,e,s,gg)
var f7=_oz(z,137,e,s,gg)
_(o6,f7)
_(x5,o6)
var c8=_n('view')
_rz(z,c8,'class',138,e,s,gg)
_(x5,c8)
_(fE,x5)
}
var cF=_v()
_(oB,cF)
if(_oz(z,139,e,s,gg)){cF.wxVkey=1
var h9=_mz(z,'view',['bindtap',140,'class',1,'data-type',2],[],e,s,gg)
var o0=_oz(z,143,e,s,gg)
_(h9,o0)
_(cF,h9)
var cAB=_mz(z,'view',['bindtap',144,'class',1,'data-type',2],[],e,s,gg)
var oBB=_oz(z,147,e,s,gg)
_(cAB,oBB)
_(cF,cAB)
}
xC.wxXCkey=1
oD.wxXCkey=1
fE.wxXCkey=1
cF.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[62]]["subscribeModal"]=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_63()
var b=x[62]+':subscribeModal'
r.wxVkey=b
gg.f=$gdc(f_["./pages/welfareArea/components/signArea/index.wxml"],"",1)
if(p_[b]){_wl(b,x[62]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',149,e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,150,e,s,gg)){xC.wxVkey=1
var oD=_n('view')
_rz(z,oD,'class',151,e,s,gg)
_(xC,oD)
}
var fE=_n('view')
_rz(z,fE,'class',152,e,s,gg)
var cF=_oz(z,153,e,s,gg)
_(fE,cF)
_(oB,fE)
var hG=_n('view')
_rz(z,hG,'class',154,e,s,gg)
var oH=_oz(z,155,e,s,gg)
_(hG,oH)
_(oB,hG)
var cI=_mz(z,'view',['bindtap',156,'class',1],[],e,s,gg)
var oJ=_oz(z,158,e,s,gg)
_(cI,oJ)
_(oB,cI)
var lK=_mz(z,'view',['bindtap',159,'class',1],[],e,s,gg)
_(oB,lK)
xC.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[62]]["coinFlyAnimiation"]=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_63()
var b=x[62]+':coinFlyAnimiation'
r.wxVkey=b
gg.f=$gdc(f_["./pages/welfareArea/components/signArea/index.wxml"],"",1)
if(p_[b]){_wl(b,x[62]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_mz(z,'view',['class',164,'style',1],[],fE,oD,gg)
_(cF,oH)
return cF
}
oB.wxXCkey=2
_2z(z,162,xC,e,s,gg,oB,'item','index','index')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m62=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_63()
var tAEB=_v()
_(r,tAEB)
if(_oz(z,0,e,s,gg)){tAEB.wxVkey=1
var bCEB=_n('view')
_rz(z,bCEB,'class',1,e,s,gg)
var oDEB=_n('view')
_rz(z,oDEB,'class',2,e,s,gg)
var xEEB=_mz(z,'view',['class',3,'style',1],[],e,s,gg)
var oFEB=_oz(z,5,e,s,gg)
_(xEEB,oFEB)
_(oDEB,xEEB)
_(bCEB,oDEB)
var fGEB=_mz(z,'view',['bindtap',6,'class',1],[],e,s,gg)
var cHEB=_mz(z,'image',['class',8,'mode',1,'src',2],[],e,s,gg)
_(fGEB,cHEB)
_(bCEB,fGEB)
_(tAEB,bCEB)
}
var hIEB=_n('view')
_rz(z,hIEB,'class',11,e,s,gg)
var oJEB=_n('view')
_rz(z,oJEB,'class',12,e,s,gg)
var oLEB=_mz(z,'view',['class',13,'style',1],[],e,s,gg)
var aNEB=_n('view')
_rz(z,aNEB,'class',15,e,s,gg)
var tOEB=_mz(z,'image',['class',16,'src',1],[],e,s,gg)
_(aNEB,tOEB)
_(oLEB,aNEB)
var ePEB=_n('view')
_rz(z,ePEB,'class',18,e,s,gg)
var bQEB=_oz(z,19,e,s,gg)
_(ePEB,bQEB)
_(oLEB,ePEB)
var lMEB=_v()
_(oLEB,lMEB)
if(_oz(z,20,e,s,gg)){lMEB.wxVkey=1
var oREB=_v()
_(lMEB,oREB)
var xSEB=_oz(z,22,e,s,gg)
var oTEB=_gd(x[62],xSEB,e_,d_)
if(oTEB){
var fUEB=_1z(z,21,e,s,gg) || {}
var cur_globalf=gg.f
oREB.wxXCkey=3
oTEB(fUEB,fUEB,oREB,gg)
gg.f=cur_globalf
}
else _w(xSEB,x[62],1,832)
}
lMEB.wxXCkey=1
_(oJEB,oLEB)
var cKEB=_v()
_(oJEB,cKEB)
if(_oz(z,23,e,s,gg)){cKEB.wxVkey=1
var cVEB=_mz(z,'view',['bindtap',24,'class',1],[],e,s,gg)
var hWEB=_n('view')
_rz(z,hWEB,'class',26,e,s,gg)
var oXEB=_oz(z,27,e,s,gg)
_(hWEB,oXEB)
_(cVEB,hWEB)
var cYEB=_n('view')
_rz(z,cYEB,'class',28,e,s,gg)
var oZEB=_mz(z,'image',['class',29,'src',1],[],e,s,gg)
_(cYEB,oZEB)
var l1EB=_n('view')
_rz(z,l1EB,'class',31,e,s,gg)
var a2EB=_oz(z,32,e,s,gg)
_(l1EB,a2EB)
_(cYEB,l1EB)
var t3EB=_mz(z,'image',['class',33,'src',1],[],e,s,gg)
_(cYEB,t3EB)
_(cVEB,cYEB)
_(cKEB,cVEB)
}
else{cKEB.wxVkey=2
var e4EB=_mz(z,'view',['bindtap',35,'class',1],[],e,s,gg)
var b5EB=_n('view')
_rz(z,b5EB,'class',37,e,s,gg)
var o6EB=_oz(z,38,e,s,gg)
_(b5EB,o6EB)
_(e4EB,b5EB)
_(cKEB,e4EB)
}
cKEB.wxXCkey=1
_(hIEB,oJEB)
var x7EB=_n('view')
_rz(z,x7EB,'class',39,e,s,gg)
var o8EB=_v()
_(x7EB,o8EB)
if(_oz(z,40,e,s,gg)){o8EB.wxVkey=1
var f9EB=_n('view')
_rz(z,f9EB,'class',41,e,s,gg)
var c0EB=_n('view')
_rz(z,c0EB,'class',42,e,s,gg)
var hAFB=_oz(z,43,e,s,gg)
_(c0EB,hAFB)
_(f9EB,c0EB)
var oBFB=_mz(z,'view',['bindtap',44,'class',1],[],e,s,gg)
var cCFB=_oz(z,46,e,s,gg)
_(oBFB,cCFB)
_(f9EB,oBFB)
_(o8EB,f9EB)
}
else{o8EB.wxVkey=2
var oDFB=_n('view')
_rz(z,oDFB,'class',47,e,s,gg)
var lEFB=_v()
_(oDFB,lEFB)
if(_oz(z,48,e,s,gg)){lEFB.wxVkey=1
var tGFB=_n('view')
_rz(z,tGFB,'class',49,e,s,gg)
_(lEFB,tGFB)
}
else{lEFB.wxVkey=2
var eHFB=_n('view')
_rz(z,eHFB,'class',50,e,s,gg)
var bIFB=_oz(z,51,e,s,gg)
_(eHFB,bIFB)
_(lEFB,eHFB)
}
var aFFB=_v()
_(oDFB,aFFB)
if(_oz(z,52,e,s,gg)){aFFB.wxVkey=1
var oJFB=_mz(z,'view',['bindtap',53,'class',1],[],e,s,gg)
var xKFB=_n('view')
_rz(z,xKFB,'class',55,e,s,gg)
var oLFB=_oz(z,56,e,s,gg)
_(xKFB,oLFB)
_(oJFB,xKFB)
var fMFB=_mz(z,'view',['class',57,'style',1],[],e,s,gg)
var cNFB=_mz(z,'view',['class',59,'style',1],[],e,s,gg)
_(fMFB,cNFB)
_(oJFB,fMFB)
_(aFFB,oJFB)
}
lEFB.wxXCkey=1
aFFB.wxXCkey=1
_(o8EB,oDFB)
var hOFB=_mz(z,'view',['bindtap',61,'class',1],[],e,s,gg)
var oPFB=_v()
_(hOFB,oPFB)
if(_oz(z,63,e,s,gg)){oPFB.wxVkey=1
var cQFB=_v()
_(oPFB,cQFB)
var oRFB=function(aTFB,lSFB,tUFB,gg){
var bWFB=_mz(z,'view',['class',66,'style',1],[],aTFB,lSFB,gg)
_(tUFB,bWFB)
return tUFB
}
cQFB.wxXCkey=2
_2z(z,64,oRFB,e,s,gg,cQFB,'item','index','index')
}
else{oPFB.wxVkey=2
var oXFB=_v()
_(oPFB,oXFB)
var xYFB=function(f1FB,oZFB,c2FB,gg){
var o4FB=_v()
_(c2FB,o4FB)
var c5FB=_oz(z,71,f1FB,oZFB,gg)
var o6FB=_gd(x[62],c5FB,e_,d_)
if(o6FB){
var l7FB=_1z(z,70,f1FB,oZFB,gg) || {}
var cur_globalf=gg.f
o4FB.wxXCkey=3
o6FB(l7FB,l7FB,o4FB,gg)
gg.f=cur_globalf
}
else _w(c5FB,x[62],1,2519)
return c2FB
}
oXFB.wxXCkey=2
_2z(z,68,xYFB,e,s,gg,oXFB,'item','index','index')
}
oPFB.wxXCkey=1
_(o8EB,hOFB)
}
o8EB.wxXCkey=1
_(hIEB,x7EB)
var a8FB=_mz(z,'image',['class',72,'src',1],[],e,s,gg)
_(hIEB,a8FB)
var t9FB=_mz(z,'view',['bindtap',74,'class',1],[],e,s,gg)
var e0FB=_oz(z,76,e,s,gg)
_(t9FB,e0FB)
_(hIEB,t9FB)
var bAGB=_mz(z,'view',['bindtap',77,'class',1,'style',2],[],e,s,gg)
var oBGB=_oz(z,80,e,s,gg)
_(bAGB,oBGB)
_(hIEB,bAGB)
_(r,hIEB)
var eBEB=_v()
_(r,eBEB)
if(_oz(z,81,e,s,gg)){eBEB.wxVkey=1
var xCGB=_mz(z,'view',['catchtouchmove',82,'class',1],[],e,s,gg)
var oDGB=_v()
_(xCGB,oDGB)
if(_oz(z,84,e,s,gg)){oDGB.wxVkey=1
var fEGB=_v()
_(oDGB,fEGB)
var cFGB=_oz(z,86,e,s,gg)
var hGGB=_gd(x[62],cFGB,e_,d_)
if(hGGB){
var oHGB=_1z(z,85,e,s,gg) || {}
var cur_globalf=gg.f
fEGB.wxXCkey=3
hGGB(oHGB,oHGB,fEGB,gg)
gg.f=cur_globalf
}
else _w(cFGB,x[62],1,2975)
}
oDGB.wxXCkey=1
_(eBEB,xCGB)
}
tAEB.wxXCkey=1
eBEB.wxXCkey=1
return r
}
e_[x[62]]={f:m62,j:[],i:[],ti:[],ic:[]}
d_[x[63]]={}
d_[x[63]]["task-skeleton"]=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_64()
var b=x[63]+':task-skeleton'
r.wxVkey=b
gg.f=$gdc(f_["./pages/welfareArea/components/taskArea/index.wxml"],"",1)
if(p_[b]){_wl(b,x[63]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',46,e,s,gg)
var xC=_mz(z,'view',['class',47,'style',1],[],e,s,gg)
_(oB,xC)
var oD=_v()
_(oB,oD)
var fE=function(hG,cF,oH,gg){
var lK=_n('view')
_rz(z,lK,'class',51,hG,cF,gg)
var tM=_n('view')
_rz(z,tM,'class',52,hG,cF,gg)
var eN=_n('view')
_rz(z,eN,'class',53,hG,cF,gg)
var bO=_mz(z,'view',['class',54,'style',1],[],hG,cF,gg)
_(eN,bO)
var oP=_n('view')
_rz(z,oP,'class',56,hG,cF,gg)
var xQ=_n('view')
_rz(z,xQ,'class',57,hG,cF,gg)
_(oP,xQ)
var oR=_n('view')
_rz(z,oR,'class',58,hG,cF,gg)
_(oP,oR)
_(eN,oP)
_(tM,eN)
var fS=_mz(z,'view',['class',59,'style',1],[],hG,cF,gg)
_(tM,fS)
_(lK,tM)
var aL=_v()
_(lK,aL)
if(_oz(z,61,hG,cF,gg)){aL.wxVkey=1
var cT=_n('view')
_rz(z,cT,'class',62,hG,cF,gg)
_(aL,cT)
}
aL.wxXCkey=1
_(oH,lK)
var oJ=_v()
_(oH,oJ)
if(_oz(z,63,hG,cF,gg)){oJ.wxVkey=1
var hU=_n('view')
_rz(z,hU,'class',64,hG,cF,gg)
_(oJ,hU)
}
oJ.wxXCkey=1
return oH
}
oD.wxXCkey=2
_2z(z,49,fE,e,s,gg,oD,'item','index','index')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[63]]["task"]=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_64()
var b=x[63]+':task'
r.wxVkey=b
gg.f=$gdc(f_["./pages/welfareArea/components/taskArea/index.wxml"],"",1)
if(p_[b]){_wl(b,x[63]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['class',66,'data-index',1,'data-type',2],[],e,s,gg)
var oD=_n('view')
_rz(z,oD,'class',69,e,s,gg)
var cF=_n('view')
_rz(z,cF,'class',70,e,s,gg)
var hG=_n('view')
_rz(z,hG,'class',71,e,s,gg)
var oH=_mz(z,'image',['class',72,'src',1],[],e,s,gg)
_(hG,oH)
_(cF,hG)
var cI=_n('view')
_rz(z,cI,'class',74,e,s,gg)
var oJ=_n('view')
_rz(z,oJ,'class',75,e,s,gg)
var aL=_n('view')
_rz(z,aL,'class',76,e,s,gg)
var tM=_oz(z,77,e,s,gg)
_(aL,tM)
_(oJ,aL)
var lK=_v()
_(oJ,lK)
if(_oz(z,78,e,s,gg)){lK.wxVkey=1
var eN=_n('view')
_rz(z,eN,'class',79,e,s,gg)
var bO=_mz(z,'image',['class',80,'src',1],[],e,s,gg)
_(eN,bO)
_(lK,eN)
var oP=_n('view')
_rz(z,oP,'class',82,e,s,gg)
var xQ=_oz(z,83,e,s,gg)
_(oP,xQ)
_(lK,oP)
}
lK.wxXCkey=1
_(cI,oJ)
var oR=_n('view')
_rz(z,oR,'class',84,e,s,gg)
var fS=_oz(z,85,e,s,gg)
_(oR,fS)
_(cI,oR)
_(cF,cI)
_(oD,cF)
var fE=_v()
_(oD,fE)
if(_oz(z,86,e,s,gg)){fE.wxVkey=1
var cT=_mz(z,'view',['bindtap',87,'class',1,'data-job-id',2,'data-type',3],[],e,s,gg)
var hU=_oz(z,91,e,s,gg)
_(cT,hU)
_(fE,cT)
}
else if(_oz(z,92,e,s,gg)){fE.wxVkey=2
var oV=_mz(z,'view',['bindtap',93,'class',1,'data-job-id',2,'data-type',3],[],e,s,gg)
var cW=_oz(z,97,e,s,gg)
_(oV,cW)
_(fE,oV)
}
else if(_oz(z,98,e,s,gg)){fE.wxVkey=3
var oX=_mz(z,'button',['bindtap',99,'class',1,'data-job-id',2,'data-type',3,'openType',4],[],e,s,gg)
var lY=_oz(z,104,e,s,gg)
_(oX,lY)
_(fE,oX)
}
else{fE.wxVkey=4
var aZ=_mz(z,'view',['bindtap',105,'class',1,'data-job-id',2,'data-type',3],[],e,s,gg)
var t1=_oz(z,109,e,s,gg)
_(aZ,t1)
_(fE,aZ)
}
fE.wxXCkey=1
_(oB,oD)
var xC=_v()
_(oB,xC)
if(_oz(z,110,e,s,gg)){xC.wxVkey=1
var e2=_mz(z,'scroll-view',['class',111,'enhanced',1,'scrollLeft',2,'scrollX',3,'showScrollbar',4],[],e,s,gg)
var b3=_mz(z,'view',['class',116,'style',1],[],e,s,gg)
var o4=_n('view')
_rz(z,o4,'style',118,e,s,gg)
_(b3,o4)
var x5=_mz(z,'view',['class',119,'style',1],[],e,s,gg)
var o6=_mz(z,'view',['class',121,'style',1],[],e,s,gg)
_(x5,o6)
_(b3,x5)
var f7=_n('view')
_rz(z,f7,'style',123,e,s,gg)
_(b3,f7)
var c8=_mz(z,'view',['class',124,'style',1],[],e,s,gg)
var h9=_v()
_(c8,h9)
var o0=function(oBB,cAB,lCB,gg){
var tEB=_v()
_(lCB,tEB)
var eFB=_oz(z,129,oBB,cAB,gg)
var bGB=_gd(x[63],eFB,e_,d_)
if(bGB){
var oHB=_1z(z,128,oBB,cAB,gg) || {}
var cur_globalf=gg.f
tEB.wxXCkey=3
bGB(oHB,oHB,tEB,gg)
gg.f=cur_globalf
}
else _w(eFB,x[63],1,4370)
return lCB
}
h9.wxXCkey=2
_2z(z,126,o0,e,s,gg,h9,'item','index','index')
_(b3,c8)
_(e2,b3)
_(xC,e2)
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
d_[x[63]]["taskStage"]=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_64()
var b=x[63]+':taskStage'
r.wxVkey=b
gg.f=$gdc(f_["./pages/welfareArea/components/taskArea/index.wxml"],"",1)
if(p_[b]){_wl(b,x[63]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',131,e,s,gg)
var xC=_n('view')
_rz(z,xC,'class',132,e,s,gg)
var oD=_n('view')
_rz(z,oD,'class',133,e,s,gg)
var fE=_mz(z,'view',['class',134,'style',1],[],e,s,gg)
var cF=_mz(z,'image',['class',136,'src',1],[],e,s,gg)
_(fE,cF)
_(oD,fE)
var hG=_n('view')
_rz(z,hG,'class',138,e,s,gg)
var oH=_oz(z,139,e,s,gg)
_(hG,oH)
_(oD,hG)
_(xC,oD)
_(oB,xC)
var cI=_n('view')
_rz(z,cI,'class',140,e,s,gg)
var oJ=_v()
_(cI,oJ)
if(_oz(z,141,e,s,gg)){oJ.wxVkey=1
var lK=_n('view')
_rz(z,lK,'class',142,e,s,gg)
_(oJ,lK)
}
oJ.wxXCkey=1
_(oB,cI)
var aL=_n('view')
_rz(z,aL,'class',143,e,s,gg)
var tM=_oz(z,144,e,s,gg)
_(aL,tM)
_(oB,aL)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[63]]["settingGuideModal"]=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_64()
var b=x[63]+':settingGuideModal'
r.wxVkey=b
gg.f=$gdc(f_["./pages/welfareArea/components/taskArea/index.wxml"],"",1)
if(p_[b]){_wl(b,x[63]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,146,e,s,gg)){oB.wxVkey=1
var xC=_n('view')
_rz(z,xC,'class',147,e,s,gg)
var oD=_mz(z,'view',['bindtap',148,'class',1],[],e,s,gg)
var fE=_mz(z,'image',['class',150,'src',1],[],e,s,gg)
_(oD,fE)
_(xC,oD)
var cF=_n('view')
_rz(z,cF,'class',152,e,s,gg)
var hG=_mz(z,'image',['class',153,'src',1],[],e,s,gg)
_(cF,hG)
_(xC,cF)
var oH=_n('view')
_rz(z,oH,'class',155,e,s,gg)
var cI=_oz(z,156,e,s,gg)
_(oH,cI)
_(xC,oH)
var oJ=_mz(z,'view',['bindtap',157,'class',1,'data-btn-type',2],[],e,s,gg)
var lK=_oz(z,160,e,s,gg)
_(oJ,lK)
_(xC,oJ)
_(oB,xC)
}
else{oB.wxVkey=2
var aL=_n('view')
_rz(z,aL,'class',161,e,s,gg)
var tM=_mz(z,'view',['bindtap',162,'class',1],[],e,s,gg)
var eN=_mz(z,'image',['class',164,'src',1],[],e,s,gg)
_(tM,eN)
_(aL,tM)
var bO=_n('view')
_rz(z,bO,'class',166,e,s,gg)
var oP=_oz(z,167,e,s,gg)
_(bO,oP)
_(aL,bO)
var xQ=_n('view')
_rz(z,xQ,'class',168,e,s,gg)
var oR=_oz(z,169,e,s,gg)
_(xQ,oR)
_(aL,xQ)
var fS=_mz(z,'view',['bindtap',170,'class',1,'data-btn-type',2],[],e,s,gg)
var cT=_oz(z,173,e,s,gg)
_(fS,cT)
_(aL,fS)
_(oB,aL)
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m63=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_64()
var oJGB=_v()
_(r,oJGB)
if(_oz(z,0,e,s,gg)){oJGB.wxVkey=1
var aLGB=_v()
_(oJGB,aLGB)
var tMGB=_oz(z,1,e,s,gg)
var eNGB=_gd(x[63],tMGB,e_,d_)
if(eNGB){
var bOGB={}
var cur_globalf=gg.f
aLGB.wxXCkey=3
eNGB(bOGB,bOGB,aLGB,gg)
gg.f=cur_globalf
}
else _w(tMGB,x[63],1,45)
var oPGB=_v()
_(oJGB,oPGB)
var xQGB=_oz(z,3,e,s,gg)
var oRGB=_gd(x[63],xQGB,e_,d_)
if(oRGB){
var fSGB=_1z(z,2,e,s,gg) || {}
var cur_globalf=gg.f
oPGB.wxXCkey=3
oRGB(fSGB,fSGB,oPGB,gg)
gg.f=cur_globalf
}
else _w(xQGB,x[63],1,86)
}
else{oJGB.wxVkey=2
var cTGB=_v()
_(oJGB,cTGB)
if(_oz(z,4,e,s,gg)){cTGB.wxVkey=1
var hUGB=_n('view')
_rz(z,hUGB,'class',5,e,s,gg)
var oVGB=_n('view')
_rz(z,oVGB,'class',6,e,s,gg)
var cWGB=_oz(z,7,e,s,gg)
_(oVGB,cWGB)
_(hUGB,oVGB)
var oXGB=_n('view')
_rz(z,oXGB,'class',8,e,s,gg)
var lYGB=_oz(z,9,e,s,gg)
_(oXGB,lYGB)
_(hUGB,oXGB)
var aZGB=_mz(z,'view',['bindtap',10,'class',1],[],e,s,gg)
var t1GB=_oz(z,12,e,s,gg)
_(aZGB,t1GB)
_(hUGB,aZGB)
_(cTGB,hUGB)
}
else{cTGB.wxVkey=2
var e2GB=_v()
_(cTGB,e2GB)
if(_oz(z,13,e,s,gg)){e2GB.wxVkey=1
var x5GB=_n('view')
_rz(z,x5GB,'class',14,e,s,gg)
var o6GB=_n('view')
_rz(z,o6GB,'class',15,e,s,gg)
var f7GB=_oz(z,16,e,s,gg)
_(o6GB,f7GB)
_(x5GB,o6GB)
var c8GB=_v()
_(x5GB,c8GB)
var h9GB=function(cAHB,o0GB,oBHB,gg){
var tEHB=_v()
_(oBHB,tEHB)
var eFHB=_oz(z,20,cAHB,o0GB,gg)
var bGHB=_gd(x[63],eFHB,e_,d_)
if(bGHB){
var oHHB=_1z(z,19,cAHB,o0GB,gg) || {}
var cur_globalf=gg.f
tEHB.wxXCkey=3
bGHB(oHHB,oHHB,tEHB,gg)
gg.f=cur_globalf
}
else _w(eFHB,x[63],1,675)
var aDHB=_v()
_(oBHB,aDHB)
if(_oz(z,21,cAHB,o0GB,gg)){aDHB.wxVkey=1
var xIHB=_n('view')
_rz(z,xIHB,'class',22,cAHB,o0GB,gg)
_(aDHB,xIHB)
}
aDHB.wxXCkey=1
return oBHB
}
c8GB.wxXCkey=2
_2z(z,17,h9GB,e,s,gg,c8GB,'item','index','index')
_(e2GB,x5GB)
}
var b3GB=_v()
_(cTGB,b3GB)
if(_oz(z,23,e,s,gg)){b3GB.wxVkey=1
var oJHB=_n('view')
_rz(z,oJHB,'class',24,e,s,gg)
var fKHB=_n('view')
_rz(z,fKHB,'class',25,e,s,gg)
var cLHB=_oz(z,26,e,s,gg)
_(fKHB,cLHB)
_(oJHB,fKHB)
var hMHB=_v()
_(oJHB,hMHB)
var oNHB=function(oPHB,cOHB,lQHB,gg){
var eTHB=_v()
_(lQHB,eTHB)
var bUHB=_oz(z,30,oPHB,cOHB,gg)
var oVHB=_gd(x[63],bUHB,e_,d_)
if(oVHB){
var xWHB=_1z(z,29,oPHB,cOHB,gg) || {}
var cur_globalf=gg.f
eTHB.wxXCkey=3
oVHB(xWHB,xWHB,eTHB,gg)
gg.f=cur_globalf
}
else _w(bUHB,x[63],1,1103)
var tSHB=_v()
_(lQHB,tSHB)
if(_oz(z,31,oPHB,cOHB,gg)){tSHB.wxVkey=1
var oXHB=_n('view')
_rz(z,oXHB,'class',32,oPHB,cOHB,gg)
_(tSHB,oXHB)
}
tSHB.wxXCkey=1
return lQHB
}
hMHB.wxXCkey=2
_2z(z,27,oNHB,e,s,gg,hMHB,'item','index','index')
_(b3GB,oJHB)
}
var o4GB=_v()
_(cTGB,o4GB)
if(_oz(z,33,e,s,gg)){o4GB.wxVkey=1
var fYHB=_mz(z,'scene-task-modal',['amount',34,'bind:closeSceneTaskModal',1,'compVisible',2,'entranceType',3,'isTabPage',4,'modalType',5,'sourcePageCid',6],[],e,s,gg)
_(o4GB,fYHB)
}
e2GB.wxXCkey=1
b3GB.wxXCkey=1
o4GB.wxXCkey=1
o4GB.wxXCkey=3
}
cTGB.wxXCkey=1
cTGB.wxXCkey=3
}
var lKGB=_v()
_(r,lKGB)
if(_oz(z,41,e,s,gg)){lKGB.wxVkey=1
var cZHB=_n('view')
_rz(z,cZHB,'class',42,e,s,gg)
var h1HB=_v()
_(cZHB,h1HB)
var o2HB=_oz(z,44,e,s,gg)
var c3HB=_gd(x[63],o2HB,e_,d_)
if(c3HB){
var o4HB=_1z(z,43,e,s,gg) || {}
var cur_globalf=gg.f
h1HB.wxXCkey=3
c3HB(o4HB,o4HB,h1HB,gg)
gg.f=cur_globalf
}
else _w(o2HB,x[63],1,1719)
_(lKGB,cZHB)
}
oJGB.wxXCkey=1
oJGB.wxXCkey=3
lKGB.wxXCkey=1
return r
}
e_[x[63]]={f:m63,j:[],i:[],ti:[],ic:[]}
d_[x[64]]={}
d_[x[64]]["cash"]=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_65()
var b=x[64]+':cash'
r.wxVkey=b
gg.f=$gdc(f_["./pages/welfareArea/components/withdrawArea/index.wxml"],"",1)
if(p_[b]){_wl(b,x[64]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['bindtap',199,'class',1,'data-action',2,'data-disabled',3,'data-index',4,'data-toast-msg',5,'style',6],[],e,s,gg)
var oD=_n('view')
_rz(z,oD,'class',206,e,s,gg)
var fE=_v()
_(oD,fE)
if(_oz(z,207,e,s,gg)){fE.wxVkey=1
var cF=_n('view')
_rz(z,cF,'class',208,e,s,gg)
var hG=_oz(z,209,e,s,gg)
_(cF,hG)
_(fE,cF)
}
var oH=_n('view')
_rz(z,oH,'class',210,e,s,gg)
var cI=_n('text')
_rz(z,cI,'class',211,e,s,gg)
var oJ=_oz(z,212,e,s,gg)
_(cI,oJ)
_(oH,cI)
var lK=_n('text')
_rz(z,lK,'class',213,e,s,gg)
var aL=_oz(z,214,e,s,gg)
_(lK,aL)
_(oH,lK)
_(oD,oH)
var tM=_n('view')
_rz(z,tM,'class',215,e,s,gg)
var eN=_mz(z,'image',['class',216,'src',1],[],e,s,gg)
_(tM,eN)
var bO=_n('text')
_rz(z,bO,'class',218,e,s,gg)
var oP=_oz(z,219,e,s,gg)
_(bO,oP)
_(tM,bO)
_(oD,tM)
fE.wxXCkey=1
_(oB,oD)
var xC=_v()
_(oB,xC)
if(_oz(z,220,e,s,gg)){xC.wxVkey=1
var xQ=_n('view')
_rz(z,xQ,'class',221,e,s,gg)
var oR=_n('text')
_rz(z,oR,'style',222,e,s,gg)
var fS=_oz(z,223,e,s,gg)
_(oR,fS)
_(xQ,oR)
_(xC,xQ)
}
else{xC.wxVkey=2
var cT=_n('view')
_rz(z,cT,'class',224,e,s,gg)
var hU=_n('view')
_rz(z,hU,'class',225,e,s,gg)
var oV=_n('text')
_rz(z,oV,'style',226,e,s,gg)
var cW=_oz(z,227,e,s,gg)
_(oV,cW)
_(hU,oV)
var oX=_n('text')
_rz(z,oX,'style',228,e,s,gg)
var lY=_oz(z,229,e,s,gg)
_(oX,lY)
_(hU,oX)
_(cT,hU)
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
var m64=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_65()
var a6HB=_v()
_(r,a6HB)
if(_oz(z,0,e,s,gg)){a6HB.wxVkey=1
var e8HB=_mz(z,'view',['catchtouchmove',1,'class',1],[],e,s,gg)
var b9HB=_n('view')
_rz(z,b9HB,'class',3,e,s,gg)
var xAIB=_mz(z,'view',['bindtap',4,'class',1],[],e,s,gg)
var oBIB=_mz(z,'image',['class',6,'src',1],[],e,s,gg)
_(xAIB,oBIB)
_(b9HB,xAIB)
var fCIB=_n('view')
_rz(z,fCIB,'class',8,e,s,gg)
var cDIB=_oz(z,9,e,s,gg)
_(fCIB,cDIB)
_(b9HB,fCIB)
var hEIB=_n('view')
_rz(z,hEIB,'class',10,e,s,gg)
var oFIB=_n('view')
_rz(z,oFIB,'class',11,e,s,gg)
var cGIB=_n('view')
_rz(z,cGIB,'class',12,e,s,gg)
var lIIB=_n('view')
_rz(z,lIIB,'class',13,e,s,gg)
var tKIB=_n('view')
_rz(z,tKIB,'class',14,e,s,gg)
_(lIIB,tKIB)
var aJIB=_v()
_(lIIB,aJIB)
if(_oz(z,15,e,s,gg)){aJIB.wxVkey=1
var eLIB=_n('view')
_rz(z,eLIB,'class',16,e,s,gg)
var bMIB=_oz(z,17,e,s,gg)
_(eLIB,bMIB)
_(aJIB,eLIB)
}
else{aJIB.wxVkey=2
var oNIB=_n('view')
_rz(z,oNIB,'class',18,e,s,gg)
var xOIB=_oz(z,19,e,s,gg)
_(oNIB,xOIB)
_(aJIB,oNIB)
}
aJIB.wxXCkey=1
_(cGIB,lIIB)
var oHIB=_v()
_(cGIB,oHIB)
if(_oz(z,20,e,s,gg)){oHIB.wxVkey=1
var oPIB=_n('view')
_rz(z,oPIB,'class',21,e,s,gg)
var fQIB=_mz(z,'text',['class',22,'style',1],[],e,s,gg)
var cRIB=_oz(z,24,e,s,gg)
_(fQIB,cRIB)
_(oPIB,fQIB)
var hSIB=_mz(z,'text',['class',25,'style',1],[],e,s,gg)
var oTIB=_oz(z,27,e,s,gg)
_(hSIB,oTIB)
_(oPIB,hSIB)
_(oHIB,oPIB)
}
else{oHIB.wxVkey=2
var cUIB=_mz(z,'view',['bindtap',28,'class',1],[],e,s,gg)
var oVIB=_n('text')
_rz(z,oVIB,'class',30,e,s,gg)
var lWIB=_oz(z,31,e,s,gg)
_(oVIB,lWIB)
_(cUIB,oVIB)
var aXIB=_mz(z,'image',['class',32,'src',1],[],e,s,gg)
_(cUIB,aXIB)
_(oHIB,cUIB)
}
oHIB.wxXCkey=1
_(oFIB,cGIB)
var tYIB=_n('view')
_rz(z,tYIB,'class',34,e,s,gg)
_(oFIB,tYIB)
_(hEIB,oFIB)
_(b9HB,hEIB)
var eZIB=_mz(z,'view',['class',35,'style',1],[],e,s,gg)
var b1IB=_v()
_(eZIB,b1IB)
if(_oz(z,37,e,s,gg)){b1IB.wxVkey=1
var o2IB=_n('view')
_rz(z,o2IB,'class',38,e,s,gg)
var x3IB=_n('text')
_rz(z,x3IB,'class',39,e,s,gg)
var o4IB=_oz(z,40,e,s,gg)
_(x3IB,o4IB)
_(o2IB,x3IB)
var f5IB=_n('view')
_rz(z,f5IB,'class',41,e,s,gg)
var c6IB=_mz(z,'image',['class',42,'src',1],[],e,s,gg)
_(f5IB,c6IB)
var h7IB=_n('text')
_rz(z,h7IB,'class',44,e,s,gg)
var o8IB=_oz(z,45,e,s,gg)
_(h7IB,o8IB)
_(f5IB,h7IB)
_(o2IB,f5IB)
_(b1IB,o2IB)
var c9IB=_n('view')
_rz(z,c9IB,'class',46,e,s,gg)
var o0IB=_v()
_(c9IB,o0IB)
var lAJB=function(tCJB,aBJB,eDJB,gg){
var oFJB=_v()
_(eDJB,oFJB)
var xGJB=_oz(z,50,tCJB,aBJB,gg)
var oHJB=_gd(x[64],xGJB,e_,d_)
if(oHJB){
var fIJB=_1z(z,49,tCJB,aBJB,gg) || {}
var cur_globalf=gg.f
oFJB.wxXCkey=3
oHJB(fIJB,fIJB,oFJB,gg)
gg.f=cur_globalf
}
else _w(xGJB,x[64],1,1573)
return eDJB
}
o0IB.wxXCkey=2
_2z(z,47,lAJB,e,s,gg,o0IB,'item','index','index')
var cJJB=_n('view')
_rz(z,cJJB,'class',51,e,s,gg)
_(c9IB,cJJB)
var hKJB=_n('view')
_rz(z,hKJB,'class',52,e,s,gg)
_(c9IB,hKJB)
var oLJB=_n('view')
_rz(z,oLJB,'class',53,e,s,gg)
_(c9IB,oLJB)
_(b1IB,c9IB)
}
else{b1IB.wxVkey=2
var oNJB=_n('view')
_rz(z,oNJB,'class',54,e,s,gg)
var lOJB=_n('text')
_rz(z,lOJB,'class',55,e,s,gg)
var aPJB=_oz(z,56,e,s,gg)
_(lOJB,aPJB)
_(oNJB,lOJB)
var tQJB=_n('view')
_rz(z,tQJB,'class',57,e,s,gg)
var eRJB=_mz(z,'image',['class',58,'src',1],[],e,s,gg)
_(tQJB,eRJB)
var bSJB=_n('text')
_rz(z,bSJB,'class',60,e,s,gg)
var oTJB=_oz(z,61,e,s,gg)
_(bSJB,oTJB)
_(tQJB,bSJB)
_(oNJB,tQJB)
_(b1IB,oNJB)
var cMJB=_v()
_(b1IB,cMJB)
if(_oz(z,62,e,s,gg)){cMJB.wxVkey=1
var xUJB=_n('view')
_rz(z,xUJB,'class',63,e,s,gg)
var oVJB=_mz(z,'image',['class',64,'src',1],[],e,s,gg)
_(xUJB,oVJB)
var fWJB=_n('text')
_rz(z,fWJB,'class',66,e,s,gg)
var cXJB=_oz(z,67,e,s,gg)
_(fWJB,cXJB)
_(xUJB,fWJB)
_(cMJB,xUJB)
}
cMJB.wxXCkey=1
}
b1IB.wxXCkey=1
_(b9HB,eZIB)
var o0HB=_v()
_(b9HB,o0HB)
if(_oz(z,68,e,s,gg)){o0HB.wxVkey=1
var hYJB=_n('view')
_rz(z,hYJB,'class',69,e,s,gg)
_(o0HB,hYJB)
}
o0HB.wxXCkey=1
_(e8HB,b9HB)
_(a6HB,e8HB)
}
var t7HB=_v()
_(r,t7HB)
if(_oz(z,70,e,s,gg)){t7HB.wxVkey=1
var oZJB=_mz(z,'view',['catchtouchmove',71,'class',1],[],e,s,gg)
var c1JB=_v()
_(oZJB,c1JB)
if(_oz(z,73,e,s,gg)){c1JB.wxVkey=1
var o2JB=_n('view')
_rz(z,o2JB,'class',74,e,s,gg)
var l3JB=_n('view')
_rz(z,l3JB,'class',75,e,s,gg)
var a4JB=_mz(z,'view',['bindtap',76,'class',1],[],e,s,gg)
var t5JB=_mz(z,'image',['class',78,'src',1],[],e,s,gg)
_(a4JB,t5JB)
_(l3JB,a4JB)
var e6JB=_n('view')
_rz(z,e6JB,'class',80,e,s,gg)
var b7JB=_n('text')
var o8JB=_oz(z,81,e,s,gg)
_(b7JB,o8JB)
_(e6JB,b7JB)
var x9JB=_n('text')
_rz(z,x9JB,'class',82,e,s,gg)
var o0JB=_oz(z,83,e,s,gg)
_(x9JB,o0JB)
_(e6JB,x9JB)
var fAKB=_n('text')
var cBKB=_oz(z,84,e,s,gg)
_(fAKB,cBKB)
_(e6JB,fAKB)
_(l3JB,e6JB)
var hCKB=_n('view')
_rz(z,hCKB,'class',85,e,s,gg)
var oDKB=_n('text')
_rz(z,oDKB,'style',86,e,s,gg)
var cEKB=_oz(z,87,e,s,gg)
_(oDKB,cEKB)
_(hCKB,oDKB)
var oFKB=_n('view')
_rz(z,oFKB,'class',88,e,s,gg)
_(hCKB,oFKB)
var lGKB=_n('text')
_rz(z,lGKB,'style',89,e,s,gg)
var aHKB=_oz(z,90,e,s,gg)
_(lGKB,aHKB)
_(hCKB,lGKB)
var tIKB=_n('text')
_rz(z,tIKB,'style',91,e,s,gg)
var eJKB=_oz(z,92,e,s,gg)
_(tIKB,eJKB)
_(hCKB,tIKB)
_(l3JB,hCKB)
var bKKB=_n('view')
_rz(z,bKKB,'class',93,e,s,gg)
var oLKB=_n('view')
_rz(z,oLKB,'class',94,e,s,gg)
var xMKB=_n('text')
_rz(z,xMKB,'class',95,e,s,gg)
var oNKB=_oz(z,96,e,s,gg)
_(xMKB,oNKB)
_(oLKB,xMKB)
var fOKB=_n('text')
_rz(z,fOKB,'class',97,e,s,gg)
var cPKB=_oz(z,98,e,s,gg)
_(fOKB,cPKB)
_(oLKB,fOKB)
_(bKKB,oLKB)
var hQKB=_n('view')
_rz(z,hQKB,'class',99,e,s,gg)
var oRKB=_mz(z,'image',['class',100,'src',1],[],e,s,gg)
_(hQKB,oRKB)
var cSKB=_n('text')
_rz(z,cSKB,'class',102,e,s,gg)
var oTKB=_oz(z,103,e,s,gg)
_(cSKB,oTKB)
_(hQKB,cSKB)
_(bKKB,hQKB)
_(l3JB,bKKB)
var lUKB=_mz(z,'button',['bindtap',104,'class',1,'style',2],[],e,s,gg)
var aVKB=_oz(z,107,e,s,gg)
_(lUKB,aVKB)
_(l3JB,lUKB)
var tWKB=_mz(z,'view',['bindtap',108,'class',1],[],e,s,gg)
var eXKB=_oz(z,110,e,s,gg)
_(tWKB,eXKB)
_(l3JB,tWKB)
_(o2JB,l3JB)
_(c1JB,o2JB)
}
else{c1JB.wxVkey=2
var bYKB=_v()
_(c1JB,bYKB)
if(_oz(z,111,e,s,gg)){bYKB.wxVkey=1
var oZKB=_n('view')
_rz(z,oZKB,'class',112,e,s,gg)
var x1KB=_mz(z,'view',['bindtap',113,'class',1],[],e,s,gg)
var o2KB=_mz(z,'image',['class',115,'src',1],[],e,s,gg)
_(x1KB,o2KB)
_(oZKB,x1KB)
var f3KB=_n('view')
_rz(z,f3KB,'class',117,e,s,gg)
var c4KB=_oz(z,118,e,s,gg)
_(f3KB,c4KB)
var h5KB=_mz(z,'text',['class',119,'style',1],[],e,s,gg)
var o6KB=_oz(z,121,e,s,gg)
_(h5KB,o6KB)
_(f3KB,h5KB)
_(oZKB,f3KB)
var c7KB=_n('view')
_rz(z,c7KB,'class',122,e,s,gg)
var o8KB=_oz(z,123,e,s,gg)
_(c7KB,o8KB)
_(oZKB,c7KB)
var l9KB=_n('view')
_rz(z,l9KB,'class',124,e,s,gg)
var a0KB=_n('view')
_rz(z,a0KB,'class',125,e,s,gg)
var tALB=_mz(z,'image',['alt',126,'class',1,'src',2],[],e,s,gg)
_(a0KB,tALB)
_(l9KB,a0KB)
var eBLB=_n('view')
_rz(z,eBLB,'class',129,e,s,gg)
var bCLB=_oz(z,130,e,s,gg)
_(eBLB,bCLB)
_(l9KB,eBLB)
_(oZKB,l9KB)
var oDLB=_mz(z,'view',['bindtap',131,'class',1,'style',2],[],e,s,gg)
var xELB=_oz(z,134,e,s,gg)
_(oDLB,xELB)
_(oZKB,oDLB)
_(bYKB,oZKB)
}
else if(_oz(z,135,e,s,gg)){bYKB.wxVkey=2
var oFLB=_n('view')
_rz(z,oFLB,'class',136,e,s,gg)
var cHLB=_mz(z,'view',['bindtap',137,'class',1],[],e,s,gg)
var hILB=_mz(z,'image',['class',139,'src',1],[],e,s,gg)
_(cHLB,hILB)
_(oFLB,cHLB)
var oJLB=_n('view')
_rz(z,oJLB,'class',141,e,s,gg)
var cKLB=_n('text')
var oLLB=_oz(z,142,e,s,gg)
_(cKLB,oLLB)
_(oJLB,cKLB)
var lMLB=_n('text')
_rz(z,lMLB,'style',143,e,s,gg)
var aNLB=_oz(z,144,e,s,gg)
_(lMLB,aNLB)
_(oJLB,lMLB)
var tOLB=_n('text')
var ePLB=_oz(z,145,e,s,gg)
_(tOLB,ePLB)
_(oJLB,tOLB)
_(oFLB,oJLB)
var fGLB=_v()
_(oFLB,fGLB)
if(_oz(z,146,e,s,gg)){fGLB.wxVkey=1
var bQLB=_n('view')
_rz(z,bQLB,'class',147,e,s,gg)
var oRLB=_oz(z,148,e,s,gg)
_(bQLB,oRLB)
_(fGLB,bQLB)
}
else{fGLB.wxVkey=2
var xSLB=_n('view')
_rz(z,xSLB,'class',149,e,s,gg)
var oTLB=_oz(z,150,e,s,gg)
_(xSLB,oTLB)
_(fGLB,xSLB)
}
var fULB=_mz(z,'image',['class',151,'src',1],[],e,s,gg)
_(oFLB,fULB)
var cVLB=_n('view')
_rz(z,cVLB,'class',153,e,s,gg)
var hWLB=_n('view')
var oXLB=_oz(z,154,e,s,gg)
_(hWLB,oXLB)
_(cVLB,hWLB)
var cYLB=_n('view')
_rz(z,cYLB,'style',155,e,s,gg)
var oZLB=_oz(z,156,e,s,gg)
_(cYLB,oZLB)
_(cVLB,cYLB)
var l1LB=_n('view')
var a2LB=_oz(z,157,e,s,gg)
_(l1LB,a2LB)
_(cVLB,l1LB)
_(oFLB,cVLB)
var t3LB=_mz(z,'view',['bindtap',158,'class',1],[],e,s,gg)
var e4LB=_mz(z,'image',['class',160,'src',1],[],e,s,gg)
_(t3LB,e4LB)
var b5LB=_n('text')
var o6LB=_oz(z,162,e,s,gg)
_(b5LB,o6LB)
_(t3LB,b5LB)
_(oFLB,t3LB)
var x7LB=_mz(z,'view',['bindtap',163,'class',1],[],e,s,gg)
var o8LB=_oz(z,165,e,s,gg)
_(x7LB,o8LB)
_(oFLB,x7LB)
fGLB.wxXCkey=1
_(bYKB,oFLB)
}
else if(_oz(z,166,e,s,gg)){bYKB.wxVkey=3
var f9LB=_n('view')
_rz(z,f9LB,'class',167,e,s,gg)
var c0LB=_n('view')
_rz(z,c0LB,'class',168,e,s,gg)
var hAMB=_mz(z,'image',['bindtap',169,'class',1,'src',2],[],e,s,gg)
_(c0LB,hAMB)
var oBMB=_n('view')
_rz(z,oBMB,'class',172,e,s,gg)
var cCMB=_oz(z,173,e,s,gg)
_(oBMB,cCMB)
_(c0LB,oBMB)
var oDMB=_mz(z,'image',['class',174,'src',1],[],e,s,gg)
_(c0LB,oDMB)
var lEMB=_n('view')
_rz(z,lEMB,'class',176,e,s,gg)
var aFMB=_oz(z,177,e,s,gg)
_(lEMB,aFMB)
_(c0LB,lEMB)
var tGMB=_mz(z,'view',['bindtap',178,'class',1],[],e,s,gg)
var eHMB=_oz(z,180,e,s,gg)
_(tGMB,eHMB)
_(c0LB,tGMB)
_(f9LB,c0LB)
_(bYKB,f9LB)
}
else{bYKB.wxVkey=4
var bIMB=_n('view')
_rz(z,bIMB,'class',181,e,s,gg)
var oJMB=_mz(z,'view',['bindtap',182,'class',1],[],e,s,gg)
var xKMB=_mz(z,'image',['class',184,'src',1],[],e,s,gg)
_(oJMB,xKMB)
_(bIMB,oJMB)
var oLMB=_n('view')
_rz(z,oLMB,'class',186,e,s,gg)
var fMMB=_oz(z,187,e,s,gg)
_(oLMB,fMMB)
_(bIMB,oLMB)
var cNMB=_n('view')
_rz(z,cNMB,'class',188,e,s,gg)
var hOMB=_oz(z,189,e,s,gg)
_(cNMB,hOMB)
_(bIMB,cNMB)
var oPMB=_mz(z,'image',['class',190,'src',1],[],e,s,gg)
_(bIMB,oPMB)
var cQMB=_mz(z,'view',['bindtap',192,'class',1],[],e,s,gg)
var oRMB=_oz(z,194,e,s,gg)
_(cQMB,oRMB)
_(bIMB,cQMB)
var lSMB=_mz(z,'view',['class',195,'style',1],[],e,s,gg)
var aTMB=_oz(z,197,e,s,gg)
_(lSMB,aTMB)
_(bIMB,lSMB)
_(bYKB,bIMB)
}
bYKB.wxXCkey=1
}
c1JB.wxXCkey=1
_(t7HB,oZJB)
}
a6HB.wxXCkey=1
t7HB.wxXCkey=1
return r
}
e_[x[64]]={f:m64,j:[],i:[],ti:[],ic:[]}
d_[x[65]]={}
d_[x[65]]["list"]=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_66()
var b=x[65]+':list'
r.wxVkey=b
gg.f=$gdc(f_["./pages/welfareArea/detail/index.wxml"],"",1)
if(p_[b]){_wl(b,x[65]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',119,e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,120,e,s,gg)){xC.wxVkey=1
var oD=_n('view')
_rz(z,oD,'class',121,e,s,gg)
var fE=_v()
_(oD,fE)
var cF=function(oH,hG,cI,gg){
var lK=_mz(z,'view',['class',125,'style',1],[],oH,hG,gg)
var eN=_n('view')
_rz(z,eN,'class',127,oH,hG,gg)
var bO=_n('view')
_rz(z,bO,'class',128,oH,hG,gg)
var oP=_oz(z,129,oH,hG,gg)
_(bO,oP)
_(eN,bO)
var xQ=_n('view')
_rz(z,xQ,'class',130,oH,hG,gg)
var oR=_oz(z,131,oH,hG,gg)
_(xQ,oR)
_(eN,xQ)
_(lK,eN)
var aL=_v()
_(lK,aL)
if(_oz(z,132,oH,hG,gg)){aL.wxVkey=1
var fS=_mz(z,'view',['class',133,'style',1],[],oH,hG,gg)
var cT=_n('view')
_rz(z,cT,'class',135,oH,hG,gg)
var hU=_v()
_(cT,hU)
if(_oz(z,136,oH,hG,gg)){hU.wxVkey=1
var oV=_n('text')
var cW=_oz(z,137,oH,hG,gg)
_(oV,cW)
_(hU,oV)
}
var oX=_n('text')
var lY=_oz(z,138,oH,hG,gg)
_(oX,lY)
_(cT,oX)
hU.wxXCkey=1
_(fS,cT)
var aZ=_n('text')
_rz(z,aZ,'class',139,oH,hG,gg)
var t1=_oz(z,140,oH,hG,gg)
_(aZ,t1)
_(fS,aZ)
_(aL,fS)
}
var tM=_v()
_(lK,tM)
if(_oz(z,141,oH,hG,gg)){tM.wxVkey=1
var e2=_mz(z,'view',['class',142,'style',1],[],oH,hG,gg)
var o4=_n('view')
_rz(z,o4,'class',144,oH,hG,gg)
var x5=_n('text')
_rz(z,x5,'class',145,oH,hG,gg)
var o6=_oz(z,146,oH,hG,gg)
_(x5,o6)
_(o4,x5)
var f7=_n('text')
_rz(z,f7,'class',147,oH,hG,gg)
var c8=_oz(z,148,oH,hG,gg)
_(f7,c8)
_(o4,f7)
_(e2,o4)
var b3=_v()
_(e2,b3)
if(_oz(z,149,oH,hG,gg)){b3.wxVkey=1
var h9=_mz(z,'view',['bindtap',150,'class',1,'data-fail-code',2,'data-status',3],[],oH,hG,gg)
var o0=_n('text')
_rz(z,o0,'class',154,oH,hG,gg)
var cAB=_oz(z,155,oH,hG,gg)
_(o0,cAB)
_(h9,o0)
var oBB=_mz(z,'image',['class',156,'src',1],[],oH,hG,gg)
_(h9,oBB)
_(b3,h9)
}
else if(_oz(z,158,oH,hG,gg)){b3.wxVkey=2
var lCB=_n('view')
_rz(z,lCB,'class',159,oH,hG,gg)
var aDB=_n('text')
_rz(z,aDB,'class',160,oH,hG,gg)
var tEB=_oz(z,161,oH,hG,gg)
_(aDB,tEB)
_(lCB,aDB)
_(b3,lCB)
}
b3.wxXCkey=1
_(tM,e2)
}
aL.wxXCkey=1
tM.wxXCkey=1
_(cI,lK)
return cI
}
fE.wxXCkey=2
_2z(z,123,cF,e,s,gg,fE,'record','index','index')
_(xC,oD)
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
var m65=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_66()
var bWMB=_n('view')
_rz(z,bWMB,'class',0,e,s,gg)
var xYMB=_n('view')
_rz(z,xYMB,'class',1,e,s,gg)
var oZMB=_mz(z,'view',['class',2,'style',1],[],e,s,gg)
_(xYMB,oZMB)
var f1MB=_mz(z,'view',['class',4,'style',1],[],e,s,gg)
var c2MB=_mz(z,'view',['bindtap',6,'class',1],[],e,s,gg)
var h3MB=_mz(z,'view',['class',8,'style',1],[],e,s,gg)
_(c2MB,h3MB)
_(f1MB,c2MB)
var o4MB=_n('view')
_rz(z,o4MB,'class',10,e,s,gg)
var c5MB=_mz(z,'text',['class',11,'style',1],[],e,s,gg)
var o6MB=_oz(z,13,e,s,gg)
_(c5MB,o6MB)
_(o4MB,c5MB)
_(f1MB,o4MB)
_(xYMB,f1MB)
_(bWMB,xYMB)
var l7MB=_mz(z,'view',['class',14,'style',1],[],e,s,gg)
var a8MB=_n('view')
_rz(z,a8MB,'class',16,e,s,gg)
var t9MB=_mz(z,'view',['bindtap',17,'class',1,'data-detail-type',2,'style',3],[],e,s,gg)
var e0MB=_mz(z,'view',['class',21,'style',1],[],e,s,gg)
var bANB=_oz(z,23,e,s,gg)
_(e0MB,bANB)
_(t9MB,e0MB)
var oBNB=_mz(z,'view',['class',24,'style',1],[],e,s,gg)
_(t9MB,oBNB)
_(a8MB,t9MB)
var xCNB=_mz(z,'view',['bindtap',26,'class',1,'data-detail-type',2,'style',3],[],e,s,gg)
var oDNB=_mz(z,'view',['class',30,'style',1],[],e,s,gg)
var fENB=_oz(z,32,e,s,gg)
_(oDNB,fENB)
_(xCNB,oDNB)
var cFNB=_mz(z,'view',['class',33,'style',1],[],e,s,gg)
_(xCNB,cFNB)
_(a8MB,xCNB)
var hGNB=_n('view')
_rz(z,hGNB,'class',35,e,s,gg)
_(a8MB,hGNB)
_(l7MB,a8MB)
_(bWMB,l7MB)
var oXMB=_v()
_(bWMB,oXMB)
if(_oz(z,36,e,s,gg)){oXMB.wxVkey=1
var cINB=_v()
_(oXMB,cINB)
var oJNB=_oz(z,38,e,s,gg)
var lKNB=_gd(x[65],oJNB,e_,d_)
if(lKNB){
var aLNB=_1z(z,37,e,s,gg) || {}
var cur_globalf=gg.f
cINB.wxXCkey=3
lKNB(aLNB,aLNB,cINB,gg)
gg.f=cur_globalf
}
else _w(oJNB,x[65],1,1533)
var oHNB=_v()
_(oXMB,oHNB)
if(_oz(z,39,e,s,gg)){oHNB.wxVkey=1
var tMNB=_n('view')
_rz(z,tMNB,'class',40,e,s,gg)
var eNNB=_n('text')
_rz(z,eNNB,'class',41,e,s,gg)
_(tMNB,eNNB)
var bONB=_n('text')
_rz(z,bONB,'style',42,e,s,gg)
var oPNB=_oz(z,43,e,s,gg)
_(bONB,oPNB)
_(tMNB,bONB)
var xQNB=_n('text')
_rz(z,xQNB,'class',44,e,s,gg)
_(tMNB,xQNB)
_(oHNB,tMNB)
}
oHNB.wxXCkey=1
}
else{oXMB.wxVkey=2
var oRNB=_v()
_(oXMB,oRNB)
if(_oz(z,45,e,s,gg)){oRNB.wxVkey=1
var fSNB=_n('view')
_rz(z,fSNB,'class',46,e,s,gg)
var cTNB=_mz(z,'image',['class',47,'src',1],[],e,s,gg)
_(fSNB,cTNB)
var hUNB=_n('text')
_rz(z,hUNB,'class',49,e,s,gg)
var oVNB=_oz(z,50,e,s,gg)
_(hUNB,oVNB)
_(fSNB,hUNB)
_(oRNB,fSNB)
}
else{oRNB.wxVkey=2
var cWNB=_v()
_(oRNB,cWNB)
if(_oz(z,51,e,s,gg)){cWNB.wxVkey=1
var oXNB=_n('view')
_rz(z,oXNB,'class',52,e,s,gg)
var lYNB=_mz(z,'image',['class',53,'src',1],[],e,s,gg)
_(oXNB,lYNB)
var aZNB=_n('text')
_rz(z,aZNB,'class',55,e,s,gg)
var t1NB=_oz(z,56,e,s,gg)
_(aZNB,t1NB)
_(oXNB,aZNB)
_(cWNB,oXNB)
}
else if(_oz(z,57,e,s,gg)){cWNB.wxVkey=2
var e2NB=_n('view')
_rz(z,e2NB,'class',58,e,s,gg)
var b3NB=_n('view')
_rz(z,b3NB,'class',59,e,s,gg)
var o4NB=_oz(z,60,e,s,gg)
_(b3NB,o4NB)
_(e2NB,b3NB)
var x5NB=_n('view')
_rz(z,x5NB,'class',61,e,s,gg)
var o6NB=_oz(z,62,e,s,gg)
_(x5NB,o6NB)
_(e2NB,x5NB)
var f7NB=_n('view')
_rz(z,f7NB,'class',63,e,s,gg)
var c8NB=_mz(z,'text',['bindtap',64,'class',1],[],e,s,gg)
var h9NB=_oz(z,66,e,s,gg)
_(c8NB,h9NB)
_(f7NB,c8NB)
_(e2NB,f7NB)
_(cWNB,e2NB)
}
cWNB.wxXCkey=1
}
oRNB.wxXCkey=1
}
oXMB.wxXCkey=1
_(r,bWMB)
var eVMB=_v()
_(r,eVMB)
if(_oz(z,67,e,s,gg)){eVMB.wxVkey=1
var o0NB=_mz(z,'view',['catchtouchmove',68,'class',1],[],e,s,gg)
var cAOB=_v()
_(o0NB,cAOB)
if(_oz(z,70,e,s,gg)){cAOB.wxVkey=1
var oBOB=_n('view')
_rz(z,oBOB,'class',71,e,s,gg)
var lCOB=_mz(z,'view',['bindtap',72,'class',1],[],e,s,gg)
_(oBOB,lCOB)
var aDOB=_n('view')
_rz(z,aDOB,'class',74,e,s,gg)
var tEOB=_oz(z,75,e,s,gg)
_(aDOB,tEOB)
var eFOB=_n('text')
_rz(z,eFOB,'style',76,e,s,gg)
var bGOB=_oz(z,77,e,s,gg)
_(eFOB,bGOB)
_(aDOB,eFOB)
_(oBOB,aDOB)
var oHOB=_mz(z,'image',['class',78,'src',1],[],e,s,gg)
_(oBOB,oHOB)
var xIOB=_n('view')
_rz(z,xIOB,'class',80,e,s,gg)
var oJOB=_n('view')
_rz(z,oJOB,'style',81,e,s,gg)
var fKOB=_oz(z,82,e,s,gg)
_(oJOB,fKOB)
_(xIOB,oJOB)
var cLOB=_n('view')
_rz(z,cLOB,'style',83,e,s,gg)
var hMOB=_oz(z,84,e,s,gg)
_(cLOB,hMOB)
_(xIOB,cLOB)
var oNOB=_n('view')
_rz(z,oNOB,'style',85,e,s,gg)
var cOOB=_oz(z,86,e,s,gg)
_(oNOB,cOOB)
_(xIOB,oNOB)
_(oBOB,xIOB)
var oPOB=_mz(z,'view',['bindtap',87,'class',1],[],e,s,gg)
var lQOB=_oz(z,89,e,s,gg)
_(oPOB,lQOB)
_(oBOB,oPOB)
_(cAOB,oBOB)
}
else if(_oz(z,90,e,s,gg)){cAOB.wxVkey=2
var aROB=_n('view')
_rz(z,aROB,'class',91,e,s,gg)
var tSOB=_mz(z,'view',['bindtap',92,'class',1],[],e,s,gg)
_(aROB,tSOB)
var eTOB=_n('view')
_rz(z,eTOB,'class',94,e,s,gg)
var bUOB=_oz(z,95,e,s,gg)
_(eTOB,bUOB)
_(aROB,eTOB)
var oVOB=_n('view')
_rz(z,oVOB,'class',96,e,s,gg)
var xWOB=_oz(z,97,e,s,gg)
_(oVOB,xWOB)
_(aROB,oVOB)
var oXOB=_mz(z,'view',['bindtap',98,'class',1],[],e,s,gg)
var fYOB=_mz(z,'image',['class',100,'src',1],[],e,s,gg)
_(oXOB,fYOB)
var cZOB=_n('text')
var h1OB=_oz(z,102,e,s,gg)
_(cZOB,h1OB)
_(oXOB,cZOB)
_(aROB,oXOB)
_(cAOB,aROB)
}
else{cAOB.wxVkey=3
var o2OB=_n('view')
_rz(z,o2OB,'class',103,e,s,gg)
var c3OB=_mz(z,'view',['bindtap',104,'class',1],[],e,s,gg)
_(o2OB,c3OB)
var o4OB=_n('view')
_rz(z,o4OB,'class',106,e,s,gg)
var l5OB=_oz(z,107,e,s,gg)
_(o4OB,l5OB)
_(o2OB,o4OB)
var a6OB=_n('view')
_rz(z,a6OB,'class',108,e,s,gg)
var t7OB=_oz(z,109,e,s,gg)
_(a6OB,t7OB)
_(o2OB,a6OB)
var e8OB=_mz(z,'image',['class',110,'src',1],[],e,s,gg)
_(o2OB,e8OB)
var b9OB=_mz(z,'view',['bindtap',112,'class',1,'style',2],[],e,s,gg)
var o0OB=_oz(z,115,e,s,gg)
_(b9OB,o0OB)
_(o2OB,b9OB)
var xAPB=_n('view')
_rz(z,xAPB,'class',116,e,s,gg)
var oBPB=_oz(z,117,e,s,gg)
_(xAPB,oBPB)
_(o2OB,xAPB)
_(cAOB,o2OB)
}
cAOB.wxXCkey=1
_(eVMB,o0NB)
}
eVMB.wxXCkey=1
return r
}
e_[x[65]]={f:m65,j:[],i:[],ti:[],ic:[]}
d_[x[66]]={}
var m66=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_67()
var cDPB=_v()
_(r,cDPB)
if(_oz(z,0,e,s,gg)){cDPB.wxVkey=1
var hEPB=_mz(z,'base-component',['bind:triggerPerformanceReport',1,'isTabPage',1],[],e,s,gg)
_(cDPB,hEPB)
}
var oFPB=_n('novel-tab-bar')
_rz(z,oFPB,'bind:triggerLxReport',3,e,s,gg)
_(r,oFPB)
cDPB.wxXCkey=1
cDPB.wxXCkey=3
return r
}
e_[x[66]]={f:m66,j:[],i:[],ti:[],ic:[]}
d_[x[67]]={}
var m67=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_68()
var oHPB=_v()
_(r,oHPB)
if(_oz(z,0,e,s,gg)){oHPB.wxVkey=1
var lIPB=_n('base-component')
_rz(z,lIPB,'isTabPage',1,e,s,gg)
_(oHPB,lIPB)
}
oHPB.wxXCkey=1
oHPB.wxXCkey=3
return r
}
e_[x[67]]={f:m67,j:[],i:[],ti:[],ic:[]}
d_[x[68]]={}
d_[x[68]]["historySearch"]=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_69()
var b=x[68]+':historySearch'
r.wxVkey=b
gg.f=$gdc(f_["./search/components/before-search/index.wxml"],"",1)
if(p_[b]){_wl(b,x[68]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
var xC=_n('view')
_rz(z,xC,'class',2,e,s,gg)
var oD=_n('view')
_rz(z,oD,'class',3,e,s,gg)
var fE=_n('text')
var cF=_oz(z,4,e,s,gg)
_(fE,cF)
_(oD,fE)
var hG=_mz(z,'view',['bindtap',5,'class',1],[],e,s,gg)
var oH=_mz(z,'image',['class',7,'src',1],[],e,s,gg)
_(hG,oH)
_(oD,hG)
_(xC,oD)
var cI=_n('view')
_rz(z,cI,'class',9,e,s,gg)
var aL=_v()
_(cI,aL)
var tM=function(bO,eN,oP,gg){
var oR=_n('view')
_rz(z,oR,'class',12,bO,eN,gg)
var fS=_v()
_(oR,fS)
if(_oz(z,13,bO,eN,gg)){fS.wxVkey=1
var cT=_mz(z,'view',['bindtap',14,'class',1,'data-item',2,'reportSubmit',3],[],bO,eN,gg)
var hU=_n('text')
_rz(z,hU,'class',18,bO,eN,gg)
var oV=_oz(z,19,bO,eN,gg)
_(hU,oV)
_(cT,hU)
_(fS,cT)
}
fS.wxXCkey=1
_(oP,oR)
return oP
}
aL.wxXCkey=2
_2z(z,10,tM,e,s,gg,aL,'item','index','index')
var oJ=_v()
_(cI,oJ)
if(_oz(z,20,e,s,gg)){oJ.wxVkey=1
var cW=_mz(z,'view',['bindtap',21,'class',1],[],e,s,gg)
var oX=_mz(z,'image',['class',23,'src',1],[],e,s,gg)
_(cW,oX)
_(oJ,cW)
}
var lK=_v()
_(cI,lK)
if(_oz(z,25,e,s,gg)){lK.wxVkey=1
var lY=_mz(z,'view',['bindtap',26,'class',1],[],e,s,gg)
var aZ=_mz(z,'image',['class',28,'src',1],[],e,s,gg)
_(lY,aZ)
_(lK,lY)
}
oJ.wxXCkey=1
lK.wxXCkey=1
_(xC,cI)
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
var m68=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_69()
var tKPB=_n('view')
_rz(z,tKPB,'class',30,e,s,gg)
var xOPB=_v()
_(tKPB,xOPB)
var oPPB=_oz(z,32,e,s,gg)
var fQPB=_gd(x[68],oPPB,e_,d_)
if(fQPB){
var cRPB=_1z(z,31,e,s,gg) || {}
var cur_globalf=gg.f
xOPB.wxXCkey=3
fQPB(cRPB,cRPB,xOPB,gg)
gg.f=cur_globalf
}
else _w(oPPB,x[68],1,1145)
var eLPB=_v()
_(tKPB,eLPB)
if(_oz(z,33,e,s,gg)){eLPB.wxVkey=1
var hSPB=_n('view')
_rz(z,hSPB,'class',34,e,s,gg)
var oTPB=_mz(z,'image',['class',35,'src',1],[],e,s,gg)
_(hSPB,oTPB)
_(eLPB,hSPB)
}
else{eLPB.wxVkey=2
var cUPB=_n('view')
var oVPB=_v()
_(cUPB,oVPB)
if(_oz(z,37,e,s,gg)){oVPB.wxVkey=1
var lWPB=_n('view')
_rz(z,lWPB,'class',38,e,s,gg)
var aXPB=_n('view')
_rz(z,aXPB,'class',39,e,s,gg)
var tYPB=_n('text')
var eZPB=_oz(z,40,e,s,gg)
_(tYPB,eZPB)
_(aXPB,tYPB)
_(lWPB,aXPB)
var b1PB=_n('view')
_rz(z,b1PB,'class',41,e,s,gg)
var o2PB=_v()
_(b1PB,o2PB)
var x3PB=function(f5PB,o4PB,c6PB,gg){
var o8PB=_n('view')
_rz(z,o8PB,'class',44,f5PB,o4PB,gg)
var c9PB=_v()
_(o8PB,c9PB)
if(_oz(z,45,f5PB,o4PB,gg)){c9PB.wxVkey=1
var o0PB=_mz(z,'view',['bindtap',46,'class',1,'data-item',2,'reportSubmit',3],[],f5PB,o4PB,gg)
var lAQB=_n('text')
_rz(z,lAQB,'class',50,f5PB,o4PB,gg)
var aBQB=_oz(z,51,f5PB,o4PB,gg)
_(lAQB,aBQB)
_(o0PB,lAQB)
_(c9PB,o0PB)
}
c9PB.wxXCkey=1
_(c6PB,o8PB)
return c6PB
}
o2PB.wxXCkey=2
_2z(z,42,x3PB,e,s,gg,o2PB,'item','index','index')
_(lWPB,b1PB)
_(oVPB,lWPB)
}
oVPB.wxXCkey=1
_(eLPB,cUPB)
}
var bMPB=_v()
_(tKPB,bMPB)
if(_oz(z,52,e,s,gg)){bMPB.wxVkey=1
var tCQB=_mz(z,'delete-modal',['bind:clickConfirm',53,'bind:hideModal',1,'class',2],[],e,s,gg)
_(bMPB,tCQB)
}
var oNPB=_v()
_(tKPB,oNPB)
if(_oz(z,56,e,s,gg)){oNPB.wxVkey=1
var eDQB=_n('view')
_rz(z,eDQB,'class',57,e,s,gg)
var bEQB=_mz(z,'image',['class',58,'src',1],[],e,s,gg)
_(eDQB,bEQB)
var oFQB=_n('view')
_rz(z,oFQB,'class',60,e,s,gg)
var xGQB=_oz(z,61,e,s,gg)
_(oFQB,xGQB)
_(eDQB,oFQB)
var oHQB=_n('view')
_rz(z,oHQB,'class',62,e,s,gg)
var fIQB=_oz(z,63,e,s,gg)
_(oHQB,fIQB)
_(eDQB,oHQB)
var cJQB=_mz(z,'view',['bindtap',64,'class',1],[],e,s,gg)
var hKQB=_oz(z,66,e,s,gg)
_(cJQB,hKQB)
_(eDQB,cJQB)
_(oNPB,eDQB)
}
eLPB.wxXCkey=1
bMPB.wxXCkey=1
bMPB.wxXCkey=3
oNPB.wxXCkey=1
_(r,tKPB)
return r
}
e_[x[68]]={f:m68,j:[],i:[],ti:[],ic:[]}
d_[x[69]]={}
var m69=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_70()
var cMQB=_n('view')
var oNQB=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var lOQB=_mz(z,'view',['class',2,'style',1],[],e,s,gg)
_(oNQB,lOQB)
var aPQB=_mz(z,'view',['class',4,'style',1],[],e,s,gg)
var eRQB=_mz(z,'view',['bindtap',6,'class',1],[],e,s,gg)
var bSQB=_mz(z,'image',['src',8,'style',1],[],e,s,gg)
_(eRQB,bSQB)
_(aPQB,eRQB)
var oTQB=_mz(z,'view',['class',10,'style',1],[],e,s,gg)
var oVQB=_mz(z,'view',['bindtap',12,'class',1,'data-pos',2],[],e,s,gg)
var fWQB=_mz(z,'image',['class',15,'src',1],[],e,s,gg)
_(oVQB,fWQB)
_(oTQB,oVQB)
var cXQB=_mz(z,'input',['bindconfirm',17,'bindfocus',1,'bindinput',2,'bindtap',3,'class',4,'confirmType',5,'data-pos',6,'focus',7,'placeholder',8,'style',9,'value',10],[],e,s,gg)
_(oTQB,cXQB)
var xUQB=_v()
_(oTQB,xUQB)
if(_oz(z,28,e,s,gg)){xUQB.wxVkey=1
var hYQB=_mz(z,'view',['catchtap',29,'class',1],[],e,s,gg)
var oZQB=_mz(z,'image',['alt',31,'class',1,'src',2],[],e,s,gg)
_(hYQB,oZQB)
_(xUQB,hYQB)
}
xUQB.wxXCkey=1
_(aPQB,oTQB)
var tQQB=_v()
_(aPQB,tQQB)
if(_oz(z,34,e,s,gg)){tQQB.wxVkey=1
var c1QB=_mz(z,'view',['bindtap',35,'class',1,'data-pos',2],[],e,s,gg)
var o2QB=_oz(z,38,e,s,gg)
_(c1QB,o2QB)
_(tQQB,c1QB)
}
tQQB.wxXCkey=1
_(oNQB,aPQB)
_(cMQB,oNQB)
var l3QB=_mz(z,'view',['class',39,'style',1],[],e,s,gg)
_(cMQB,l3QB)
_(r,cMQB)
return r
}
e_[x[69]]={f:m69,j:[],i:[],ti:[],ic:[]}
d_[x[70]]={}
var m70=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_71()
var t5QB=_mz(z,'view',['catchtap',0,'catchtouchmove',1,'class',1],[],e,s,gg)
var e6QB=_n('view')
_rz(z,e6QB,'class',3,e,s,gg)
var b7QB=_n('view')
_rz(z,b7QB,'class',4,e,s,gg)
var o8QB=_oz(z,5,e,s,gg)
_(b7QB,o8QB)
_(e6QB,b7QB)
var x9QB=_n('view')
_rz(z,x9QB,'class',6,e,s,gg)
var o0QB=_mz(z,'view',['catchtap',7,'class',1,'data-btn-name',2],[],e,s,gg)
var fARB=_n('view')
_rz(z,fARB,'class',10,e,s,gg)
var cBRB=_oz(z,11,e,s,gg)
_(fARB,cBRB)
_(o0QB,fARB)
_(x9QB,o0QB)
var hCRB=_mz(z,'view',['catchtap',12,'class',1],[],e,s,gg)
var oDRB=_n('view')
_rz(z,oDRB,'class',14,e,s,gg)
var cERB=_oz(z,15,e,s,gg)
_(oDRB,cERB)
_(hCRB,oDRB)
_(x9QB,hCRB)
_(e6QB,x9QB)
_(t5QB,e6QB)
_(r,t5QB)
return r
}
e_[x[70]]={f:m70,j:[],i:[],ti:[],ic:[]}
d_[x[71]]={}
var m71=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_72()
var lGRB=_n('view')
_rz(z,lGRB,'class',0,e,s,gg)
var aHRB=_v()
_(lGRB,aHRB)
if(_oz(z,1,e,s,gg)){aHRB.wxVkey=1
var tIRB=_n('view')
_rz(z,tIRB,'class',2,e,s,gg)
var eJRB=_v()
_(tIRB,eJRB)
var bKRB=function(xMRB,oLRB,oNRB,gg){
var cPRB=_n('view')
var hQRB=_n('view')
_rz(z,hQRB,'id',5,xMRB,oLRB,gg)
var oRRB=_mz(z,'view',['bindtap',6,'class',1,'data-index',2,'data-item',3,'data-pos',4],[],xMRB,oLRB,gg)
var cSRB=_n('view')
_rz(z,cSRB,'class',11,xMRB,oLRB,gg)
var lURB=_mz(z,'image',['class',12,'src',1],[],xMRB,oLRB,gg)
_(cSRB,lURB)
var aVRB=_n('view')
_rz(z,aVRB,'class',14,xMRB,oLRB,gg)
var tWRB=_n('rich-text')
_rz(z,tWRB,'nodes',15,xMRB,oLRB,gg)
_(aVRB,tWRB)
_(cSRB,aVRB)
var oTRB=_v()
_(cSRB,oTRB)
if(_oz(z,16,xMRB,oLRB,gg)){oTRB.wxVkey=1
var eXRB=_n('view')
_rz(z,eXRB,'class',17,xMRB,oLRB,gg)
var bYRB=_mz(z,'image',['class',18,'height',1,'src',2,'width',3],[],xMRB,oLRB,gg)
_(eXRB,bYRB)
_(oTRB,eXRB)
}
oTRB.wxXCkey=1
_(oRRB,cSRB)
_(hQRB,oRRB)
_(cPRB,hQRB)
_(oNRB,cPRB)
return oNRB
}
eJRB.wxXCkey=2
_2z(z,3,bKRB,e,s,gg,eJRB,'item','index','index')
_(aHRB,tIRB)
}
else if(_oz(z,22,e,s,gg)){aHRB.wxVkey=2
var oZRB=_n('view')
_rz(z,oZRB,'class',23,e,s,gg)
var x1RB=_mz(z,'view',['bindtap',24,'class',1,'data-keyword',2,'data-pos',3],[],e,s,gg)
var o2RB=_n('view')
_rz(z,o2RB,'class',28,e,s,gg)
var f3RB=_n('view')
_rz(z,f3RB,'class',29,e,s,gg)
var c4RB=_mz(z,'image',['class',30,'src',1],[],e,s,gg)
_(f3RB,c4RB)
var h5RB=_n('view')
_rz(z,h5RB,'class',32,e,s,gg)
var o6RB=_oz(z,33,e,s,gg)
_(h5RB,o6RB)
_(f3RB,h5RB)
_(o2RB,f3RB)
_(x1RB,o2RB)
_(oZRB,x1RB)
_(aHRB,oZRB)
}
aHRB.wxXCkey=1
_(r,lGRB)
return r
}
e_[x[71]]={f:m71,j:[],i:[],ti:[],ic:[]}
d_[x[72]]={}
d_[x[72]]["bookCard"]=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_73()
var b=x[72]+':bookCard'
r.wxVkey=b
gg.f=$gdc(f_["./search/pages/search/index.wxml"],"",1)
if(p_[b]){_wl(b,x[72]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['bindtap',69,'class',1,'data-card-index',2,'data-page-index',3],[],e,s,gg)
var xC=_n('view')
_rz(z,xC,'class',73,e,s,gg)
var fE=_n('view')
_rz(z,fE,'class',74,e,s,gg)
_(xC,fE)
var cF=_n('view')
_rz(z,cF,'class',75,e,s,gg)
_(xC,cF)
var oD=_v()
_(xC,oD)
if(_oz(z,76,e,s,gg)){oD.wxVkey=1
var hG=_mz(z,'image',['class',77,'src',1],[],e,s,gg)
_(oD,hG)
}
else if(_oz(z,79,e,s,gg)){oD.wxVkey=2
var oH=_mz(z,'image',['class',80,'src',1],[],e,s,gg)
_(oD,oH)
}
else if(_oz(z,82,e,s,gg)){oD.wxVkey=3
var cI=_mz(z,'image',['class',83,'src',1],[],e,s,gg)
_(oD,cI)
}
var oJ=_mz(z,'image',['class',85,'src',1],[],e,s,gg)
_(xC,oJ)
oD.wxXCkey=1
_(oB,xC)
var lK=_n('view')
_rz(z,lK,'class',87,e,s,gg)
var aL=_n('view')
_rz(z,aL,'class',88,e,s,gg)
var eN=_n('view')
_rz(z,eN,'class',89,e,s,gg)
var bO=_n('rich-text')
_rz(z,bO,'nodes',90,e,s,gg)
_(eN,bO)
_(aL,eN)
var tM=_v()
_(aL,tM)
if(_oz(z,91,e,s,gg)){tM.wxVkey=1
var oP=_n('view')
_rz(z,oP,'class',92,e,s,gg)
var xQ=_n('view')
_rz(z,xQ,'class',93,e,s,gg)
var oR=_oz(z,94,e,s,gg)
_(xQ,oR)
_(oP,xQ)
var fS=_n('view')
_rz(z,fS,'class',95,e,s,gg)
var cT=_oz(z,96,e,s,gg)
_(fS,cT)
_(oP,fS)
_(tM,oP)
}
tM.wxXCkey=1
_(lK,aL)
var hU=_n('view')
_rz(z,hU,'class',97,e,s,gg)
var oV=_n('rich-text')
_rz(z,oV,'nodes',98,e,s,gg)
_(hU,oV)
_(lK,hU)
var cW=_n('view')
_rz(z,cW,'class',99,e,s,gg)
var oX=_n('rich-text')
_rz(z,oX,'nodes',100,e,s,gg)
_(cW,oX)
_(lK,cW)
_(oB,lK)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m72=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_73()
var o8RB=_n('view')
_rz(z,o8RB,'class',0,e,s,gg)
var a0RB=_mz(z,'search-bar',['bind:onDelInputTap',1,'bind:onKeyInput',1,'bind:onNavBackIconTap',2,'bind:onSearchBarConfirm',3,'bind:onSearchBarFocused',4,'bind:onSearchResultFocusTap',5,'focus',6,'inputValue',7,'options',8,'pageType',9],[],e,s,gg)
_(o8RB,a0RB)
var l9RB=_v()
_(o8RB,l9RB)
if(_oz(z,11,e,s,gg)){l9RB.wxVkey=1
var tASB=_n('view')
var eBSB=_mz(z,'sug-list',['bind:refreshSearchResult',12,'inputValue',1,'pageType',2],[],e,s,gg)
_(tASB,eBSB)
_(l9RB,tASB)
}
else{l9RB.wxVkey=2
var bCSB=_n('view')
var oDSB=_v()
_(bCSB,oDSB)
if(_oz(z,15,e,s,gg)){oDSB.wxVkey=1
var xESB=_mz(z,'view',['class',16,'style',1],[],e,s,gg)
var oFSB=_v()
_(xESB,oFSB)
if(_oz(z,18,e,s,gg)){oFSB.wxVkey=1
var fGSB=_mz(z,'image',['class',19,'src',1],[],e,s,gg)
_(oFSB,fGSB)
var cHSB=_n('view')
_rz(z,cHSB,'class',21,e,s,gg)
var hISB=_oz(z,22,e,s,gg)
_(cHSB,hISB)
_(oFSB,cHSB)
var oJSB=_n('view')
_rz(z,oJSB,'class',23,e,s,gg)
var cKSB=_oz(z,24,e,s,gg)
_(oJSB,cKSB)
_(oFSB,oJSB)
var oLSB=_mz(z,'view',['bindtap',25,'class',1],[],e,s,gg)
var lMSB=_oz(z,27,e,s,gg)
_(oLSB,lMSB)
_(oFSB,oLSB)
}
else if(_oz(z,28,e,s,gg)){oFSB.wxVkey=2
var aNSB=_mz(z,'image',['class',29,'src',1],[],e,s,gg)
_(oFSB,aNSB)
var tOSB=_n('view')
_rz(z,tOSB,'class',31,e,s,gg)
var ePSB=_oz(z,32,e,s,gg)
_(tOSB,ePSB)
_(oFSB,tOSB)
var bQSB=_n('view')
_rz(z,bQSB,'class',33,e,s,gg)
var oRSB=_oz(z,34,e,s,gg)
_(bQSB,oRSB)
_(oFSB,bQSB)
}
else if(_oz(z,35,e,s,gg)){oFSB.wxVkey=3
var xSSB=_mz(z,'image',['class',36,'src',1],[],e,s,gg)
_(oFSB,xSSB)
var oTSB=_n('view')
_rz(z,oTSB,'class',38,e,s,gg)
var fUSB=_oz(z,39,e,s,gg)
_(oTSB,fUSB)
_(oFSB,oTSB)
var cVSB=_mz(z,'view',['bindtap',40,'class',1],[],e,s,gg)
var hWSB=_oz(z,42,e,s,gg)
_(cVSB,hWSB)
_(oFSB,cVSB)
}
oFSB.wxXCkey=1
_(oDSB,xESB)
}
else{oDSB.wxVkey=2
var oXSB=_mz(z,'view',['class',43,'style',1],[],e,s,gg)
var cYSB=_v()
_(oXSB,cYSB)
if(_oz(z,45,e,s,gg)){cYSB.wxVkey=1
var l1SB=_n('view')
_rz(z,l1SB,'class',46,e,s,gg)
var a2SB=_mz(z,'image',['class',47,'src',1],[],e,s,gg)
_(l1SB,a2SB)
_(cYSB,l1SB)
}
else{cYSB.wxVkey=2
var t3SB=_n('view')
_rz(z,t3SB,'style',49,e,s,gg)
var e4SB=_v()
_(t3SB,e4SB)
var b5SB=function(x7SB,o6SB,o8SB,gg){
var c0SB=_mz(z,'view',['class',54,'data-page-index',1],[],x7SB,o6SB,gg)
var hATB=_v()
_(c0SB,hATB)
if(_oz(z,56,x7SB,o6SB,gg)){hATB.wxVkey=1
var oBTB=_v()
_(hATB,oBTB)
var cCTB=function(lETB,oDTB,aFTB,gg){
var eHTB=_v()
_(aFTB,eHTB)
var bITB=_oz(z,62,lETB,oDTB,gg)
var oJTB=_gd(x[72],bITB,e_,d_)
if(oJTB){
var xKTB=_1z(z,61,lETB,oDTB,gg) || {}
var cur_globalf=gg.f
eHTB.wxXCkey=3
oJTB(xKTB,xKTB,eHTB,gg)
gg.f=cur_globalf
}
else _w(bITB,x[72],1,2382)
return aFTB
}
oBTB.wxXCkey=2
_2z(z,59,cCTB,x7SB,o6SB,gg,oBTB,'card','cardIndex','cardIndex')
}
else{hATB.wxVkey=2
var oLTB=_mz(z,'view',['class',63,'style',1],[],x7SB,o6SB,gg)
_(hATB,oLTB)
}
hATB.wxXCkey=1
_(o8SB,c0SB)
return o8SB
}
e4SB.wxXCkey=2
_2z(z,52,b5SB,e,s,gg,e4SB,'pageData','pageIndex','pageIndex')
_(cYSB,t3SB)
}
var oZSB=_v()
_(oXSB,oZSB)
if(_oz(z,65,e,s,gg)){oZSB.wxVkey=1
var fMTB=_n('view')
_rz(z,fMTB,'class',66,e,s,gg)
var cNTB=_oz(z,67,e,s,gg)
_(fMTB,cNTB)
_(oZSB,fMTB)
}
cYSB.wxXCkey=1
oZSB.wxXCkey=1
_(oDSB,oXSB)
}
oDSB.wxXCkey=1
_(l9RB,bCSB)
}
l9RB.wxXCkey=1
l9RB.wxXCkey=3
_(r,o8RB)
return r
}
e_[x[72]]={f:m72,j:[],i:[],ti:[],ic:[]}
d_[x[73]]={}
var m73=function(e,s,r,gg){
var z=gz$gwx_wx4550a456696a513a_74()
var oPTB=_n('view')
_rz(z,oPTB,'class',0,e,s,gg)
var cQTB=_mz(z,'search-bar',['bind:onDelInputTap',1,'bind:onKeyInput',1,'bind:onSearchBarConfirm',2,'bind:onSearchBarFocused',3,'focus',4,'globalId',5,'inputValue',6,'options',7,'pageType',8,'placeholder',9,'searchId',10],[],e,s,gg)
_(oPTB,cQTB)
var oRTB=_n('view')
_rz(z,oRTB,'id',12,e,s,gg)
var lSTB=_n('view')
_rz(z,lSTB,'hidden',13,e,s,gg)
var aTTB=_mz(z,'before-search',['bind:clickLabelItem',14,'inputValue',1,'options',2,'placeholder',3,'searchId',4,'source',5],[],e,s,gg)
_(lSTB,aTTB)
_(oRTB,lSTB)
var tUTB=_n('view')
_rz(z,tUTB,'hidden',20,e,s,gg)
var eVTB=_mz(z,'sug-list',['inputValue',21,'pageType',1,'placeholder',2,'searchId',3],[],e,s,gg)
_(tUTB,eVTB)
_(oRTB,tUTB)
_(oPTB,oRTB)
_(r,oPTB)
return r
}
e_[x[73]]={f:m73,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
window.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
if(typeof(window.__webview_engine_version__)!='undefined'&&window.__webview_engine_version__+1e-6>=0.02+1e-6&&window.__mergeData__)
{
env=window.__mergeData__(env,dd);
}
try{
main(env,{},root,global);
_tsd(root)
if(typeof(window.__webview_engine_version__)=='undefined'|| window.__webview_engine_version__+1e-6<0.01+1e-6){return _ev(root);}
}catch(err){
console.log(err)
}
return root;
}
}
}

	__wxAppCode__['plugin-private://wx4550a456696a513a/components/addToShelfModal/index.wxml'] = $gwx_wx4550a456696a513a( './components/addToShelfModal/index.wxml' );
		__wxAppCode__['plugin-private://wx4550a456696a513a/components/app-subscribe/index.wxml'] = $gwx_wx4550a456696a513a( './components/app-subscribe/index.wxml' );
		__wxAppCode__['plugin-private://wx4550a456696a513a/components/audio-player/components/audio-content/index.wxml'] = $gwx_wx4550a456696a513a( './components/audio-player/components/audio-content/index.wxml' );
		__wxAppCode__['plugin-private://wx4550a456696a513a/components/audio-player/components/playbackRateSelector/index.wxml'] = $gwx_wx4550a456696a513a( './components/audio-player/components/playbackRateSelector/index.wxml' );
		__wxAppCode__['plugin-private://wx4550a456696a513a/components/audio-player/index.wxml'] = $gwx_wx4550a456696a513a( './components/audio-player/index.wxml' );
		__wxAppCode__['plugin-private://wx4550a456696a513a/components/book-comment-textarea/index.wxml'] = $gwx_wx4550a456696a513a( './components/book-comment-textarea/index.wxml' );
		__wxAppCode__['plugin-private://wx4550a456696a513a/components/book-end-recommend/index.wxml'] = $gwx_wx4550a456696a513a( './components/book-end-recommend/index.wxml' );
		__wxAppCode__['plugin-private://wx4550a456696a513a/components/bookContent/index.wxml'] = $gwx_wx4550a456696a513a( './components/bookContent/index.wxml' );
		__wxAppCode__['plugin-private://wx4550a456696a513a/components/bookstoreLeaveModal/index.wxml'] = $gwx_wx4550a456696a513a( './components/bookstoreLeaveModal/index.wxml' );
		__wxAppCode__['plugin-private://wx4550a456696a513a/components/cash-task-card/index.wxml'] = $gwx_wx4550a456696a513a( './components/cash-task-card/index.wxml' );
		__wxAppCode__['plugin-private://wx4550a456696a513a/components/chapter-end-recommend/index.wxml'] = $gwx_wx4550a456696a513a( './components/chapter-end-recommend/index.wxml' );
		__wxAppCode__['plugin-private://wx4550a456696a513a/components/coupon-guide/index.wxml'] = $gwx_wx4550a456696a513a( './components/coupon-guide/index.wxml' );
		__wxAppCode__['plugin-private://wx4550a456696a513a/components/coupon-modal/index.wxml'] = $gwx_wx4550a456696a513a( './components/coupon-modal/index.wxml' );
		__wxAppCode__['plugin-private://wx4550a456696a513a/components/coupon-task/index.wxml'] = $gwx_wx4550a456696a513a( './components/coupon-task/index.wxml' );
		__wxAppCode__['plugin-private://wx4550a456696a513a/components/delete-btn/index.wxml'] = $gwx_wx4550a456696a513a( './components/delete-btn/index.wxml' );
		__wxAppCode__['plugin-private://wx4550a456696a513a/components/drawer/index.wxml'] = $gwx_wx4550a456696a513a( './components/drawer/index.wxml' );
		__wxAppCode__['plugin-private://wx4550a456696a513a/components/enterGuideModal/index.wxml'] = $gwx_wx4550a456696a513a( './components/enterGuideModal/index.wxml' );
		__wxAppCode__['plugin-private://wx4550a456696a513a/components/highScoreCard/index.wxml'] = $gwx_wx4550a456696a513a( './components/highScoreCard/index.wxml' );
		__wxAppCode__['plugin-private://wx4550a456696a513a/components/hookModal/index.wxml'] = $gwx_wx4550a456696a513a( './components/hookModal/index.wxml' );
		__wxAppCode__['plugin-private://wx4550a456696a513a/components/index-add-favorite-btn/index.wxml'] = $gwx_wx4550a456696a513a( './components/index-add-favorite-btn/index.wxml' );
		__wxAppCode__['plugin-private://wx4550a456696a513a/components/index-search-bar/index.wxml'] = $gwx_wx4550a456696a513a( './components/index-search-bar/index.wxml' );
		__wxAppCode__['plugin-private://wx4550a456696a513a/components/listen-task-capsule/index.wxml'] = $gwx_wx4550a456696a513a( './components/listen-task-capsule/index.wxml' );
		__wxAppCode__['plugin-private://wx4550a456696a513a/components/listenCard/index.wxml'] = $gwx_wx4550a456696a513a( './components/listenCard/index.wxml' );
		__wxAppCode__['plugin-private://wx4550a456696a513a/components/login-reminder/index.wxml'] = $gwx_wx4550a456696a513a( './components/login-reminder/index.wxml' );
		__wxAppCode__['plugin-private://wx4550a456696a513a/components/modal/index.wxml'] = $gwx_wx4550a456696a513a( './components/modal/index.wxml' );
		__wxAppCode__['plugin-private://wx4550a456696a513a/components/newUserWelfareModal/index.wxml'] = $gwx_wx4550a456696a513a( './components/newUserWelfareModal/index.wxml' );
		__wxAppCode__['plugin-private://wx4550a456696a513a/components/nodata/index.wxml'] = $gwx_wx4550a456696a513a( './components/nodata/index.wxml' );
		__wxAppCode__['plugin-private://wx4550a456696a513a/components/notValidBook/index.wxml'] = $gwx_wx4550a456696a513a( './components/notValidBook/index.wxml' );
		__wxAppCode__['plugin-private://wx4550a456696a513a/components/novel-tab-bar/index.wxml'] = $gwx_wx4550a456696a513a( './components/novel-tab-bar/index.wxml' );
		__wxAppCode__['plugin-private://wx4550a456696a513a/components/public/book-feed/index.wxml'] = $gwx_wx4550a456696a513a( './components/public/book-feed/index.wxml' );
		__wxAppCode__['plugin-private://wx4550a456696a513a/components/public/novel-mine/index.wxml'] = $gwx_wx4550a456696a513a( './components/public/novel-mine/index.wxml' );
		__wxAppCode__['plugin-private://wx4550a456696a513a/components/public/recommend-for-entertainment/index.wxml'] = $gwx_wx4550a456696a513a( './components/public/recommend-for-entertainment/index.wxml' );
		__wxAppCode__['plugin-private://wx4550a456696a513a/components/public/recommend-list-book-comp/index.wxml'] = $gwx_wx4550a456696a513a( './components/public/recommend-list-book-comp/index.wxml' );
		__wxAppCode__['plugin-private://wx4550a456696a513a/components/rank-list-book/index.wxml'] = $gwx_wx4550a456696a513a( './components/rank-list-book/index.wxml' );
		__wxAppCode__['plugin-private://wx4550a456696a513a/components/rank-list/index.wxml'] = $gwx_wx4550a456696a513a( './components/rank-list/index.wxml' );
		__wxAppCode__['plugin-private://wx4550a456696a513a/components/reader-config/index.wxml'] = $gwx_wx4550a456696a513a( './components/reader-config/index.wxml' );
		__wxAppCode__['plugin-private://wx4550a456696a513a/components/readerLeaveModal/index.wxml'] = $gwx_wx4550a456696a513a( './components/readerLeaveModal/index.wxml' );
		__wxAppCode__['plugin-private://wx4550a456696a513a/components/reading-area/index.wxml'] = $gwx_wx4550a456696a513a( './components/reading-area/index.wxml' );
		__wxAppCode__['plugin-private://wx4550a456696a513a/components/readingBanner/index.wxml'] = $gwx_wx4550a456696a513a( './components/readingBanner/index.wxml' );
		__wxAppCode__['plugin-private://wx4550a456696a513a/components/recommend-list-book/index.wxml'] = $gwx_wx4550a456696a513a( './components/recommend-list-book/index.wxml' );
		__wxAppCode__['plugin-private://wx4550a456696a513a/components/scene-task-modal/index.wxml'] = $gwx_wx4550a456696a513a( './components/scene-task-modal/index.wxml' );
		__wxAppCode__['plugin-private://wx4550a456696a513a/components/select-taste/index.wxml'] = $gwx_wx4550a456696a513a( './components/select-taste/index.wxml' );
		__wxAppCode__['plugin-private://wx4550a456696a513a/components/slider/index.wxml'] = $gwx_wx4550a456696a513a( './components/slider/index.wxml' );
		__wxAppCode__['plugin-private://wx4550a456696a513a/components/stopNewUserBackModal/index.wxml'] = $gwx_wx4550a456696a513a( './components/stopNewUserBackModal/index.wxml' );
		__wxAppCode__['plugin-private://wx4550a456696a513a/components/task-capsule/index.wxml'] = $gwx_wx4550a456696a513a( './components/task-capsule/index.wxml' );
		__wxAppCode__['plugin-private://wx4550a456696a513a/components/task-of-coin/index.wxml'] = $gwx_wx4550a456696a513a( './components/task-of-coin/index.wxml' );
		__wxAppCode__['plugin-private://wx4550a456696a513a/components/taskWelfareLimit/index.wxml'] = $gwx_wx4550a456696a513a( './components/taskWelfareLimit/index.wxml' );
		__wxAppCode__['plugin-private://wx4550a456696a513a/components/updatePushModal/index.wxml'] = $gwx_wx4550a456696a513a( './components/updatePushModal/index.wxml' );
		__wxAppCode__['plugin-private://wx4550a456696a513a/components/welfare-aside/index.wxml'] = $gwx_wx4550a456696a513a( './components/welfare-aside/index.wxml' );
		__wxAppCode__['plugin-private://wx4550a456696a513a/custom-tab-bar/index.wxml'] = $gwx_wx4550a456696a513a( './custom-tab-bar/index.wxml' );
		__wxAppCode__['plugin-private://wx4550a456696a513a/pages/bookHighScore/index.wxml'] = $gwx_wx4550a456696a513a( './pages/bookHighScore/index.wxml' );
		__wxAppCode__['plugin-private://wx4550a456696a513a/pages/bookHistory/index.wxml'] = $gwx_wx4550a456696a513a( './pages/bookHistory/index.wxml' );
		__wxAppCode__['plugin-private://wx4550a456696a513a/pages/bookShelf/index.wxml'] = $gwx_wx4550a456696a513a( './pages/bookShelf/index.wxml' );
		__wxAppCode__['plugin-private://wx4550a456696a513a/pages/changeTaste/index.wxml'] = $gwx_wx4550a456696a513a( './pages/changeTaste/index.wxml' );
		__wxAppCode__['plugin-private://wx4550a456696a513a/pages/index/index.wxml'] = $gwx_wx4550a456696a513a( './pages/index/index.wxml' );
		__wxAppCode__['plugin-private://wx4550a456696a513a/pages/inform/index.wxml'] = $gwx_wx4550a456696a513a( './pages/inform/index.wxml' );
		__wxAppCode__['plugin-private://wx4550a456696a513a/pages/reader/components/audio-listen/index.wxml'] = $gwx_wx4550a456696a513a( './pages/reader/components/audio-listen/index.wxml' );
		__wxAppCode__['plugin-private://wx4550a456696a513a/pages/reader/components/audio-volume/index.wxml'] = $gwx_wx4550a456696a513a( './pages/reader/components/audio-volume/index.wxml' );
		__wxAppCode__['plugin-private://wx4550a456696a513a/pages/reader/components/bottom-task-modal/index.wxml'] = $gwx_wx4550a456696a513a( './pages/reader/components/bottom-task-modal/index.wxml' );
		__wxAppCode__['plugin-private://wx4550a456696a513a/pages/reader/components/cover-book-comment/index.wxml'] = $gwx_wx4550a456696a513a( './pages/reader/components/cover-book-comment/index.wxml' );
		__wxAppCode__['plugin-private://wx4550a456696a513a/pages/reader/index.wxml'] = $gwx_wx4550a456696a513a( './pages/reader/index.wxml' );
		__wxAppCode__['plugin-private://wx4550a456696a513a/pages/welfareArea/components/base/index.wxml'] = $gwx_wx4550a456696a513a( './pages/welfareArea/components/base/index.wxml' );
		__wxAppCode__['plugin-private://wx4550a456696a513a/pages/welfareArea/components/signArea/index.wxml'] = $gwx_wx4550a456696a513a( './pages/welfareArea/components/signArea/index.wxml' );
		__wxAppCode__['plugin-private://wx4550a456696a513a/pages/welfareArea/components/taskArea/index.wxml'] = $gwx_wx4550a456696a513a( './pages/welfareArea/components/taskArea/index.wxml' );
		__wxAppCode__['plugin-private://wx4550a456696a513a/pages/welfareArea/components/withdrawArea/index.wxml'] = $gwx_wx4550a456696a513a( './pages/welfareArea/components/withdrawArea/index.wxml' );
		__wxAppCode__['plugin-private://wx4550a456696a513a/pages/welfareArea/detail/index.wxml'] = $gwx_wx4550a456696a513a( './pages/welfareArea/detail/index.wxml' );
		__wxAppCode__['plugin-private://wx4550a456696a513a/pages/welfareArea/index/index.wxml'] = $gwx_wx4550a456696a513a( './pages/welfareArea/index/index.wxml' );
		__wxAppCode__['plugin-private://wx4550a456696a513a/pages/welfareArea/lite/index.wxml'] = $gwx_wx4550a456696a513a( './pages/welfareArea/lite/index.wxml' );
		__wxAppCode__['plugin-private://wx4550a456696a513a/search/components/before-search/index.wxml'] = $gwx_wx4550a456696a513a( './search/components/before-search/index.wxml' );
		__wxAppCode__['plugin-private://wx4550a456696a513a/search/components/search-bar/index.wxml'] = $gwx_wx4550a456696a513a( './search/components/search-bar/index.wxml' );
		__wxAppCode__['plugin-private://wx4550a456696a513a/search/components/searchHistoryDeleteModal/index.wxml'] = $gwx_wx4550a456696a513a( './search/components/searchHistoryDeleteModal/index.wxml' );
		__wxAppCode__['plugin-private://wx4550a456696a513a/search/components/sug-list/index.wxml'] = $gwx_wx4550a456696a513a( './search/components/sug-list/index.wxml' );
		__wxAppCode__['plugin-private://wx4550a456696a513a/search/pages/search/index.wxml'] = $gwx_wx4550a456696a513a( './search/pages/search/index.wxml' );
		__wxAppCode__['plugin-private://wx4550a456696a513a/search/pages/searchEdu/index.wxml'] = $gwx_wx4550a456696a513a( './search/pages/searchEdu/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){var BASE_DEVICE_WIDTH = 750;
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
setCssToHead([])();
__wxAppCode__['plugin-private://wx4550a456696a513a/components/addToShelfModal/index.wxss'] = setCssToHead([".",[1],"modal{background:rgba(0,0,0,.6);bottom:0;height:100%;left:0;position:fixed;width:100%;z-index:500}\n.",[1],"modal-container{background-color:#fff;border-radius:",[0,36],";bottom:50%;left:",[0,62],";padding-bottom:",[0,32],";position:absolute;-webkit-transform:translateY(50%);transform:translateY(50%);width:",[0,624],"}\n.",[1],"bar-close{height:",[0,32],";padding:",[0,20],";position:absolute;right:",[0,0],";width:",[0,32],"}\n.",[1],"close-black{-webkit-filter:invert(100%);filter:invert(100%)}\n.",[1],"bar-title{color:#0d0d0d;-webkit-flex:1;flex:1;font-family:PingFangSC-Medium;font-size:",[0,36],";font-weight:500;letter-spacing:0;line-height:",[0,36],";margin-top:",[0,48],";opacity:.9;text-align:center;width:100%}\n.",[1],"book-info{color:rgba(0,0,0,.88);font-family:PingFangSC-Regular;font-size:",[0,28],";font-weight:400;margin-top:",[0,32],";opacity:.6;padding:0 ",[0,32],";text-align:center;width:calc(100% - ",[0,64],")}\n.",[1],"group-btns{display:-webkit-flex;display:flex;-webkit-justify-content:space-between;justify-content:space-between;margin:",[0,48]," ",[0,32]," 0;width:",[0,560],"}\n.",[1],"btn-action{border-radius:",[0,40],";font-family:PingFangSC-Medium;font-size:",[0,30],";font-weight:500;height:",[0,80],";letter-spacing:0;line-height:",[0,80],";text-align:center;width:",[0,272],"}\n.",[1],"btn-border{border:",[0,1]," solid rgba(0,0,0,.2)}\n.",[1],"highlight-yellow{background:#ffe74d}\n.",[1],"btn-black-mode{background:hsla(0,0%,100%,.08);color:hsla(0,0%,100%,.5)}\n.",[1],"btn-normal-mode{color:#000}\n.",[1],"text-dark-mode-7{color:hsla(0,0%,100%,.7)}\n.",[1],"text-dark-mode-5{color:hsla(0,0%,100%,.5)}\n.",[1],"text-ellipsis{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n",],undefined,{path:"./components/addToShelfModal/index.wxss"});__wxAppCode__['plugin-private://wx4550a456696a513a/components/app-subscribe/index.wxss'] = setCssToHead([],undefined,{path:"./components/app-subscribe/index.wxss"});__wxAppCode__['plugin-private://wx4550a456696a513a/components/audio-player/components/audio-content/index.wxss'] = setCssToHead([".",[1],"audio-content-list{width:",[0,750],"}\n.",[1],"scroll-wrap{border-bottom:",[0,1]," solid rgba(0,0,0,.06);border-top:",[0,1]," solid rgba(0,0,0,.06);height:",[0,1043],";width:",[0,750],"}\n.",[1],"short-height{height:",[0,843],"}\n.",[1],"audio-item{-webkit-align-items:center;align-items:center;border-bottom:",[0,1]," solid rgba(0,0,0,.06);box-sizing:border-box;color:rgba(0,0,0,.9);display:-webkit-flex;display:flex;font-size:",[0,28],";font-weight:400;height:",[0,100],";-webkit-justify-content:space-between;justify-content:space-between;line-height:",[0,100],";margin:0 ",[0,32],";text-align:left;width:",[0,686],"}\n.",[1],"audio-item-left,.",[1],"auido-item-right{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;height:100%}\n.",[1],"audio-item-text{height:100%;margin-right:",[0,12],";max-width:",[0,686],"}\n.",[1],"chapter-in-listen-text{max-width:",[0,520],"}\n.",[1],"audio-item-hot{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;height:100%;width:",[0,28],"}\n.",[1],"audio-item-hot-img{height:",[0,28],";width:",[0,28],"}\n.",[1],"audio-item-progress{color:#e79916;font-family:PingFang SC;font-size:",[0,24],"}\n.",[1],"no-border{border:0}\n.",[1],"text-ellipsis{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"audio-choose{color:#e79916;font-weight:700}\n.",[1],"no-audio{color:rgba(0,0,0,.24)}\n",],undefined,{path:"./components/audio-player/components/audio-content/index.wxss"});__wxAppCode__['plugin-private://wx4550a456696a513a/components/audio-player/components/playbackRateSelector/index.wxss'] = setCssToHead([".",[1],"playback-rate-container{background:#fff;padding-bottom:",[0,68],";width:",[0,750],"}\n.",[1],"playback-rate-title{box-sizing:border-box;display:-webkit-flex;display:flex;height:",[0,120],";-webkit-justify-content:center;justify-content:center;padding:",[0,36]," ",[0,24]," ",[0,48],"}\n.",[1],"playback-rate-title wx-image{height:",[0,48],";position:absolute;right:",[0,24],";top:",[0,30],";width:",[0,48],"}\n.",[1],"playback-rate-title wx-text{color:rgba(0,0,0,.9);font-family:PingFangSC-Medium;font-size:",[0,36],";font-weight:500;line-height:",[0,36],";text-align:center}\n.",[1],"playback-rate-item{-webkit-align-items:center;align-items:center;box-sizing:border-box;display:-webkit-flex;display:flex;height:",[0,100],";-webkit-justify-content:space-between;justify-content:space-between;padding:",[0,28]," ",[0,32]," ",[0,32],";width:",[0,750],"}\n.",[1],"playback-rate-item wx-image{height:",[0,40],";width:",[0,40],"}\n.",[1],"playback-rate-normal{color:#000;font-family:PingFangSC-Regular;font-size:",[0,28],";font-weight:400}\n.",[1],"playback-rate-selected{color:#f70;font-family:PingFangSC-Medium;font-size:",[0,28],";font-weight:500}\n.",[1],"playback-rate-content{position:relative;width:",[0,750],"}\n.",[1],"playback-rate-content::after{background:#000;box-sizing:border-box;content:\x22\x22;height:",[0,2],";left:0;opacity:.06;position:absolute;top:0;-webkit-transform:scale(.5);transform:scale(.5);-webkit-transform-origin:0 0;transform-origin:0 0;width:200%}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./components/audio-player/components/playbackRateSelector/index.wxss:1:747)",{path:"./components/audio-player/components/playbackRateSelector/index.wxss"});__wxAppCode__['plugin-private://wx4550a456696a513a/components/audio-player/index.wxss'] = setCssToHead([".",[1],"listen-block{background-color:initial;margin-bottom:env(safe-area-inset-bottom);position:fixed;right:",[0,32],";z-index:8}\n.",[1],"big-bottom{bottom:",[0,250],"}\n.",[1],"small-bottom{bottom:",[0,144],"}\n.",[1],"listen-btn{background-size:cover;height:",[0,104],";position:relative;width:",[0,104],"}\n.",[1],"listen-guide{background-position:0 0;background-repeat:no-repeat;background-size:100%;height:",[0,72],";position:absolute;right:",[0,112],";top:50%;-webkit-transform:translate(0,-50%);transform:translate(0,-50%);width:",[0,241],"}\n.",[1],"album-block{background-color:initial;left:",[0,32],";margin-bottom:env(safe-area-inset-bottom);position:fixed;transition:margin-bottom .2s ease-in;z-index:8}\n.",[1],"add-margin-bottom{margin-bottom:",[0,120],"}\n.",[1],"normal-margin-bottom{margin-bottom:env(safe-area-inset-bottom)}\n.",[1],"album-group{-webkit-align-items:center;align-items:center;border-radius:",[0,46],";display:-webkit-flex;display:flex;height:",[0,92],";-webkit-justify-content:space-between;justify-content:space-between;width:",[0,236],"}\n.",[1],"album-cover-img{border-radius:100%;height:",[0,76],";margin-left:",[0,8],";width:",[0,76],"}\n@-webkit-keyframes rotation{from{-webkit-transform:rotate(0);transform:rotate(0)}\nto{-webkit-transform:rotate(1turn);transform:rotate(1turn)}\n}@keyframes rotation{from{-webkit-transform:rotate(0);transform:rotate(0)}\nto{-webkit-transform:rotate(1turn);transform:rotate(1turn)}\n}.",[1],"img-rotate{-webkit-animation:rotation 12s linear infinite;animation:rotation 12s linear infinite}\n.",[1],"img-rotate,.",[1],"img-run-rotate{-webkit-animation-play-state:running;animation-play-state:running}\n.",[1],"img-stop-rotate{-webkit-animation-play-state:paused;animation-play-state:paused}\n.",[1],"close-img,.",[1],"play-img{height:",[0,44],";width:",[0,44],"}\n.",[1],"close-img{margin-right:",[0,20],"}\n.",[1],"audio-slider-wrap{display:-webkit-flex;display:flex;height:",[0,36],";margin-top:",[0,68],";position:relative;width:",[0,750],"}\n.",[1],"slider-left-block{width:",[0,60],"}\n.",[1],"audio-slider-shrink-top{margin-top:",[0,48],"}\n.",[1],"audio-slider-block{width:",[0,630],"}\n.",[1],"slider-btn-float{background-color:#000;border-radius:",[0,34],";color:#fff;font-family:PingFang SC;font-size:",[0,24],";height:",[0,68],";left:",[0,0],";line-height:",[0,68],";position:absolute;text-align:center;top:",[0,-104],";width:",[0,188],"}\n.",[1],"slider-box{left:0;opacity:1;position:absolute;top:0;width:100%}\n.",[1],"slider-line{background:rgba(0,0,0,.1);width:",[0,630],"}\n.",[1],"slider-line,.",[1],"slider-line-active{height:",[0,6],";left:",[0,60],";position:absolute;top:",[0,83],"}\n.",[1],"slider-line-active{background:#000;width:",[0,0],"}\n.",[1],"slider-btn{background:#000;border-radius:",[0,18],";color:#fff;font-family:PingFang SC;font-size:",[0,20],";height:",[0,36],";line-height:",[0,36],";position:absolute;text-align:center;top:",[0,68],";width:",[0,140],"}\n.",[1],"btn-remain{opacity:.5;position:absolute}\n.",[1],"audio-player{background-color:#fff;bottom:0;height:",[0,.1],";left:0;overflow:hidden;position:fixed;text-align:center;transition:height .2s ease-in;width:100%;z-index:111}\n.",[1],"player-hidden{bottom:",[0,-10],";height:",[0,.1],"}\n.",[1],"player-show{height:100%}\n.",[1],"player-nav-bar{box-sizing:border-box;height:",[0,88],";-webkit-justify-content:space-between;justify-content:space-between;width:100%}\n.",[1],"nav-bar-left,.",[1],"player-nav-bar{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex}\n.",[1],"back-img{height:",[0,36],";padding:",[0,26]," ",[0,4]," ",[0,26]," ",[0,32],";width:",[0,36],"}\n.",[1],"listen-task-capsule{margin-right:",[0,210],"}\n.",[1],"listen-and-read{color:rgba(0,0,0,.9);font-family:PingFang SC;font-size:",[0,28],";padding:",[0,26]," ",[0,32]," ",[0,26]," ",[0,4],"}\n.",[1],"nav-bar-right{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex}\n.",[1],"add-to-shelf{color:rgba(0,0,0,.9);font-family:PingFang SC;font-size:",[0,28],";margin-right:",[0,48],"}\n.",[1],"join-text{color:rgba(0,0,0,.3)}\n.",[1],"share-btn{-webkit-tap-highlight-color:transparent;background-color:initial;border:0;height:",[0,48],";margin:0 ",[0,32]," 0 0;padding:0;position:relative;width:",[0,48],"}\n.",[1],"share-btn::after{border:0}\n.",[1],"share-btn-img{height:",[0,48],";left:0;margin:0;padding:0;position:absolute;top:0;width:",[0,48],"}\n.",[1],"flex-box{display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;-webkit-justify-content:space-between;justify-content:space-between}\n.",[1],"book-info-block{margin-top:",[0,88],"}\n.",[1],"book-info-block-shink-margin{margin-top:",[0,28],"}\n.",[1],"cover-img{border-radius:",[0,12],";height:",[0,469],";margin-bottom:",[0,48],";width:",[0,352],"}\n.",[1],"chapter-name{font-size:",[0,44],";font-weight:700;opacity:.9}\n.",[1],"book-name,.",[1],"chapter-name{color:#000;margin-bottom:",[0,16],";margin-left:",[0,59],";overflow:hidden;text-align:center;text-overflow:ellipsis;white-space:nowrap;width:",[0,632],"}\n.",[1],"book-name{font-size:",[0,24],";opacity:.7}\n.",[1],"player-set{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center;margin:",[0,70]," 0 ",[0,96],"}\n.",[1],"player-set-shink-margin{margin:",[0,48]," 0 ",[0,96],"}\n.",[1],"next-btn,.",[1],"prev-btn{height:",[0,44],";width:",[0,44],"}\n.",[1],"play-status{height:",[0,80],";margin:0 ",[0,92],";width:",[0,80],"}\n.",[1],"fast-btn{height:",[0,48],";width:",[0,48],"}\n.",[1],"fast-backward{margin-right:",[0,92],"}\n.",[1],"fast-forward{margin-left:",[0,92],"}\n.",[1],"audio-player-operate-container{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-justify-content:space-around;justify-content:space-around;margin-top:",[0,160],";position:relative}\n.",[1],"audio-player-operate-container-shink-margin{margin-top:",[0,103],"}\n.",[1],"audio-content-btn{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;-webkit-justify-content:center;justify-content:center;width:",[0,90],"}\n.",[1],"content-img{height:",[0,48],";width:",[0,48],"}\n.",[1],"content-number{color:#4c4c4c}\n.",[1],"content-number,.",[1],"gray-content-number{font-family:PingFangSC-Regular;font-size:",[0,20],";font-weight:400;text-align:center}\n.",[1],"gray-content-number{color:rgba(0,0,0,.3)}\n.",[1],"audio-content-gray{bottom:0;left:0;position:fixed;transition:background-color .3s ease-in;width:100%;z-index:50}\n.",[1],"audio-content-gray,.",[1],"gray-hidden{background-color:initial;height:0}\n.",[1],"gray-show{background-color:rgba(0,0,0,.6);height:100%}\n.",[1],"audio-content-block{background-color:#fff;border-radius:",[0,24]," ",[0,24]," 0 ",[0,0],";bottom:0;height:",[0,.1],";left:0;overflow:hidden;position:fixed;text-align:center;transition:height .2s ease-in;width:100%;z-index:60}\n.",[1],"audio-content-hidden{bottom:",[0,-10],";height:",[0,.1],"}\n.",[1],"audio-content-show{height:",[0,1380],"}\n.",[1],"short-height{height:",[0,1180],"}\n.",[1],"content-title-block{color:rgba(0,0,0,.9);font-size:",[0,36],";font-weight:700;height:",[0,100],";line-height:",[0,100],";text-align:center;width:",[0,750],"}\n.",[1],"content-set-block{-webkit-align-items:center;align-items:center;box-sizing:border-box;display:-webkit-flex;display:flex;-webkit-justify-content:space-between;justify-content:space-between;padding:",[0,20]," ",[0,32]," ",[0,16],";width:",[0,750],"}\n.",[1],"info-text{color:#000;font-size:",[0,24],";font-weight:400;line-height:",[0,34],";opacity:.6}\n.",[1],"num-margin{margin-left:",[0,12],"}\n.",[1],"chapter-reverse-btn{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex}\n.",[1],"order-img{height:",[0,28],";margin-right:",[0,8],";width:",[0,28],"}\n.",[1],"audio-content-close{height:",[0,168],"}\n.",[1],"close-btn{color:#000;font-size:",[0,32],";font-weight:700;height:",[0,110],";line-height:",[0,110],";opacity:.9;text-align:center;width:",[0,750],"}\n.",[1],"rate-content-show{height:",[0,888],"}\n",],undefined,{path:"./components/audio-player/index.wxss"});__wxAppCode__['plugin-private://wx4550a456696a513a/components/book-comment-textarea/index.wxss'] = setCssToHead([],undefined,{path:"./components/book-comment-textarea/index.wxss"});__wxAppCode__['plugin-private://wx4550a456696a513a/components/book-end-recommend/index.wxss'] = setCssToHead([],undefined,{path:"./components/book-end-recommend/index.wxss"});__wxAppCode__['plugin-private://wx4550a456696a513a/components/bookContent/index.wxss'] = setCssToHead([".",[1],"modal{background-color:transparent;height:100%;left:0;position:fixed;text-align:center;top:0;transition:background-color .2s;width:100%;z-index:98}\n.",[1],"modal.",[1],"show{background-color:rgba(0,0,0,.6)}\n.",[1],"modal-close{background-image:url(\x22https://p0.meituan.net/travelcube/59933533a0db8d58e952be42f9946449852.png\x22);background-repeat:no-repeat;background-size:contain;height:",[0,48],";position:absolute;right:",[0,24],";top:",[0,24],";width:",[0,48],"}\n.",[1],"modal-close-black{background-image:url(\x22https://p0.meituan.net/travelcube/2150a9a420b6edcd37b2b8f486540455739.png\x22)}\n.",[1],"modal-main{background-color:#f7f7f7;border-top-left-radius:",[0,30],";border-top-right-radius:",[0,30],";bottom:0;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;height:80%;left:0;position:absolute;-webkit-transform:translateY(calc(100% - ",[0,108],"));transform:translateY(calc(100% - ",[0,108],"));transition:background-color .5s ease-in,-webkit-transform .2s;transition:transform .2s,background-color .5s ease-in;transition:transform .2s,background-color .5s ease-in,-webkit-transform .2s;width:100%}\n.",[1],"modal-main.",[1],"show{-webkit-transform:translateY(0);transform:translateY(0)}\n.",[1],"book-content-info{border-bottom:",[0,1]," solid rgba(0,0,0,.06);padding:",[0,32]," ",[0,32]," ",[0,20],"}\n.",[1],"book-content-info.",[1],"black{border-bottom:",[0,1]," solid hsla(0,0%,100%,.06)}\n.",[1],"modal-main-white{background:#f7f7f7}\n.",[1],"modal-main-yellow{background:#ded9c5}\n.",[1],"modal-main-green{background:#e4ebdf}\n.",[1],"modal-main-black{background:#111}\n.",[1],"book-title-author{display:-webkit-flex;display:flex}\n.",[1],"book-cover{border-radius:",[0,4],";height:",[0,112],";width:",[0,84],"}\n.",[1],"book-cover-black{opacity:.6}\n.",[1],"title-author-wrap{padding-left:",[0,24],";text-align:left}\n.",[1],"book-title{color:rgba(0,0,0,.9);font-size:",[0,32],";font-weight:500;height:",[0,45],";line-height:",[0,45],";width:",[0,520],"}\n.",[1],"book-author,.",[1],"book-title{transition:color .5s ease-in}\n.",[1],"book-author{color:rgba(0,0,0,.5);font-size:",[0,24],";height:",[0,33],";line-height:",[0,24],";margin-top:",[0,24],";width:",[0,320],"}\n.",[1],"update-info{display:-webkit-flex;display:flex;-webkit-justify-content:space-between;justify-content:space-between;margin-top:",[0,18],"}\n.",[1],"update-text{color:rgba(0,0,0,.5)}\n.",[1],"reverse-btn,.",[1],"update-text{font-size:",[0,24],";height:",[0,33],";line-height:",[0,33],";transition:color .5s ease-in}\n.",[1],"reverse-btn{-webkit-align-items:center;align-items:center;color:rgba(0,0,0,.9);display:-webkit-flex;display:flex;padding:0}\n.",[1],"reverse-icon{height:",[0,28],";margin-right:",[0,8],";width:",[0,28],"}\n.",[1],"book-content-detail{-webkit-flex:1;flex:1;height:100%;padding-bottom:",[0,32],";padding-left:",[0,32],"}\n.",[1],"scroll-wrap{height:calc(80vh - ",[0,108]," - ",[0,224],");height:calc(80vh - ",[0,108]," - ",[0,224]," - env(safe-area-inset-bottom))}\n.",[1],"scroll-wrap-container{position:relative}\n.",[1],"scroll-wrap-bottom{height:calc(80vh - ",[0,32]," - ",[0,224],")}\n.",[1],"quick-scroll{background-image:url(https://p0.meituan.net/travelcube/1e434cc8c44ad7f01eb92ea37cda205e3467.png);background-repeat:no-repeat;background-size:cover;height:",[0,92],";opacity:1;position:absolute;right:0;top:0;width:",[0,54],";z-index:991}\n.",[1],"quick-scroll-black{background-image:url(https://p1.meituan.net/travelcube/12e948b29306c944e66d0c02352cb8302491.png)}\n.",[1],"hide-animation{opacity:0;transition:opacity 2s}\n.",[1],"volume-top{border-bottom:",[0,1]," solid rgba(0,0,0,.06);color:rgba(0,0,0,.35);font-size:",[0,28],";height:",[0,88],";line-height:",[0,88],";position:absolute;text-align:left;width:",[0,686],";z-index:100}\n.",[1],"volume-top-dark{border-bottom:",[0,1]," solid hsla(0,0%,100%,.06);color:hsla(0,0%,100%,.2)}\n.",[1],"volume-item{border-bottom:",[0,1]," solid rgba(0,0,0,.06);color:rgba(0,0,0,.35);font-size:",[0,28],";height:",[0,88],";line-height:",[0,88],";text-align:left;transition:color .5s ease-in;width:",[0,686],"}\n.",[1],"volume-item-dark{border-bottom:",[0,1]," solid hsla(0,0%,100%,.06);color:hsla(0,0%,100%,.2)}\n.",[1],"chapter-item{border-bottom:",[0,1]," solid rgba(0,0,0,.06);color:rgba(0,0,0,.7);display:-webkit-flex;display:flex;font-size:",[0,28],";height:",[0,100],";-webkit-justify-content:space-between;justify-content:space-between;line-height:",[0,100],";text-align:left;transition:color .5s ease-in;width:",[0,686],"}\n.",[1],"current-reading-process{-webkit-flex-shrink:0;flex-shrink:0;font-size:",[0,24],";font-weight:400;text-align:right;transition:color .5s ease-in;width:",[0,120],"}\n.",[1],"chapter-item-content{-webkit-flex:1;flex:1;overflow:hidden;transition:color .5s ease-in}\n.",[1],"chapter-choose{color:#e79916;font-weight:500}\n.",[1],"content-page-green .",[1],"chapter-choose{color:#6ca136}\n.",[1],"chapter-item-dark{border-bottom:",[0,1]," solid hsla(0,0%,100%,.06);color:hsla(0,0%,100%,.35);display:-webkit-flex;display:flex;font-size:",[0,28],";height:",[0,100],";-webkit-justify-content:space-between;justify-content:space-between;line-height:",[0,100],";text-align:left;width:",[0,686],"}\n.",[1],"chapter-choose-dark{color:rgba(231,153,22,.7);font-weight:500}\n.",[1],"text-ellipsis{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"text-white-5{color:hsla(0,0%,100%,.5)}\n.",[1],"text-white-3{color:hsla(0,0%,100%,.3)}\n",],undefined,{path:"./components/bookContent/index.wxss"});__wxAppCode__['plugin-private://wx4550a456696a513a/components/bookstoreLeaveModal/index.wxss'] = setCssToHead([".",[1],"background{background:rgba(0,0,0,.6);bottom:0;height:100%;-webkit-justify-content:center;justify-content:center;left:0;position:fixed;width:100%;z-index:1000}\n.",[1],"background,.",[1],"modal-container{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column}\n.",[1],"modal-container{background:#fff;border-radius:",[0,36],";-webkit-justify-content:flex-start;justify-content:flex-start;position:relative;width:",[0,624],"}\n.",[1],"long-height{height:",[0,837],"}\n.",[1],"modal-close{height:",[0,40],";position:absolute;right:",[0,20],";top:",[0,20],";width:",[0,40],"}\n.",[1],"title{color:#000;font-family:SFProDisplay-Medium,Roboto-Medium,PingFangSC-Medium,NotoSansHans-Medium;font-size:",[0,36],";font-weight:500;letter-spacing:0;line-height:",[0,36],";margin-top:",[0,48],";opacity:.9;text-align:center}\n.",[1],"subtitle{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center;margin-top:",[0,32],"}\n.",[1],"normal-text{font-family:SFProDisplay-Regular,Roboto-Regular,PingFangSC-Regular,NotoSansHans-Regular}\n.",[1],"entrance-text,.",[1],"normal-text{color:#000;font-size:",[0,28],";font-weight:400;letter-spacing:0;line-height:",[0,28],";opacity:.6;text-align:center}\n.",[1],"strong-text{font-family:SFProDisplay-Semibold,Roboto-Medium,PingFangSC-Semibold,NotoSansHans-Medium;font-weight:600}\n.",[1],"main-image{margin-top:",[0,48],";width:",[0,552],"}\n.",[1],"main-image-long{height:",[0,485],"}\n.",[1],"btn-group{-webkit-flex-direction:row;flex-direction:row;margin-bottom:",[0,32],";margin-top:",[0,48],"}\n.",[1],"btn-group,.",[1],"btn-outline{display:-webkit-flex;display:flex}\n.",[1],"btn-outline{-webkit-align-items:center;align-items:center;border-radius:",[0,45],";height:",[0,80],";-webkit-justify-content:center;justify-content:center;width:",[0,272],"}\n.",[1],"grey-btn{border:1px solid rgba(0,0,0,.2);margin-right:",[0,16],"}\n.",[1],"grey-text{color:#000;font-family:SFProDisplay-Medium,Roboto-Medium,PingFangSC-Medium,NotoSansHans-Medium;font-size:",[0,30],";font-weight:500;opacity:.9;text-align:center}\n.",[1],"yellow-btn{background-image:linear-gradient(90deg,#ffe74d,#ffd70f)}\n.",[1],"yellow-text{color:#000;font-family:SFProDisplay-Medium,Roboto-Medium,PingFangSC-Medium,NotoSansHans-Medium;font-size:",[0,30],";font-weight:500;opacity:.9;text-align:center}\n",],undefined,{path:"./components/bookstoreLeaveModal/index.wxss"});__wxAppCode__['plugin-private://wx4550a456696a513a/components/cash-task-card/index.wxss'] = setCssToHead([],undefined,{path:"./components/cash-task-card/index.wxss"});__wxAppCode__['plugin-private://wx4550a456696a513a/components/chapter-end-recommend/index.wxss'] = setCssToHead([".",[1],"empty{display:none}\n",],undefined,{path:"./components/chapter-end-recommend/index.wxss"});__wxAppCode__['plugin-private://wx4550a456696a513a/components/coupon-guide/index.wxss'] = setCssToHead([],undefined,{path:"./components/coupon-guide/index.wxss"});__wxAppCode__['plugin-private://wx4550a456696a513a/components/coupon-modal/index.wxss'] = setCssToHead([],undefined,{path:"./components/coupon-modal/index.wxss"});__wxAppCode__['plugin-private://wx4550a456696a513a/components/coupon-task/index.wxss'] = setCssToHead([],undefined,{path:"./components/coupon-task/index.wxss"});__wxAppCode__['plugin-private://wx4550a456696a513a/components/delete-btn/index.wxss'] = setCssToHead([".",[1],"custom-delete-container,.",[1],"custom-delete-placeholder{height:",[0,114],";padding-bottom:env(safe-area-inset-bottom);padding-top:",[0,24],";width:100%}\n.",[1],"custom-delete-container{background-color:#fff;bottom:0;position:fixed}\n.",[1],"custom-delete-btn{background-color:#fff;border-radius:",[0,18],";font-family:SFProDisplay-Semibold,Roboto-Medium,PingFangSC-Semibold,NotoSansHans-Medium;font-size:",[0,28],";font-weight:600;height:",[0,90],";line-height:",[0,90],";margin:0 auto;text-align:center;width:",[0,690],"}\n.",[1],"custom-delete-active{border:1px solid rgba(255,62,51,.7);color:#ff3e33}\n.",[1],"custom-delete-unactive{border:",[0,2]," solid rgba(0,0,0,.12);color:rgba(0,0,0,.35)}\n",],undefined,{path:"./components/delete-btn/index.wxss"});__wxAppCode__['plugin-private://wx4550a456696a513a/components/drawer/index.wxss'] = setCssToHead([".",[1],"mask{background-color:rgba(0,0,0,.8);height:100vh;left:0;position:fixed;top:0;width:100%;z-index:98}\n.",[1],"title{color:rgba(0,0,0,.9);font-family:SFProDisplay-Medium,Roboto-Medium,PingFangSC-Medium,NotoSansHans-Medium;font-size:",[0,36],";font-weight:500;line-height:",[0,36],";margin-bottom:",[0,48],";text-align:center}\n.",[1],"content{background-color:#fff;border-top-left-radius:",[0,44],";border-top-right-radius:",[0,44],";bottom:0;box-sizing:border-box;left:0;max-height:80vh;padding:",[0,36]," ",[0,32]," calc(",[0,40]," + env(safe-area-inset-bottom));position:absolute;-webkit-transform:translateY(100%);transform:translateY(100%);transition:-webkit-transform .2s linear;transition:transform .2s linear;transition:transform .2s linear,-webkit-transform .2s linear;width:100%}\n.",[1],"animation-show{-webkit-transform:translateY(0);transform:translateY(0)}\n.",[1],"close{background-image:url(\x22https://p0.meituan.net/travelcube/59933533a0db8d58e952be42f9946449852.png\x22);background-repeat:no-repeat;background-size:contain;height:",[0,48],";position:absolute;right:",[0,24],";top:",[0,24],";width:",[0,48],"}\n",],undefined,{path:"./components/drawer/index.wxss"});__wxAppCode__['plugin-private://wx4550a456696a513a/components/enterGuideModal/index.wxss'] = setCssToHead([],undefined,{path:"./components/enterGuideModal/index.wxss"});__wxAppCode__['plugin-private://wx4550a456696a513a/components/highScoreCard/index.wxss'] = setCssToHead([".",[1],"high-score-card{display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center;margin-top:",[0,24],";z-index:1}\n.",[1],"main{background-color:#fff;border-radius:",[0,18],";padding:",[0,30]," ",[0,30]," ",[0,0],";width:",[0,642],"}\n.",[1],"title-bar{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-justify-content:space-between;justify-content:space-between;margin-bottom:",[0,30],"}\n.",[1],"title{color:#000;font-family:PingFangSC-Medium;font-size:",[0,32],";font-weight:500;line-height:",[0,45],";opacity:.9}\n.",[1],"desc-bar{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex}\n.",[1],"desc{color:#000;font-family:PingFangSC-Regular;font-size:",[0,24],";font-weight:400;opacity:.35}\n.",[1],"desc-arrow{background-image:url(\x22https://p0.meituan.net/travelcube/54d62dc6da5e5ae33ea9b7e70c5da0dd451.png\x22);background-position:0 0;background-repeat:no-repeat;background-size:100% 100%;height:",[0,24],";width:",[0,24],"}\n.",[1],"content{-webkit-align-items:flex-end;align-items:flex-end;display:-webkit-flex;display:flex;-webkit-flex-wrap:wrap;flex-wrap:wrap;-webkit-justify-content:space-between;justify-content:space-between}\n.",[1],"book{width:",[0,132],"}\n.",[1],"book-cover-wrap{height:",[0,176],";position:relative;width:",[0,132],"}\n.",[1],"book-cover{border-radius:",[0,8],";height:",[0,176],";width:",[0,132],"}\n.",[1],"book-corner{background:rgba(0,0,0,.6);border-radius:",[0,0]," ",[0,18]," ",[0,0]," ",[0,8],";bottom:",[0,0],";height:",[0,32],";left:",[0,0],";position:absolute;width:",[0,96],"}\n.",[1],"book-corner-inner{color:#fff;font-family:PingFang SC;font-size:",[0,20],";font-weight:500;height:",[0,20],";letter-spacing:",[0,0],";line-height:",[0,20],";margin-top:",[0,8],";text-align:center;width:",[0,96],"}\n.",[1],"book-title{word-wrap:break-word;-webkit-box-orient:vertical;-webkit-line-clamp:2;color:#000;display:-webkit-box;font-family:PingFangSC-Medium;font-size:",[0,28],";font-weight:500;height:",[0,80],";line-height:",[0,40],";margin-top:",[0,10],";opacity:.9;overflow:hidden;text-overflow:ellipsis;white-space:normal!important}\n.",[1],"book-score{display:-webkit-flex;display:flex;margin-bottom:",[0,32],";margin-top:",[0,10],"}\n.",[1],"book-num{font-family:SanFranciscoDisplay-Medium;font-size:",[0,36],";line-height:",[0,36],"}\n.",[1],"book-num,.",[1],"book-unit{color:#88461b;font-weight:500;letter-spacing:",[0,0],"}\n.",[1],"book-unit{font-family:PingFang SC;font-size:",[0,24],";line-height:",[0,24],";margin-left:",[0,4],";margin-top:",[0,8],"}\n",],undefined,{path:"./components/highScoreCard/index.wxss"});__wxAppCode__['plugin-private://wx4550a456696a513a/components/hookModal/index.wxss'] = setCssToHead([".",[1],"background{background:rgba(0,0,0,.6);bottom:0;height:100%;-webkit-justify-content:center;justify-content:center;left:0;position:fixed;width:100%;z-index:1000}\n.",[1],"background,.",[1],"modal-container{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column}\n.",[1],"modal-container{background-position:50%;background-size:100% 100%;border-radius:",[0,46],";height:",[0,646],";-webkit-justify-content:flex-start;justify-content:flex-start;position:relative;width:",[0,602],"}\n.",[1],"title{font-family:SFProDisplay-Medium,Roboto-Medium,PingFangSC-Medium,NotoSansHans-Medium;font-size:",[0,40],";font-weight:500;height:",[0,56],";line-height:",[0,56],";margin-top:",[0,36],";opacity:.9}\n.",[1],"subtitle,.",[1],"title{color:#000;text-align:center}\n.",[1],"subtitle{font-family:SFProDisplay-Regular,Roboto-Regular,PingFangSC-Regular,NotoSansHans-Regular;font-size:",[0,30],";font-weight:400;height:",[0,42],";line-height:",[0,42],";margin-top:0;opacity:.7}\n.",[1],"main-image-container{margin-top:",[0,24],";position:relative}\n.",[1],"main-image-grey{background:#f5f5f5;border-radius:",[0,28],";height:",[0,328],";position:absolute;width:",[0,540],";z-index:1}\n.",[1],"main-image{height:",[0,328],";position:relative;width:",[0,540],";z-index:2}\n.",[1],"btn-group{bottom:",[0,32],";-webkit-flex-direction:row;flex-direction:row;position:absolute}\n.",[1],"btn-group,.",[1],"btn-outline{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center}\n.",[1],"btn-outline{border-radius:",[0,48],";height:",[0,96],";width:",[0,260],"}\n.",[1],"grey-btn{background:#f7f7f7;margin-right:",[0,12],"}\n.",[1],"grey-text{color:#000;font-family:SFProDisplay-Regular,Roboto-Regular,PingFangSC-Regular,NotoSansHans-Regular;font-size:",[0,34],";font-weight:400;line-height:",[0,48],";opacity:.7;text-align:center}\n.",[1],"yellow-btn{background-image:linear-gradient(90deg,#ffe74d,#ffd70f)}\n.",[1],"yellow-text{color:#000;font-family:SFProDisplay-Regular,Roboto-Regular,PingFangSC-Regular,NotoSansHans-Regular;font-size:",[0,34],";font-weight:600;line-height:",[0,48],";opacity:.7;text-align:center}\n",],undefined,{path:"./components/hookModal/index.wxss"});__wxAppCode__['plugin-private://wx4550a456696a513a/components/index-add-favorite-btn/index.wxss'] = setCssToHead([],undefined,{path:"./components/index-add-favorite-btn/index.wxss"});__wxAppCode__['plugin-private://wx4550a456696a513a/components/index-search-bar/index.wxss'] = setCssToHead([".",[1],"nav-bar-search{-webkit-align-items:center;align-items:center;background:#fff;background-color:#fff;border-radius:34px;box-sizing:border-box;display:-webkit-flex;display:flex;font-size:",[0,26],";height:",[0,68],";padding:",[0,0]," ",[0,24],";position:relative;z-index:100}\n.",[1],"wx-search-width{width:",[0,448],"}\n.",[1],"mmp-search-width{width:",[0,622],"}\n.",[1],"nav-bar-sesrch-icon-container{-webkit-align-items:center;align-items:center;display:-webkit-inline-flex;display:inline-flex;height:",[0,32],";-webkit-justify-content:center;justify-content:center;width:",[0,32],"}\n.",[1],"nav-bar-search-icon{height:",[0,32],";width:",[0,32],"}\n.",[1],"nav-bar-search-box{color:#000;font-family:SFProDisplay-Regular,Roboto-Regular,PingFangSC-Regular,NotoSansHans-Regular;font-size:",[0,28],";font-weight:400;height:",[0,36],";line-height:",[0,36],";opacity:.4;overflow:hidden;padding-left:",[0,16],";text-overflow:ellipsis;white-space:nowrap}\n.",[1],"wx-swiper-width{width:",[0,360],"}\n.",[1],"mmp-swiper-width{width:",[0,526],"}\n.",[1],"nav-bar-search-swiper{height:",[0,68],";overflow:hidden}\n.",[1],"nav-bar-search-swiper-item{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;height:",[0,68],"}\n",],undefined,{path:"./components/index-search-bar/index.wxss"});__wxAppCode__['plugin-private://wx4550a456696a513a/components/listen-task-capsule/index.wxss'] = setCssToHead([".",[1],"task-capsule-container{-webkit-align-items:center;align-items:center;background-color:rgba(0,0,0,.04);border-radius:",[0,20],";display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;-webkit-flex-shrink:0;flex-shrink:0;height:",[0,40],";-webkit-justify-content:center;justify-content:center;overflow:hidden;position:relative;width:",[0,162],";z-index:4}\n.",[1],"task-capsule-container .",[1],"task-capsule-process{background-color:#f2b33f;height:",[0,40],";left:0;opacity:.2;position:absolute;top:0;z-index:0}\n.",[1],"task-capsule-box{border-radius:",[0,20],";-webkit-flex-shrink:0;flex-shrink:0;-webkit-justify-content:space-between;justify-content:space-between;width:",[0,162],";z-index:4}\n.",[1],"task-capsule-box,.",[1],"task-capsule-box .",[1],"coin-icon{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;height:",[0,40],"}\n.",[1],"task-capsule-box .",[1],"coin-icon{-webkit-justify-content:flex-start;justify-content:flex-start;width:",[0,40],"}\n.",[1],"task-capsule-box .",[1],"coin-icon wx-image{height:",[0,40],";padding:0;width:",[0,40],"}\n.",[1],"task-capsule-box .",[1],"info-text{color:#000;font-family:SFProDisplay-Regular,Roboto-Regular,PingFangSC-Regular,NotoSansHans-Regular;font-size:",[0,24],";font-weight:400;line-height:",[0,40],";opacity:.6;text-align:center;vertical-align:middle}\n.",[1],"task-capsule-box .",[1],"arrow-icon{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;height:",[0,20],";-webkit-justify-content:center;justify-content:center;padding-right:",[0,10],";width:",[0,20],"}\n.",[1],"task-capsule-box .",[1],"arrow-icon wx-image{height:",[0,20],";padding:0;width:",[0,20],"}\n.",[1],"task-capsule-swiper{height:",[0,40],";width:",[0,93],"}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./components/listen-task-capsule/index.wxss:1:1538)",{path:"./components/listen-task-capsule/index.wxss"});__wxAppCode__['plugin-private://wx4550a456696a513a/components/listenCard/index.wxss'] = setCssToHead([],undefined,{path:"./components/listenCard/index.wxss"});__wxAppCode__['plugin-private://wx4550a456696a513a/components/login-reminder/index.wxss'] = setCssToHead([".",[1],"guide-block{margin-left:",[0,18],"}\n.",[1],"guide-block,.",[1],"guide-wrap{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;min-width:",[0,182],";width:auto}\n.",[1],"guide-wrap{border-radius:",[0,21],";height:",[0,42],"}\n.",[1],"white-bg-text{background-color:hsla(0,0%,100%,.08);color:hsla(0,0%,100%,.7)}\n.",[1],"black-bg-text{background-color:rgba(0,0,0,.04);color:rgba(0,0,0,.5)}\n.",[1],"coupon-img{height:",[0,28],";width:",[0,24],"}\n.",[1],"add-margin{margin-left:",[0,18],"}\n.",[1],"count-time{font-size:",[0,24],";font-weight:400;letter-spacing:0;line-height:",[0,42],";margin-left:",[0,6],"}\n",],undefined,{path:"./components/login-reminder/index.wxss"});__wxAppCode__['plugin-private://wx4550a456696a513a/components/modal/index.wxss'] = setCssToHead([".",[1],"custom-modal-mask{background-color:rgba(0,0,0,.6);bottom:0;display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center;left:0;position:fixed;right:0;top:0;z-index:9999}\n.",[1],"custom-modal-content{background:#fff;border-radius:",[0,32],";height:",[0,276],";position:fixed;top:50%;-webkit-transform:translateY(-50%);transform:translateY(-50%);width:",[0,624],"}\n.",[1],"custom-modal-title-wrapper{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;height:0;-webkit-justify-content:center;justify-content:center;left:0;position:absolute;top:",[0,85],";width:100%}\n.",[1],"custom-modal-content-title{color:#0d0d0d;font-family:SFProDisplay-Medium,Roboto-Medium,PingFangSC-Medium,NotoSansHans-Medium;font-size:",[0,36],";letter-spacing:0;text-align:center;width:",[0,499],"}\n.",[1],"custom-modal-btn-wrapper{bottom:",[0,32],";left:",[0,30],";position:absolute;text-align:center}\n.",[1],"custom-modal-cancel-btn,.",[1],"custom-modal-confirm-btn{border-radius:",[0,40],";display:inline-block;font-size:",[0,30],";height:",[0,80],";line-height:",[0,80],";text-align:center;width:",[0,272],"}\n.",[1],"custom-modal-cancel-btn{background:rgba(0,0,0,.04);font-weight:400;letter-spacing:0}\n.",[1],"custom-modal-cancel-btn,.",[1],"custom-modal-confirm-btn{color:rgba(0,0,0,.9);font-family:SFProDisplay-Medium,Roboto-Medium,PingFangSC-Medium,NotoSansHans-Medium}\n.",[1],"custom-modal-confirm-btn{background-image:linear-gradient(270deg,#ffe74d,#ffe74d);font-weight:500;margin-left:",[0,18],"}\n",],undefined,{path:"./components/modal/index.wxss"});__wxAppCode__['plugin-private://wx4550a456696a513a/components/newUserWelfareModal/index.wxss'] = setCssToHead([".",[1],"mask-bg{background:rgba(0,0,0,.6);bottom:0;height:100%;-webkit-justify-content:center;justify-content:center;left:0;position:fixed;width:100%;z-index:99}\n.",[1],"mask-bg,.",[1],"model{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex}\n.",[1],"model{background-image:radial-gradient(rgba(255,233,145,.5) 0,hsla(0,0%,100%,0) 48%),linear-gradient(167deg,#e2ddff,hsla(0,0%,100%,0) 37%),linear-gradient(202deg,#ffadc1,hsla(0,0%,100%,0) 19%),linear-gradient(191deg,#ffffa7 1%,hsla(0,0%,100%,0) 27%),radial-gradient(rgba(255,233,145,.5) 0,#fff 10%),radial-gradient(#fff 0,#fff 100%);border-radius:",[0,36],";-webkit-flex-direction:column;flex-direction:column;height:",[0,646],";position:relative;width:",[0,624],"}\n.",[1],"title{font-family:SFProDisplay-Regular,Roboto-Regular,PingFangSC-Regular,NotoSansHans-Regular;font-size:",[0,40],";font-weight:500;margin-top:",[0,88],"}\n.",[1],"coin-img{background-image:url(\x22https://p0.meituan.net/travelcube/beb675cbca9415b1fd24e20840325d7b20762.png\x22);background-position:0 0;background-repeat:no-repeat;background-size:100% 100%;height:",[0,205],";margin-top:",[0,88],";width:",[0,320],"}\n.",[1],"text-wrap{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;margin-top:",[0,18],"}\n.",[1],"normal-text{color:#422c2c;font-size:",[0,28],";font-weight:400}\n.",[1],"bold-text,.",[1],"normal-text{font-family:SFProDisplay-Regular,Roboto-Regular,PingFangSC-Regular,NotoSansHans-Regular}\n.",[1],"bold-text{font-size:",[0,32],";font-weight:600}\n.",[1],"ok-btn{background:#ffe600;border-radius:",[0,40],";color:rgba(0,0,0,.88);font-family:SFProDisplay-Regular,Roboto-Regular,PingFangSC-Regular,NotoSansHans-Regular;font-size:",[0,30],";font-weight:500;height:",[0,80],";line-height:",[0,80],";margin-top:",[0,40],";text-align:center;width:",[0,560],"}\n.",[1],"close-wrap{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;height:",[0,72],";-webkit-justify-content:center;justify-content:center;position:absolute;right:0;top:0;width:",[0,72],"}\n.",[1],"close-btn{background-image:url(\x22https://p0.meituan.net/travelcube/004aa251e0800fe5bf78cf2446d4b979890.png\x22);background-position:0 0;background-repeat:no-repeat;background-size:100% 100%;height:",[0,32],";width:",[0,32],"}\n",],undefined,{path:"./components/newUserWelfareModal/index.wxss"});__wxAppCode__['plugin-private://wx4550a456696a513a/components/nodata/index.wxss'] = setCssToHead([".",[1],"nodata-container{position:absolute;text-align:center;width:100%}\n.",[1],"nodata-image{height:",[0,300],";margin:0 auto;width:",[0,300],"}\n.",[1],"nodata-title{color:rgba(0,0,0,.9);font-family:SFProDisplay-Medium,Roboto-Medium,PingFangSC-Medium,NotoSansHans-Medium;font-size:",[0,32],";font-weight:500;margin-top:",[0,6],";text-align:center}\n.",[1],"nodata-subtitle{color:#000;font-family:SFProDisplay-Regular,Roboto-Regular,PingFangSC-Regular,NotoSansHans-Regular;font-size:",[0,28],";font-weight:400;opacity:.5;text-align:center}\n",],undefined,{path:"./components/nodata/index.wxss"});__wxAppCode__['plugin-private://wx4550a456696a513a/components/notValidBook/index.wxss'] = setCssToHead([".",[1],"nav-bar-mmp{left:0;position:fixed;top:0;width:100%;z-index:99}\n.",[1],"nav-bar-area{background:#fff;border-bottom:1px solid rgba(0,0,0,.1);height:",[0,88],";width:100%}\n.",[1],"back-img{padding:",[0,24]," ",[0,24]," ",[0,24]," ",[0,32],"}\n.",[1],"back-img,.",[1],"back-img-mini{height:",[0,42],";width:",[0,42],"}\n.",[1],"head-icons{background:#fff;border-bottom:1px solid rgba(0,0,0,.06);left:0;padding-bottom:",[0,16],";position:fixed;top:0;width:100%;z-index:99}\n.",[1],"title-text{font-size:",[0,30],";font-weight:700;position:relative;text-align:center;width:",[0,750],"}\n.",[1],"back-icon{height:",[0,52],";left:0;padding:",[0,10]," ",[0,12],";position:absolute;top:0;width:",[0,58],";z-index:9}\n.",[1],"empty-block{margin-top:",[0,300],"}\n.",[1],"empty-img{height:",[0,300],";margin:0 ",[0,225],";width:",[0,300],"}\n.",[1],"sorry-text{color:rgba(0,0,0,.9);font-size:",[0,32],";font-weight:500;height:",[0,45],";line-height:",[0,45],";margin-top:",[0,30],"}\n.",[1],"info-text,.",[1],"sorry-text{text-align:center;width:",[0,750],"}\n.",[1],"info-text{color:rgba(0,0,0,.5);font-size:",[0,28],";font-weight:400;height:",[0,36],";line-height:",[0,36],";margin-top:",[0,18],"}\n.",[1],"info-btn{padding:",[0,60]," ",[0,299]," 0}\n.",[1],"btn-text{background:#ffd100;border-radius:",[0,12],";color:rgba(0,0,0,.9);font-size:",[0,26],";font-weight:400;height:",[0,62],";line-height:",[0,62],";text-align:center;width:",[0,152],"}\n",],undefined,{path:"./components/notValidBook/index.wxss"});__wxAppCode__['plugin-private://wx4550a456696a513a/components/novel-tab-bar/index.wxss'] = setCssToHead([".",[1],"tab-placeholder{position:relative}\n.",[1],"novel-index-tab-bar,.",[1],"tab-placeholder{height:",[0,98],";padding-bottom:env(safe-area-inset-bottom);width:100%}\n.",[1],"novel-index-tab-bar{background-color:#fff;border-top:",[0,1]," solid rgba(0,0,0,.1);bottom:0;display:-webkit-flex;display:flex;position:fixed;z-index:100}\n.",[1],"scene-task-pop-container{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;height:",[0,128],";-webkit-justify-content:flex-start;justify-content:flex-start;left:0;position:absolute;top:",[0,-128],";width:",[0,750],"}\n.",[1],"scene-task-pop-img{height:",[0,128],";width:",[0,568],"}\n.",[1],"tab-bar-area{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex:1;flex:1;-webkit-flex-direction:column;flex-direction:column;height:",[0,98],";text-align:center}\n.",[1],"tab-bar-icon{height:",[0,48],";margin:",[0,12]," auto 0;position:relative;width:",[0,48],"}\n.",[1],"tab-bar-icon\x3ewx-image{height:100%;width:100%}\n.",[1],"tab-bar-text{color:#222;font-family:SFProDisplay-Regular,Roboto-Regular,PingFangSC-Regular,NotoSansHans-Regular;font-size:",[0,20],";font-weight:400;line-height:",[0,24],";margin-top:",[0,6],";text-align:center}\n.",[1],"corner-icon,.",[1],"red-dot-image{background-repeat:no-repeat;background-size:contain;height:",[0,42],";left:",[0,30],";position:absolute;top:",[0,-7],";width:",[0,90],"}\n.",[1],"red-dot{border-radius:50%;height:",[0,12],";right:0;top:0;width:",[0,12],"}\n.",[1],"red-dot,.",[1],"red-dot-text{background-color:#ff2d19;position:absolute}\n.",[1],"red-dot-text{-webkit-align-items:center;align-items:center;background-repeat:no-repeat;background-size:contain;border-radius:",[0,14],";color:#fff;display:-webkit-flex;display:flex;font-size:",[0,20],";font-weight:500;height:",[0,28],";left:",[0,30],";padding:0 ",[0,8],";top:",[0,-7],";white-space:nowrap}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./components/novel-tab-bar/index.wxss:1:906)",{path:"./components/novel-tab-bar/index.wxss"});__wxAppCode__['plugin-private://wx4550a456696a513a/components/public/book-feed/index.wxss'] = setCssToHead([".",[1],"recommend-list-frame{margin:0 ",[0,30],";width:",[0,690],"}\n.",[1],"module-title{color:rgba(0,0,0,.9);font-family:SFProDisplay-Semibold,Roboto-Medium,PingFangSC-Semibold,NotoSansHans-Medium;font-size:",[0,34],";font-weight:600;margin-bottom:",[0,24],";width:",[0,200],"}\n.",[1],"recommend-book{width:",[0,690],"}\n.",[1],"recommend-request-state{color:#000;font-family:SFProDisplay-Regular,Roboto-Regular,PingFangSC-Regular,NotoSansHans-Regular;font-size:",[0,24],";font-weight:400;line-height:",[0,33],";opacity:.5;padding-bottom:",[0,30],";text-align:center;width:",[0,690],"}\n",],undefined,{path:"./components/public/book-feed/index.wxss"});__wxAppCode__['plugin-private://wx4550a456696a513a/components/public/novel-mine/index.wxss'] = setCssToHead([".",[1],"book-container{background:#fff;border-radius:",[0,18],";height:",[0,370],";margin-top:",[0,18],";position:relative;width:",[0,718],"}\n.",[1],"title-area{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;height:",[0,40],";padding-left:",[0,24],";padding-top:",[0,30],";position:relative;width:",[0,676],"}\n.",[1],"main-title{color:#222;font-family:SFProDisplay-Medium,Roboto-Medium,PingFangSC-Medium,NotoSansHans-Medium;font-size:",[0,28],";font-weight:500;height:",[0,40],";line-height:",[0,40],";width:",[0,500],"}\n.",[1],"main-title,.",[1],"sub-title{letter-spacing:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"sub-title{color:#999;font-family:SFProDisplay-Regular,Roboto-Regular,PingFangSC-Regular,NotoSansHans-Regular;font-size:",[0,24],";font-weight:400;margin-left:auto;text-align:right}\n.",[1],"sub-title-btn{background-image:url(\x22https://p1.meituan.net/travelcube/8f0bb6913ba37cfe98d699a22705753a172.png\x22);background-size:100% 100%;height:",[0,36],";width:",[0,36],"}\n.",[1],"book-scroll-view{height:",[0,256],";margin-left:",[0,24],";margin-top:",[0,20],";width:",[0,694],"}\n.",[1],"book-area{-webkit-justify-content:flex-start;justify-content:flex-start}\n.",[1],"book-area,.",[1],"book-area-fixed{display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;-webkit-flex-wrap:nowrap;flex-wrap:nowrap;height:",[0,268],"}\n.",[1],"book-area-fixed{-webkit-align-items:flex-start;align-items:flex-start;-webkit-justify-content:space-between;justify-content:space-between;width:",[0,662],"}\n.",[1],"book-item{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;height:",[0,256],";-webkit-justify-content:flex-start;justify-content:flex-start;margin-right:",[0,24],";position:relative;width:",[0,132],"}\n.",[1],"book-tag{background-size:100% 100%;height:",[0,34],";position:absolute;right:",[0,-4],";top:0;width:",[0,62],"}\n.",[1],"book-cover{border-radius:",[0,8],";height:",[0,176],";width:",[0,132],"}\n.",[1],"book-name-container{height:",[0,36],";margin-top:",[0,12],";position:relative;width:",[0,132],"}\n.",[1],"book-name{color:rgba(0,0,0,.9);font-family:SFProDisplay-Regular,Roboto-Regular,PingFangSC-Regular,NotoSansHans-Regular;font-size:",[0,26],";font-weight:400;line-height:",[0,36],";overflow:hidden;text-align:center;text-overflow:clip;white-space:nowrap;width:100%}\n.",[1],"book-name-blur{background-image:linear-gradient(90deg,hsla(0,0%,100%,0),#fff 77%);height:",[0,34],";position:absolute;right:0;top:0;width:",[0,24],";z-index:5}\n.",[1],"book-info{color:rgba(0,0,0,.9);font-family:SFProDisplay-Regular,Roboto-Regular,PingFangSC-Regular,NotoSansHans-Regular;font-size:",[0,22],";font-weight:400;height:",[0,32],";line-height:",[0,32],";opacity:.5;overflow:hidden;text-align:center;text-overflow:ellipsis;white-space:nowrap;width:",[0,132],";width:100%}\n",],undefined,{path:"./components/public/novel-mine/index.wxss"});__wxAppCode__['plugin-private://wx4550a456696a513a/components/public/recommend-for-entertainment/index.wxss'] = setCssToHead([".",[1],"bookshelf-container{height:",[0,336],";margin-bottom:",[0,48],";position:relative;width:",[0,750],"}\n.",[1],"bookshelf-header-title{color:rgba(0,0,0,.9);font-family:SFProDisplay-Semibold,Roboto-Medium,PingFangSC-Semibold,NotoSansHans-Medium;font-size:",[0,34],";font-weight:600;height:",[0,48],";line-height:",[0,48],";margin-left:",[0,30],";width:",[0,136],"}\n.",[1],"bookshelf-content-container{height:",[0,268],";padding-top:",[0,20],";width:",[0,750],"}\n.",[1],"bookshelf-content{-webkit-flex-direction:row;flex-direction:row;-webkit-flex-wrap:nowrap;flex-wrap:nowrap;-webkit-justify-content:space-between;justify-content:space-between;padding:0 ",[0,26],"}\n.",[1],"bookshelf-content,.",[1],"bookshelf-item-container{display:-webkit-flex;display:flex;height:",[0,268],"}\n.",[1],"bookshelf-item-container{-webkit-align-items:center;align-items:center;-webkit-flex-direction:column;flex-direction:column;-webkit-justify-content:flex-start;justify-content:flex-start;padding-right:",[0,24],";width:",[0,144],"}\n.",[1],"book-cover{border-radius:",[0,16],";height:",[0,190],";width:",[0,144],"}\n.",[1],"book-name-container{height:",[0,34],";margin-top:",[0,12],";position:relative;width:",[0,144],"}\n.",[1],"book-name{color:rgba(0,0,0,.9);font-family:SFProDisplay-Regular,Roboto-Regular,PingFangSC-Regular,NotoSansHans-Regular;font-size:",[0,24],";font-weight:400;line-height:",[0,34],";overflow:hidden;text-align:center;text-overflow:clip;white-space:nowrap;width:100%}\n.",[1],"book-name-blur{background-image:linear-gradient(90deg,hsla(0,0%,100%,0),#fff 77%);height:",[0,34],";position:absolute;right:0;top:0;width:",[0,24],";z-index:5}\n.",[1],"book-heat{color:rgba(0,0,0,.9);font-family:SFProDisplay-Regular,Roboto-Regular,PingFangSC-Regular,NotoSansHans-Regular;font-size:",[0,22],";font-weight:400;height:",[0,32],";line-height:",[0,32],";opacity:.5;overflow:hidden;text-align:center;text-overflow:ellipsis;white-space:nowrap;width:100%}\n.",[1],"skeleton{background:#e5e5e5;border-radius:",[0,8],"}\n::-webkit-scrollbar{color:transparent;height:0;width:0}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./components/public/recommend-for-entertainment/index.wxss:1:1764)",{path:"./components/public/recommend-for-entertainment/index.wxss"});__wxAppCode__['plugin-private://wx4550a456696a513a/components/public/recommend-list-book-comp/index.wxss'] = setCssToHead([".",[1],"card{-webkit-align-items:flex-start;align-items:flex-start;display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;height:",[0,186],";-webkit-justify-content:flex-start;justify-content:flex-start;margin-bottom:",[0,30],";width:",[0,690],"}\n.",[1],"cover-picture{background-color:rgba(0,0,0,.1);border-radius:",[0,16],";height:",[0,186],";width:",[0,140],"}\n.",[1],"book-info{-webkit-align-items:flex-start;align-items:flex-start;-webkit-flex-direction:column;flex-direction:column;-webkit-justify-content:flex-start;justify-content:flex-start;margin-left:",[0,24],";position:relative;width:",[0,526],"}\n.",[1],"book-info,.",[1],"book-title{display:-webkit-flex;display:flex}\n.",[1],"book-title{-webkit-align-items:center;align-items:center;-webkit-flex-direction:row;flex-direction:row;-webkit-justify-content:space-between;justify-content:space-between;width:",[0,488],"}\n.",[1],"book-title-name{word-wrap:break-word;color:#000;font-family:SFProDisplay-Medium,Roboto-Medium,PingFangSC-Medium,NotoSansHans-Medium;font-size:",[0,32],";font-weight:500;height:",[0,44],";line-height:",[0,45],";opacity:.9;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;width:",[0,408],"}\n.",[1],"book-rating{-webkit-align-items:flex-end;align-items:flex-end;display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;height:",[0,36],";-webkit-justify-content:space-between;justify-content:space-between;line-height:",[0,36],";position:absolute;right:0;top:",[0,8],"}\n.",[1],"book-rating-num{font-size:",[0,36],";height:",[0,36],";padding-right:",[0,2],"}\n.",[1],"book-rating-num,.",[1],"book-rating-text{color:#88461b;display:inline-block;font-family:SFProDisplay-Medium,Roboto-Medium,PingFangSC-Medium,NotoSansHans-Medium;font-weight:500;vertical-align:initial}\n.",[1],"book-rating-text{font-size:",[0,24],";height:",[0,34],"}\n.",[1],"book-subtitle{-webkit-line-clamp:1;height:",[0,34],";line-height:",[0,33],";margin-top:",[0,6],";width:",[0,150],"}\n.",[1],"book-introduction,.",[1],"book-subtitle{-webkit-box-orient:vertical;color:#000;display:-webkit-box;font-family:SFProDisplay-Regular,Roboto-Regular,PingFangSC-Regular,NotoSansHans-Regular;font-size:",[0,24],";font-weight:400;opacity:.5;overflow:hidden;text-overflow:ellipsis}\n.",[1],"book-introduction{-webkit-line-clamp:2;height:",[0,68],";line-height:",[0,34],";margin-top:",[0,28],";width:",[0,526],";word-break:break-word}\n.",[1],"skeleton{background-color:#e5e5e5;opacity:1}\n",],undefined,{path:"./components/public/recommend-list-book-comp/index.wxss"});__wxAppCode__['plugin-private://wx4550a456696a513a/components/rank-list-book/index.wxss'] = setCssToHead([".",[1],"card{-webkit-align-items:flex-start;align-items:flex-start;display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;height:",[0,166],";width:",[0,374],"}\n.",[1],"cover-picture{background-color:rgba(0,0,0,.1);border-radius:",[0,9],";height:",[0,136],";width:",[0,102],"}\n.",[1],"book-info{height:",[0,136],";width:",[0,272],"}\n.",[1],"book-info,.",[1],"book-info-rank{-webkit-align-items:flex-start;align-items:flex-start;display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row}\n.",[1],"book-info-rank{-webkit-justify-content:space-around;justify-content:space-around;width:",[0,48],"}\n.",[1],"rank-num{color:#000;font-family:SFProDisplay-Medium,Roboto-Medium,PingFangSC-Medium,NotoSansHans-Medium;font-size:",[0,28],";font-weight:500;line-height:",[0,40],";opacity:.9}\n.",[1],"rank-image{height:",[0,40],";width:",[0,28],"}\n.",[1],"book-info-text{-webkit-align-items:flex-start;align-items:flex-start;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;-webkit-justify-content:start;justify-content:start;width:",[0,224],"}\n.",[1],"book-title{-webkit-line-clamp:2;font-family:SFProDisplay-Medium,Roboto-Medium,PingFangSC-Medium,NotoSansHans-Medium;font-size:",[0,28],";font-weight:500;line-height:",[0,40],";opacity:.9;padding-bottom:",[0,6],";width:",[0,224],"}\n.",[1],"book-brief,.",[1],"book-title{-webkit-box-orient:vertical;color:#000;display:-webkit-box;overflow:hidden;text-overflow:ellipsis}\n.",[1],"book-brief{-webkit-line-clamp:1;font-family:SFProDisplay-Regular,Roboto-Regular,PingFangSC-Regular,NotoSansHans-Regular;font-size:",[0,24],";font-weight:400;line-height:",[0,32],";opacity:.5}\n",],undefined,{path:"./components/rank-list-book/index.wxss"});__wxAppCode__['plugin-private://wx4550a456696a513a/components/rank-list/index.wxss'] = setCssToHead([".",[1],"tab-bar-area{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;height:",[0,86],";-webkit-justify-content:flex-start;justify-content:flex-start}\n.",[1],"interest-tab{padding:",[0,12]," ",[0,0]," ",[0,24]," ",[0,45],"}\n.",[1],"interest-tab,.",[1],"interest-tab:nth-of-type(1){color:#000;font-family:SFProDisplay-Medium,Roboto-Medium,PingFangSC-Medium,NotoSansHans-Medium;font-weight:500;text-align:center;width:",[0,84],"}\n.",[1],"interest-tab:nth-of-type(1){padding:",[0,12]," ",[0,0]," ",[0,24]," ",[0,52],"}\n.",[1],"selected-tab{font-size:",[0,42],";line-height:",[0,59],";opacity:.9}\n.",[1],"default-tab{font-size:",[0,32],";line-height:",[0,45],";opacity:.5}\n.",[1],"sub-tab-area{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;height:",[0,99],";-webkit-justify-content:flex-start;justify-content:flex-start;margin-left:",[0,30],"}\n.",[1],"sub-tab{color:#000;font-family:SFProDisplay-Medium,Roboto-Medium,PingFangSC-Medium,NotoSansHans-Medium;font-weight:500;opacity:.9;padding:",[0,30]," ",[0,40]," ",[0,24]," ",[0,0],";text-align:center;width:",[0,96],"}\n.",[1],"selected-sub-tab{font-size:",[0,32],";line-height:",[0,45],";opacity:.9}\n.",[1],"default-sub-tab{font-size:",[0,28],";line-height:",[0,40],";opacity:.7}\n.",[1],"retry-button{background:#ffd100;border-radius:",[0,12],";color:rgba(0,0,0,.9);display:inline-block;font-size:",[0,26],";font-weight:400;height:",[0,62],";line-height:",[0,62],";margin-top:",[0,60],";text-align:center;width:",[0,152],"}\n.",[1],"module-title,.",[1],"retry-button{font-family:SFProDisplay-Medium,Roboto-Medium,PingFangSC-Medium,NotoSansHans-Medium}\n.",[1],"module-title{color:#000;font-size:",[0,32],";font-weight:500;line-height:",[0,44],";opacity:.9}\n.",[1],"rank-list-frame{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;height:",[0,762],";-webkit-justify-content:center;justify-content:center;position:relative;width:",[0,750],";z-index:1}\n.",[1],"rank-list{background:#fff;border-radius:",[0,18],";height:",[0,762],";width:",[0,704],"}\n.",[1],"rank-book{display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;-webkit-flex-wrap:wrap;flex-wrap:wrap;height:",[0,664],";margin:0 ",[0,30],";width:",[0,704],"}\n.",[1],"swiper-container{position:relative}\n.",[1],"rank-book-swiper{height:",[0,664],";margin-left:",[0,30],";width:",[0,674],"}\n.",[1],"rank-book-swiper-item{height:",[0,664],";margin-right:",[0,48],";width:",[0,374],"}\n.",[1],"blur{background-image:linear-gradient(270deg,#fff 20%,hsla(0,0%,100%,0));height:",[0,634],";position:absolute;right:0;top:0;width:",[0,30],"}\n.",[1],"loading-container{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;height:",[0,670],";-webkit-justify-content:center;justify-content:center;width:",[0,702],"}\n.",[1],"loading-image{background-image:url(\x22https://p1.meituan.net/travelcube/8729f99d947970219020e9f8fcd339ff5810.gif\x22);background-size:100% 100%;height:",[0,70],";width:",[0,70],"}\n.",[1],"loading-text{color:#000;font-family:SFProDisplay-Regular,Roboto-Regular,PingFangSC-Regular,NotoSansHans-Regular;font-size:",[0,24],";font-weight:400;height:",[0,36],";letter-spacing:0;opacity:.35;text-align:center;width:",[0,240],"}\n",],undefined,{path:"./components/rank-list/index.wxss"});__wxAppCode__['plugin-private://wx4550a456696a513a/components/reader-config/index.wxss'] = setCssToHead([".",[1],"bottom-config-wrap{bottom:0;left:0;position:fixed;transition:background-color .5s ease-in;width:",[0,750],";z-index:9}\n.",[1],"content-change-wrap{display:-webkit-flex;display:flex;width:",[0,750],"}\n.",[1],"real-height{height:",[0,106],"}\n.",[1],"no-height{height:0}\n.",[1],"border-view{border:1px solid rgba(0,0,0,.2);border-radius:",[0,100],";box-sizing:border-box;content:\x22\x22;height:200%;left:0;position:absolute;top:0;-webkit-transform:scale(.5);transform:scale(.5);-webkit-transform-origin:0 0;transform-origin:0 0;width:200%}\n.",[1],"content-prev-btn{color:rgba(0,0,0,.7)}\n.",[1],"content-prev-btn,.",[1],"content-prev-btn-white{box-sizing:border-box;font-size:",[0,28],";line-height:",[0,106],";padding:0 0 0 ",[0,30],";text-align:left;width:",[0,132],"}\n.",[1],"content-prev-btn-white{color:hsla(0,0%,100%,.5)}\n.",[1],"content-next-btn{color:rgba(0,0,0,.7)}\n.",[1],"content-next-btn,.",[1],"content-next-btn-white{box-sizing:border-box;font-size:",[0,28],";line-height:",[0,106],";padding:0 ",[0,30]," 0 0;text-align:right;width:",[0,132],"}\n.",[1],"content-next-btn-white{color:hsla(0,0%,100%,.5)}\n.",[1],"config-blur-btn{color:rgba(0,0,0,.2)}\n.",[1],"config-blur-btn-white{color:hsla(0,0%,100%,.12)}\n.",[1],"content-scroll-wrap{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex:1;flex:1;width:",[0,454],"}\n.",[1],"content-scroll{width:100%}\n.",[1],"content-param{letter-spacing:-.2px;margin-bottom:",[0,24],";text-align:justify}\n.",[1],"config-group{-webkit-justify-content:space-between;justify-content:space-between;padding-bottom:env(safe-area-inset-bottom);position:relative;transition:background-color .5s ease-in;width:",[0,750],";z-index:99}\n.",[1],"config-btn,.",[1],"config-group{display:-webkit-flex;display:flex;height:",[0,108],"}\n.",[1],"config-btn{-webkit-align-items:center;align-items:center;-webkit-flex-direction:column;flex-direction:column;text-align:center;width:",[0,250],"}\n.",[1],"config-img{padding-top:",[0,15],";position:relative}\n.",[1],"config-img,.",[1],"config-img-inner{height:",[0,48],";width:",[0,48],"}\n.",[1],"config-name{color:rgba(0,0,0,.7);font-size:",[0,24],";height:",[0,33],";line-height:",[0,33],";margin-top:",[0,8],"}\n.",[1],"set-reddot{background-color:red;border-radius:",[0,15],";height:",[0,30],";position:absolute;right:",[0,-40],";top:",[0,10],";width:",[0,60],"}\n.",[1],"safe-bottom{padding-bottom:env(safe-area-inset-bottom)}\n.",[1],"theme-wrap{box-sizing:border-box;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;height:",[0,354],";-webkit-justify-content:space-between;justify-content:space-between;padding:",[0,48]," ",[0,30],";width:",[0,750],"}\n.",[1],"add-height{height:",[0,464],";padding:",[0,24]," ",[0,30]," ",[0,48],"}\n.",[1],"bg-wrap,.",[1],"font-wrap,.",[1],"light-wrap,.",[1],"turn-wrap{display:-webkit-flex;display:flex;height:",[0,60],";-webkit-justify-content:space-between;justify-content:space-between}\n.",[1],"theme-name{color:rgba(0,0,0,.7);font-size:",[0,28],";height:",[0,60],";line-height:",[0,60],";margin-right:",[0,36],"}\n.",[1],"theme-bg,.",[1],"theme-font,.",[1],"theme-light,.",[1],"theme-turn{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex:1;flex:1}\n.",[1],"theme-bg-opacity{opacity:.7}\n.",[1],"light-icon{height:",[0,32],";width:",[0,32],"}\n.",[1],"font-btn{border-radius:",[0,34],";color:rgba(38,42,38,.7);font-size:12px;font-weight:500;height:",[0,64],";line-height:",[0,64],";position:relative;text-align:center;width:",[0,154],"}\n.",[1],"font-btn-white{color:hsla(0,0%,100%,.5)}\n.",[1],"font-size-text{color:rgba(0,0,0,.9);font-size:",[0,28],";font-weight:500;height:",[0,60],";line-height:",[0,60],";margin:0 ",[0,30],";text-align:center}\n.",[1],"slider-light{width:100%}\n.",[1],"theme-bg,.",[1],"theme-turn{display:-webkit-flex;display:flex;-webkit-justify-content:space-between;justify-content:space-between}\n.",[1],"theme-bg-btn{border-radius:",[0,34],";box-sizing:border-box;height:",[0,64],";width:",[0,128],"}\n.",[1],"theme-turn-btn{color:rgba(0,0,0,.7)}\n.",[1],"theme-turn-btn,.",[1],"theme-turn-btn-white{border-radius:",[0,34],";font-size:",[0,24],";height:",[0,64],";line-height:",[0,64],";position:relative;text-align:center;width:",[0,128],"}\n.",[1],"theme-turn-btn-white{color:hsla(0,0%,100%,.5)}\n.",[1],"theme-turn-btn-selected .",[1],"border-view{border:2px solid hsla(0,0%,100%,.3)}\n.",[1],"no-border{border:0}\n.",[1],"dark-border{border:",[0,2]," solid #000}\n.",[1],"white-border{border:",[0,2]," solid hsla(0,0%,100%,.5)}\n.",[1],"bg-white{background:#f7f7f7}\n.",[1],"bg-yellow{background:#ded9c5}\n.",[1],"bg-green{background:#d8e4cc}\n.",[1],"bg-black{background:#0e0e0e}\n.",[1],"bg-choose{border:1px solid #000}\n.",[1],"bg-choose-white{border:1px solid hsla(0,0%,100%,.5)}\n.",[1],"dark-mode-text{color:hsla(0,0%,100%,.5)}\n.",[1],"add-shelf-btn{-webkit-align-items:center;align-items:center;background-image:linear-gradient(135deg,#ffea00,#ffd100);border-radius:",[0,200]," 0 0 ",[0,200],";color:rgba(0,0,0,.9);display:-webkit-flex;display:flex;font-size:",[0,24],";font-weight:500;height:",[0,79],";-webkit-justify-content:center;justify-content:center;position:fixed;right:0;top:",[0,150],";width:",[0,164],"}\n.",[1],"has-add-shelf{opacity:.7}\n.",[1],"shelf-icon{height:",[0,32],";margin-right:",[0,6],";width:",[0,32],"}\n.",[1],"text-white-7{color:hsla(0,0%,100%,.7)}\n.",[1],"text-white-5{color:hsla(0,0%,100%,.5)}\n.",[1],"text-white-35{color:hsla(0,0%,100%,.35)}\n.",[1],"text-white-3{color:hsla(0,0%,100%,.3)}\n",],undefined,{path:"./components/reader-config/index.wxss"});__wxAppCode__['plugin-private://wx4550a456696a513a/components/readerLeaveModal/index.wxss'] = setCssToHead([".",[1],"mask-bg{background:rgba(0,0,0,.6);bottom:0;height:100%;-webkit-justify-content:center;justify-content:center;left:0;position:fixed;width:100%;z-index:500}\n.",[1],"mask-bg,.",[1],"model{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex}\n.",[1],"model{background-color:#fff;background-image:url(\x22https://p0.meituan.net/travelcube/9a254b0dbfe0b085e37f2d963787c91055275.png\x22);background-position:0 0;background-repeat:no-repeat;background-size:100% 100%;border-radius:",[0,36],";-webkit-flex-direction:column;flex-direction:column;height:",[0,556],";position:relative;width:",[0,624],"}\n.",[1],"title{color:#353536;margin-top:",[0,64],"}\n.",[1],"title,.",[1],"title-coin{font-family:PingFangSC-Medium;font-size:",[0,36],";font-weight:500;line-height:",[0,36],"}\n.",[1],"title-coin{color:#ff3c47}\n.",[1],"coin-img{background-image:url(\x22https://p0.meituan.net/travelcube/cb2bd05687c848595bd0ec70295be34629869.png\x22);background-position:0 0;background-repeat:no-repeat;background-size:100% 100%;height:",[0,192],";position:absolute;top:",[0,204],";width:",[0,500],"}\n.",[1],"normal-text{color:#353536;font-size:",[0,28],";font-weight:400;left:0;opacity:.6;position:absolute;text-align:center;top:",[0,120],";width:",[0,624],"}\n.",[1],"bold-text,.",[1],"normal-text{font-family:PingFangSC-Regular}\n.",[1],"bold-text{font-size:",[0,32],";font-weight:600}\n.",[1],"btn-wrap{bottom:",[0,32],";display:-webkit-flex;display:flex;height:",[0,80],";-webkit-justify-content:space-between;justify-content:space-between;left:",[0,31],";position:absolute;width:",[0,562],"}\n.",[1],"btn{border-radius:",[0,40],";color:rgba(0,0,0,.9);font-family:PingFangSC-Medium;font-size:",[0,30],";font-weight:500;height:",[0,80],";line-height:",[0,80],";text-align:center;width:",[0,272],"}\n.",[1],"ok-btn{background:#ffe600}\n.",[1],"no-btn{border:1px solid rgba(0,0,0,.2)}\n.",[1],"close-wrap{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;height:",[0,72],";-webkit-justify-content:center;justify-content:center;position:absolute;right:0;top:0;width:",[0,72],"}\n.",[1],"close-btn{background-image:url(\x22https://p0.meituan.net/travelcube/004aa251e0800fe5bf78cf2446d4b979890.png\x22);background-position:0 0;background-repeat:no-repeat;background-size:100% 100%;height:",[0,32],";width:",[0,32],"}\n",],undefined,{path:"./components/readerLeaveModal/index.wxss"});__wxAppCode__['plugin-private://wx4550a456696a513a/components/reading-area/index.wxss'] = setCssToHead([],undefined,{path:"./components/reading-area/index.wxss"});__wxAppCode__['plugin-private://wx4550a456696a513a/components/readingBanner/index.wxss'] = setCssToHead([".",[1],"container{background:#9a9ead;border-radius:",[0,15],";height:",[0,134],";position:relative;width:",[0,704],"}\n.",[1],"close-button-container,.",[1],"container{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex}\n.",[1],"close-button-container{height:",[0,48],";-webkit-justify-content:center;justify-content:center;position:absolute;right:0;top:0;width:",[0,48],"}\n.",[1],"close-button{height:",[0,20],";position:inherit;width:",[0,20],"}\n.",[1],"book-cover{border-radius:",[0,4],";height:",[0,92],";margin-left:",[0,26],";width:",[0,64],"}\n.",[1],"book-info{display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;height:",[0,134],";width:",[0,446],"}\n.",[1],"book-title{font-family:SFProDisplay-Medium,Roboto-Medium,PingFangSC-Medium,NotoSansHans-Medium;font-size:",[0,28],";font-weight:500;height:",[0,40],";line-height:",[0,40],";margin-top:",[0,29],"}\n.",[1],"book-intro,.",[1],"book-title{-webkit-line-clamp:1;-webkit-box-orient:vertical;color:#fff;display:-webkit-box;margin-left:",[0,15],";overflow:hidden;text-overflow:ellipsis;width:",[0,368],"}\n.",[1],"book-intro{font-family:SFProDisplay-Regular,Roboto-Regular,PingFangSC-Regular,NotoSansHans-Regular;font-size:",[0,24],";font-weight:400;height:",[0,33],";line-height:",[0,33],";margin-top:",[0,4],";opacity:.7}\n.",[1],"read-button{-webkit-align-items:center;align-items:center;background:#fff;border-radius:",[0,28],";display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;height:",[0,57],";-webkit-justify-content:center;justify-content:center;margin-right:",[0,50],";width:",[0,138],"}\n.",[1],"read-button-text{color:#000;font-family:SFProDisplay-Medium,Roboto-Medium,PingFangSC-Medium,NotoSansHans-Medium;font-size:",[0,24],";font-weight:500;line-height:",[0,33],";opacity:.9}\n",],undefined,{path:"./components/readingBanner/index.wxss"});__wxAppCode__['plugin-private://wx4550a456696a513a/components/recommend-list-book/index.wxss'] = setCssToHead([".",[1],"card{-webkit-align-items:flex-start;align-items:flex-start;display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;height:",[0,176],";-webkit-justify-content:space-between;justify-content:space-between;padding-bottom:",[0,30],";width:",[0,644],"}\n.",[1],"cover-picture{background-color:rgba(0,0,0,.1);border-radius:",[0,9],";height:",[0,176],";width:",[0,132],"}\n.",[1],"book-tag{height:",[0,30],";padding-left:",[0,74],";position:absolute;width:",[0,62],"}\n.",[1],"book-info{-webkit-align-items:flex-start;align-items:flex-start;-webkit-flex-direction:column;flex-direction:column;height:",[0,176],"}\n.",[1],"book-info,.",[1],"book-title{display:-webkit-flex;display:flex;width:",[0,488],"}\n.",[1],"book-title{-webkit-align-items:center;align-items:center;-webkit-flex-direction:row;flex-direction:row;-webkit-justify-content:space-between;justify-content:space-between}\n.",[1],"book-title-name{word-wrap:break-word;color:#000;font-family:SFProDisplay-Medium,Roboto-Medium,PingFangSC-Medium,NotoSansHans-Medium;font-size:",[0,32],";font-weight:500;line-height:",[0,45],";opacity:.9;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;width:",[0,408],"}\n.",[1],"adjust-title-height{line-height:",[0,30],"}\n.",[1],"book-rating{-webkit-align-items:flex-end;align-items:flex-end;display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;-webkit-justify-content:space-between;justify-content:space-between}\n.",[1],"book-rating-num{font-size:",[0,36],";height:",[0,36],";line-height:",[0,36],";padding-right:",[0,3],"}\n.",[1],"book-rating-num,.",[1],"book-rating-text{color:#88461b;font-family:SFProDisplay-Medium,Roboto-Medium,PingFangSC-Medium,NotoSansHans-Medium;font-weight:500}\n.",[1],"book-rating-text,.",[1],"book-subtitle{font-size:",[0,24],";height:",[0,33],";line-height:",[0,33],"}\n.",[1],"book-subtitle{-webkit-line-clamp:1;-webkit-box-orient:vertical;color:#000;display:-webkit-box;font-family:SFProDisplay-Regular,Roboto-Regular,PingFangSC-Regular,NotoSansHans-Regular;font-weight:400;opacity:.5;overflow:hidden;padding-bottom:",[0,25],";padding-top:",[0,5],";text-overflow:ellipsis}\n.",[1],"book-tags{-webkit-flex-wrap:wrap;flex-wrap:wrap;margin-bottom:",[0,15],";margin-top:",[0,14],";overflow:hidden;width:",[0,500],"}\n.",[1],"book-cate3,.",[1],"book-tags{display:-webkit-flex;display:flex;height:",[0,44],"}\n.",[1],"book-cate3{background:#fff6f0;color:#ce591f}\n.",[1],"book-cate3,.",[1],"book-tag-text{-webkit-align-items:center;align-items:center;border-radius:",[0,8],";font-family:PingFangSC-Regular;font-size:",[0,20],";font-weight:400;margin-right:",[0,10],";padding:0 ",[0,16],";text-align:center}\n.",[1],"book-tag-text{background:#f4f4f4;color:#646464;display:-webkit-flex;display:flex;height:",[0,44],"}\n.",[1],"book-introduction{-webkit-line-clamp:2;line-height:",[0,33],";word-break:break-word}\n.",[1],"book-brief,.",[1],"book-introduction{-webkit-box-orient:vertical;color:#000;display:-webkit-box;font-family:SFProDisplay-Regular,Roboto-Regular,PingFangSC-Regular,NotoSansHans-Regular;font-size:",[0,24],";font-weight:400;opacity:.5;overflow:hidden;text-overflow:ellipsis}\n.",[1],"book-brief{-webkit-line-clamp:1;line-height:",[0,32],"}\n",],undefined,{path:"./components/recommend-list-book/index.wxss"});__wxAppCode__['plugin-private://wx4550a456696a513a/components/scene-task-modal/index.wxss'] = setCssToHead([],undefined,{path:"./components/scene-task-modal/index.wxss"});__wxAppCode__['plugin-private://wx4550a456696a513a/components/select-taste/index.wxss'] = setCssToHead([],undefined,{path:"./components/select-taste/index.wxss"});__wxAppCode__['plugin-private://wx4550a456696a513a/components/slider/index.wxss'] = setCssToHead([".",[1],"slider-light{display:block;height:var(--height);line-height:var(--height);margin:",[0,16]," 0;position:relative}\n.",[1],"real-slider-container{height:var(--height);left:var(--radius);position:absolute;right:var(--radius);top:0}\n.",[1],"slider-progress{border-radius:var(--radius);height:var(--height);transition:background-color .5s ease-in;width:100%}\n.",[1],"slider-progress-selected{background-color:#222;left:0;position:absolute;top:0;transition:background-color .5s ease-in;width:",[0,0],"}\n.",[1],"slider-innerbar{border-radius:50%;box-shadow:0 ",[0,3]," ",[0,20]," 0 rgba(0,0,0,.15);transition:background-color .5s ease-in}\n.",[1],"slider-inner-text{color:#fff;font-family:PingFangSC-Regular;font-size:",[0,20],";font-weight:400;line-height:1;text-align:center}\n.",[1],"slider-block{left:50%;z-index:25}\n.",[1],"slider-block,.",[1],"slider-origin{position:absolute;top:50%;-webkit-transform:translate(-50%,-50%);transform:translate(-50%,-50%)}\n.",[1],"slider-origin{background-color:rgba(34,34,34,.08);border-radius:50%;height:var(--height);left:0;width:var(--height);z-index:24}\n.",[1],"slider-toast{background-color:#000;border-radius:",[0,34],";color:#fff;font-family:PingFang SC;font-size:",[0,24],";height:",[0,68],";left:",[0,-24],";line-height:",[0,68],";position:absolute;text-align:center;top:",[0,-46],";width:",[0,188],"}\n",],undefined,{path:"./components/slider/index.wxss"});__wxAppCode__['plugin-private://wx4550a456696a513a/components/stopNewUserBackModal/index.wxss'] = setCssToHead([".",[1],"mask-bg{background:rgba(0,0,0,.8);bottom:0;height:100%;-webkit-justify-content:flex-end;justify-content:flex-end;left:0;position:fixed;width:100%;z-index:99}\n.",[1],"mask-bg,.",[1],"model{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column}\n.",[1],"model{background-color:#fff;border-top-left-radius:",[0,44],";border-top-right-radius:",[0,44],";height:",[0,1280],";position:relative;width:",[0,750],"}\n.",[1],"title{color:rgba(0,0,0,.87);font-family:SFProDisplay-Regular,Roboto-Regular,PingFangSC-Regular,NotoSansHans-Regular;font-size:",[0,36],";font-weight:500;margin-top:",[0,30],"}\n.",[1],"book-list{height:",[0,975],";margin-top:",[0,44],";width:",[0,670],"}\n.",[1],"book-view{display:-webkit-flex;display:flex;height:",[0,192],";margin-bottom:",[0,36],";position:relative}\n.",[1],"book-img{border-radius:",[0,10],";height:",[0,192],";width:",[0,144],"}\n.",[1],"book-info{height:",[0,192],";position:relative;width:",[0,526],"}\n.",[1],"book-name{color:rgba(0,0,0,.9);font-family:SFProDisplay-Regular,Roboto-Regular,PingFangSC-Regular,NotoSansHans-Regular;font-size:",[0,32],";font-weight:500;height:",[0,44],";margin-left:",[0,24],";overflow:hidden;text-overflow:ellipsis;white-space:nowrap;width:",[0,400],"}\n.",[1],"book-intro{-webkit-line-clamp:2;-webkit-box-orient:vertical;display:-webkit-box;height:",[0,70],";margin-top:",[0,13],";overflow:hidden;text-overflow:ellipsis;width:",[0,502],";word-break:break-word}\n.",[1],"book-cate,.",[1],"book-intro{color:rgba(0,0,0,.4);font-family:SFProDisplay-Regular,Roboto-Regular,PingFangSC-Regular,NotoSansHans-Regular;font-size:",[0,24],";font-weight:400;margin-left:",[0,24],"}\n.",[1],"book-cate{margin-top:",[0,24],"}\n.",[1],"book-score{position:absolute;right:",[0,0],";top:",[0,-8],"}\n.",[1],"score-number{font-size:",[0,40],";font-weight:500}\n.",[1],"score-number,.",[1],"score-unit{color:#88461b;font-family:SFProDisplay-Regular,Roboto-Regular,PingFangSC-Regular,NotoSansHans-Regular}\n.",[1],"score-unit{font-size:",[0,32],";font-weight:400}\n.",[1],"book-open{background:rgba(0,0,0,.04);border-radius:",[0,24],";bottom:",[0,2],";color:rgba(0,0,0,.9);font-size:",[0,24],";font-weight:500;height:",[0,48],";line-height:",[0,48],";position:absolute;right:0;text-align:center;width:",[0,136],"}\n.",[1],"book-open,.",[1],"read-more{font-family:SFProDisplay-Regular,Roboto-Regular,PingFangSC-Regular,NotoSansHans-Regular}\n.",[1],"read-more{-webkit-align-items:center;align-items:center;color:rgba(0,0,0,.4);display:-webkit-flex;display:flex;font-size:",[0,28],";font-weight:400;-webkit-justify-content:center;justify-content:center;margin-top:",[0,32],";padding-bottom:",[0,32],";width:100%}\n.",[1],"more-img{height:",[0,28],";width:",[0,28],"}\n.",[1],"ok-btn{background-image:linear-gradient(90deg,#ffe74d,#ffdd19 100%,#000 0);border-radius:",[0,40],"}\n.",[1],"back-btn,.",[1],"ok-btn{color:rgba(0,0,0,.88);font-family:SFProDisplay-Regular,Roboto-Regular,PingFangSC-Regular,NotoSansHans-Regular;font-size:",[0,30],";font-weight:500;height:",[0,80],";line-height:",[0,80],";margin-top:",[0,20],";text-align:center;width:",[0,686],"}\n.",[1],"back-btn{border:",[0,1]," solid rgba(0,0,0,.2);border-radius:",[0,40],"}\n.",[1],"close-wrap{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;height:",[0,96],";-webkit-justify-content:center;justify-content:center;position:absolute;right:0;top:0;width:",[0,96],"}\n.",[1],"close-btn{background-image:url(\x22https://p0.meituan.net/travelcube/004aa251e0800fe5bf78cf2446d4b979890.png\x22);background-position:0 0;background-repeat:no-repeat;background-size:100% 100%;height:",[0,32],";width:",[0,32],"}\n",],undefined,{path:"./components/stopNewUserBackModal/index.wxss"});__wxAppCode__['plugin-private://wx4550a456696a513a/components/task-capsule/index.wxss'] = setCssToHead([".",[1],"task-capsule-container{-webkit-align-items:center;align-items:center;border-radius:",[0,18.89],";display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;-webkit-flex-shrink:0;flex-shrink:0;height:",[0,40],";-webkit-justify-content:center;justify-content:center;overflow:hidden;position:relative;width:",[0,162],";z-index:4}\n.",[1],"task-capsule-container .",[1],"task-capsule-process{background-color:#f2b33f;height:",[0,40],";left:0;position:absolute;top:0;z-index:0}\n.",[1],"task-capsule-box{border-radius:",[0,18.89],";-webkit-flex-shrink:0;flex-shrink:0;-webkit-justify-content:space-between;justify-content:space-between;width:",[0,162],";z-index:4}\n.",[1],"task-capsule-box,.",[1],"task-capsule-box .",[1],"coin-icon{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;height:",[0,40],"}\n.",[1],"task-capsule-box .",[1],"coin-icon{-webkit-justify-content:flex-start;justify-content:flex-start;width:",[0,43.33],"}\n.",[1],"task-capsule-box .",[1],"coin-icon wx-image{height:",[0,40],";padding:0;width:",[0,40],"}\n.",[1],"task-capsule-box .",[1],"info-text{font-family:SFProDisplay-Regular,Roboto-Regular,PingFangSC-Regular,NotoSansHans-Regular;font-size:",[0,24],";font-weight:400;line-height:",[0,40],";text-align:center;vertical-align:middle}\n.",[1],"task-capsule-box .",[1],"info-text.",[1],"white-bg-text{color:#000;opacity:.6}\n.",[1],"task-capsule-box .",[1],"info-text.",[1],"black-bg-text{color:#fff;opacity:.5}\n.",[1],"task-capsule-box .",[1],"arrow-icon{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;height:",[0,20],";-webkit-justify-content:center;justify-content:center;padding-right:",[0,10],";width:",[0,20],"}\n.",[1],"task-capsule-box .",[1],"arrow-icon wx-image{height:",[0,20],";padding:0;width:",[0,20],"}\n.",[1],"task-capsule-second-animation{-webkit-animation:taskCapsultAnimation 4.24s .48s forwards;animation:taskCapsultAnimation 4.24s .48s forwards;-webkit-animation-timing-function:linear;animation-timing-function:linear}\n.",[1],"task-capsule-first-animation{-webkit-animation:taskCapsultAnimation 4.24s 0ms forwards;animation:taskCapsultAnimation 4.24s 0ms forwards;-webkit-animation-timing-function:linear;animation-timing-function:linear}\n.",[1],"task-capsule{-webkit-align-items:center;align-items:center;background:0;display:-webkit-flex;display:flex;height:",[0,82],";-webkit-justify-content:center;justify-content:center;position:relative;width:",[0,214],"}\n.",[1],"task-capsule-wx{right:",[0,-28.5],";-webkit-transform:translate(0,-25%);transform:translate(0,-25%)}\n.",[1],"task-capsule-animation-container{background-color:initial;border-radius:",[0,18.89],";border-style:solid;height:",[0,40],";left:50%;opacity:0;position:absolute;top:50%;-webkit-transform:translate(-50%,-50%);transform:translate(-50%,-50%);width:",[0,162],";z-index:1}\n.",[1],"task-capsule-popover-container{right:",[0,29],"}\n.",[1],"task-capsule-popover-container,.",[1],"task-capsule-popover-container-wx{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;height:",[0,68.23],";-webkit-justify-content:center;justify-content:center;position:absolute;top:",[0,69],";width:",[0,288],"}\n.",[1],"task-capsule-popover-arrow{border:4px solid transparent;border-bottom-color:#000;height:0;left:",[0,209.5],";opacity:.8;position:relative;width:0}\n.",[1],"task-capsule-popover-content{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;height:",[0,24],";-webkit-justify-content:center;justify-content:center;left:50%;position:absolute;top:calc(50% + ",[0,6],");-webkit-transform:translate(-50%,-50%);transform:translate(-50%,-50%);width:",[0,288],"}\n.",[1],"task-capsule-popover-text{color:#fff;font-family:中黑;font-size:",[0,24],";font-weight:400;line-height:",[0,24],";opacity:.9;vertical-align:middle}\n.",[1],"task-capsule-swiper{height:",[0,40],";width:",[0,93],"}\n.",[1],"task-capsule-popover-pic{height:",[0,68.23],";width:",[0,288],"}\n.",[1],"task-capsule-popover-pic-task{height:",[0,69],";width:",[0,193],"}\n@-webkit-keyframes taskCapsultAnimation{0%{border-radius:",[0,24],";border-width:",[0,4],";height:",[0,40],";opacity:0;width:",[0,162],"}\n15.09%{border-radius:",[0,24],";border-width:",[0,4],";height:",[0,40],";opacity:0;width:",[0,162],"}\n21.69%{border-radius:",[0,27.8],";border-width:",[0,4],";height:",[0,47.6],";opacity:.6;width:",[0,172.9],"}\n38.67%{border-radius:",[0,41],";border-width:",[0,2],";height:",[0,78],";opacity:0;width:",[0,216],"}\n50%{border-radius:",[0,24],";border-width:",[0,4],";height:",[0,40],";opacity:0;width:",[0,162],"}\n65.09%{border-radius:",[0,24],";border-width:",[0,4],";height:",[0,40],";opacity:0;width:",[0,162],"}\n71.69%{border-radius:",[0,27.8],";border-width:",[0,4],";height:",[0,47.6],";opacity:.6;width:",[0,172.9],"}\n88.67%{border-radius:",[0,41],";border-width:",[0,2],";height:",[0,78],";opacity:0;width:",[0,216],"}\n100%{border-radius:",[0,24],";border-width:",[0,4],";height:",[0,40],";opacity:0;width:",[0,162],"}\n}@keyframes taskCapsultAnimation{0%{border-radius:",[0,24],";border-width:",[0,4],";height:",[0,40],";opacity:0;width:",[0,162],"}\n15.09%{border-radius:",[0,24],";border-width:",[0,4],";height:",[0,40],";opacity:0;width:",[0,162],"}\n21.69%{border-radius:",[0,27.8],";border-width:",[0,4],";height:",[0,47.6],";opacity:.6;width:",[0,172.9],"}\n38.67%{border-radius:",[0,41],";border-width:",[0,2],";height:",[0,78],";opacity:0;width:",[0,216],"}\n50%{border-radius:",[0,24],";border-width:",[0,4],";height:",[0,40],";opacity:0;width:",[0,162],"}\n65.09%{border-radius:",[0,24],";border-width:",[0,4],";height:",[0,40],";opacity:0;width:",[0,162],"}\n71.69%{border-radius:",[0,27.8],";border-width:",[0,4],";height:",[0,47.6],";opacity:.6;width:",[0,172.9],"}\n88.67%{border-radius:",[0,41],";border-width:",[0,2],";height:",[0,78],";opacity:0;width:",[0,216],"}\n100%{border-radius:",[0,24],";border-width:",[0,4],";height:",[0,40],";opacity:0;width:",[0,162],"}\n}",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./components/task-capsule/index.wxss:1:1611)",{path:"./components/task-capsule/index.wxss"});__wxAppCode__['plugin-private://wx4550a456696a513a/components/task-of-coin/index.wxss'] = setCssToHead([".",[1],"task-bar{color:#fff;font-size:",[0,26],";left:0;padding:0 ",[0,24],";position:fixed;right:0;top:0;z-index:1000}\n.",[1],"task-bar-container{-webkit-align-items:center;align-items:center;background-color:rgba(0,0,0,.7);border-radius:",[0,18],";display:-webkit-flex;display:flex;height:",[0,72],";padding:0 ",[0,24],"}\n.",[1],"highlight{color:#ffd100;font-weight:700}\n.",[1],"task-bar-text{-webkit-flex:1;flex:1}\n.",[1],"task-btn-complete{background-color:#ffd100;border-radius:",[0,12],";color:#000;font-size:",[0,23],";padding:",[0,4]," ",[0,19],"}\n.",[1],"close{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;height:100%;padding-left:",[0,19],"}\n.",[1],"close-icon{height:",[0,18],";width:",[0,18],"}\n",],undefined,{path:"./components/task-of-coin/index.wxss"});__wxAppCode__['plugin-private://wx4550a456696a513a/components/taskWelfareLimit/index.wxss'] = setCssToHead([],undefined,{path:"./components/taskWelfareLimit/index.wxss"});__wxAppCode__['plugin-private://wx4550a456696a513a/components/updatePushModal/index.wxss'] = setCssToHead([],undefined,{path:"./components/updatePushModal/index.wxss"});__wxAppCode__['plugin-private://wx4550a456696a513a/components/welfare-aside/index.wxss'] = setCssToHead([".",[1],"aside-container{-webkit-align-items:flex-end;align-items:flex-end;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;height:",[0,160],";-webkit-justify-content:space-between;justify-content:space-between;position:fixed;width:",[0,120],";z-index:850}\n.",[1],"aside-image,.",[1],"aside-image-container{height:",[0,120],";width:",[0,120],"}\n.",[1],"aside-close-image{height:",[0,32],";width:",[0,32],"}\n",],undefined,{path:"./components/welfare-aside/index.wxss"});__wxAppCode__['plugin-private://wx4550a456696a513a/custom-tab-bar/index.wxss'] = setCssToHead([],undefined,{path:"./custom-tab-bar/index.wxss"});__wxAppCode__['plugin-private://wx4550a456696a513a/pages/bookHighScore/index.wxss'] = setCssToHead([".",[1],"high-score-container{background-size:100% ",[0,600],";height:100%;min-height:",[0,600],";position:relative;width:100%}\n.",[1],"high-score-header-navbar{position:fixed;top:0;width:100%;z-index:900}\n.",[1],"high-score-header-toolbar{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;position:absolute;width:100%}\n.",[1],"high-score-back-icon{background-image:url(\x22https://p0.meituan.net/travelcube/2208bdc2d52781bd9d9e0a2fff5f05b5777.png\x22);background-size:cover;height:",[0,48],";left:",[0,40],";position:fixed;width:",[0,48],"}\n.",[1],"high-score-header-title{color:rgba(0,0,0,.9);font-family:SFProDisplay-Medium,Roboto-Medium,PingFangSC-Medium,NotoSansHans-Medium;font-size:",[0,34],";font-weight:500;letter-spacing:0;margin:0 auto;text-align:center}\n.",[1],"high-score-booklist-container{padding-bottom:",[0,200],";width:100%}\n.",[1],"high-score-booklist-item-container{display:-webkit-flex;display:flex;height:",[0,176],";margin-top:",[0,49],";padding:0 ",[0,32],";position:relative}\n.",[1],"high-score-booklist-item-image-cover{height:",[0,176],";position:relative;width:",[0,132],"}\n.",[1],"high-score-booklist-item-image{background-color:#ccc;border-radius:",[0,9],";height:100%;width:",[0,132],"}\n.",[1],"high-score-booklist-item-content{margin-left:",[0,24],";position:relative;width:",[0,530],"}\n.",[1],"high-score-booklist-item-content-title{color:#000;font-family:SFProDisplay-Medium,Roboto-Medium,PingFangSC-Medium,NotoSansHans-Medium;font-size:",[0,32],";font-weight:500;line-height:",[0,46],";opacity:.9;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;width:",[0,450],"}\n.",[1],"high-score-booklist-item-content-desc{-webkit-line-clamp:2;-webkit-box-orient:vertical;color:#000;display:-webkit-box;font-family:SFProDisplay-Regular,Roboto-Regular,PingFangSC-Regular,NotoSansHans-Regular;font-size:",[0,24],";font-weight:400;line-height:",[0,34],";margin-top:",[0,8],";opacity:.4;opacity:.5;overflow:hidden;text-overflow:ellipsis;word-break:break-word}\n.",[1],"high-score-booklist-item-content-info{bottom:",[0,0],";color:#000;font-family:PingFangSC-Regular;font-size:",[0,24],";font-weight:400;line-height:",[0,34],";opacity:.4;position:absolute}\n.",[1],"high-score-booklist-item-content-score{color:#88461b;display:-webkit-flex;display:flex;font-family:SanFranciscoDisplay-Medium;font-size:",[0,36],";font-weight:500;height:",[0,36],";line-height:",[0,36],";margin-top:",[0,4],";position:absolute;right:",[0,0],"}\n.",[1],"high-score-booklist-item-content-unit{color:#88461b;font-family:PingFangSC-Medium;font-size:",[0,24],";font-weight:500;line-height:",[0,24],";margin-left:",[0,4],";margin-top:",[0,8],"}\n.",[1],"high-score-booklist-item-body{display:-webkit-inline-flex;display:inline-flex;position:relative}\n.",[1],"high-score-nodata-retry{background:#ffd100;border-radius:",[0,12],";color:rgba(0,0,0,.9);display:inline-block;font-family:SFProDisplay-Medium,Roboto-Medium,PingFangSC-Medium,NotoSansHans-Medium;font-size:",[0,26],";font-weight:500;height:",[0,62],";line-height:",[0,62],";margin-top:",[0,60],";text-align:center;width:",[0,152],"}\n",],undefined,{path:"./pages/bookHighScore/index.wxss"});__wxAppCode__['plugin-private://wx4550a456696a513a/pages/bookHistory/index.wxss'] = setCssToHead([".",[1],"history-container{background:url(\x22https://p1.meituan.net/travelcube/4cfe7f48635253a5a5049e7538987a0133004.png\x22) no-repeat;background-size:100% ",[0,600],";height:100%;min-height:",[0,600],";position:relative;width:100%}\n.",[1],"history-header-navbar{position:fixed;top:0;width:100%;z-index:900}\n.",[1],"history-header-toolbar{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;position:absolute;width:100%}\n.",[1],"history-back-icon{background-image:url(\x22https://p0.meituan.net/travelcube/2208bdc2d52781bd9d9e0a2fff5f05b5777.png\x22);background-size:cover;height:",[0,48],";left:",[0,40],";position:fixed;width:",[0,48],"}\n.",[1],"history-header-title{color:rgba(0,0,0,.9);font-family:SFProDisplay-Medium,Roboto-Medium,PingFangSC-Medium,NotoSansHans-Medium;font-size:",[0,34],";font-weight:500;letter-spacing:0;margin:0 auto;text-align:center}\n.",[1],"history-header-edit{height:",[0,60],";line-height:",[0,60],";margin-left:",[0,100],";position:relative;z-index:1000}\n.",[1],"history-header-edit-button{color:#000;font-family:SFProDisplay-Regular,Roboto-Regular,PingFangSC-Regular,NotoSansHans-Regular;font-size:",[0,28],";font-weight:400;opacity:.9;position:absolute;right:",[0,30],"}\n.",[1],"history-booklist-container{padding-bottom:",[0,200],";width:100%}\n.",[1],"history-booklist-item-container{display:-webkit-flex;display:flex;height:",[0,160],";margin-top:",[0,36],";padding:0 ",[0,30],";position:relative}\n.",[1],"history-booklist-item-image{background-color:#ccc;border-radius:",[0,9],";height:100%;width:",[0,120],"}\n.",[1],"history-booklist-item-content{margin-left:",[0,18],";position:relative;width:",[0,400],"}\n.",[1],"history-booklist-item-checkbox{height:",[0,36],";margin-top:",[0,-18],";position:absolute;right:",[0,20],";top:50%;width:",[0,36],"}\n.",[1],"history-booklist-item-unchecked{background:url(\x22https://p1.meituan.net/travelcube/d5ed0d80bc00187600cc79f1609197e3774.png\x22);background-size:cover}\n.",[1],"history-booklist-item-checked{background:url(\x22https://p0.meituan.net/travelcube/12a150a5c25a41c169b7cb7d93052014882.png\x22);background-size:cover}\n.",[1],"history-booklist-item-content-title{color:#000;font-family:SFProDisplay-Medium,Roboto-Medium,PingFangSC-Medium,NotoSansHans-Medium;font-size:",[0,32],";font-weight:500;opacity:.9;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"history-booklist-item-content-chapter{opacity:.7}\n.",[1],"history-booklist-item-content-chapter,.",[1],"history-booklist-item-content-readtime{color:#000;font-family:SFProDisplay-Regular,Roboto-Regular,PingFangSC-Regular,NotoSansHans-Regular;font-size:",[0,24],";font-weight:400;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"history-booklist-item-content-readtime{bottom:0;opacity:.5;position:absolute;width:100%}\n.",[1],"history-booklist-item-body{display:-webkit-inline-flex;display:inline-flex}\n.",[1],"history-booklist-item-extra{height:",[0,160],";line-height:",[0,160],";position:absolute;right:",[0,30],";text-align:right;width:",[0,144],"}\n.",[1],"history-booklist-item-button-join{background:#fff;border:",[0,2]," solid rgba(0,0,0,.12);color:#000;opacity:.9}\n.",[1],"history-booklist-item-button-join,.",[1],"history-booklist-item-button-joined{border-radius:",[0,12],";display:inline-block;font-family:SFProDisplay-Medium,Roboto-Medium,PingFangSC-Medium,NotoSansHans-Medium;font-size:",[0,24],";font-weight:500;height:",[0,60],";line-height:",[0,60],";text-align:center;width:100%}\n.",[1],"history-booklist-item-button-joined{background:rgba(0,0,0,.03);color:rgba(0,0,0,.12)}\n.",[1],"history-booklist-unshelf{opacity:.4}\n.",[1],"text-unable{opacity:.35}\n.",[1],"history-nodata-retry{background:#ffd100;border-radius:",[0,12],";color:rgba(0,0,0,.9);display:inline-block;font-family:SFProDisplay-Medium,Roboto-Medium,PingFangSC-Medium,NotoSansHans-Medium;font-size:",[0,26],";font-weight:500;height:",[0,62],";line-height:",[0,62],";margin-top:",[0,60],";text-align:center;width:",[0,152],"}\n",],undefined,{path:"./pages/bookHistory/index.wxss"});__wxAppCode__['plugin-private://wx4550a456696a513a/pages/bookShelf/index.wxss'] = setCssToHead([".",[1],"bookshelf-container{background:url(\x22https://p1.meituan.net/travelcube/4cfe7f48635253a5a5049e7538987a0133004.png\x22);background-repeat:no-repeat;background-size:100% ",[0,600],";min-height:",[0,600],";position:relative;width:100%}\n.",[1],"nav-header{position:fixed;top:0;width:100%;z-index:900}\n.",[1],"nav-bar{-webkit-flex-direction:row;flex-direction:row;-webkit-justify-content:center;justify-content:center;position:relative}\n.",[1],"nav-bar,.",[1],"nav-bar-left{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex}\n.",[1],"nav-bar-left{height:100%;left:0;padding:0 ",[0,24],";position:absolute;top:0}\n.",[1],"nav-title-box{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;-webkit-justify-content:center;justify-content:center}\n.",[1],"nav-title{color:rgba(0,0,0,.9);font-family:SFProDisplay-Medium,Roboto-Medium,PingFangSC-Medium,NotoSansHans-Medium;font-size:",[0,34],";font-weight:500;letter-spacing:0;text-align:center}\n.",[1],"book-history-btn-mmp{color:#000;font-family:SFProDisplay-Regular,Roboto-Regular,PingFangSC-Regular,NotoSansHans-Regular;font-size:",[0,32],";font-weight:400;opacity:.7;padding:0 ",[0,4]," 0 ",[0,44],"}\n.",[1],"nav-edit-area-mmp{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;-webkit-justify-content:flex-end;justify-content:flex-end;padding:0 ",[0,26],";position:absolute;right:0;top:0;z-index:900}\n.",[1],"nav-edit-btn-mmp{color:#000;font-family:SFProDisplay-Regular,Roboto-Regular,PingFangSC-Regular,NotoSansHans-Regular;font-size:",[0,28],";font-weight:400;opacity:.9}\n.",[1],"nav-more-btn-mmp{background-image:url(\x22https://p0.meituan.net/travelcube/49fdb52514f93a9c0f747d6e51cb5b7a451.png\x22);background-position:0 0;background-repeat:no-repeat;background-size:100% 100%;height:",[0,48],";position:relative;width:",[0,48],"}\n.",[1],"nav-menu-mmp{-webkit-align-items:center;align-items:center;background:#fff;border-radius:",[0,16],";box-shadow:0 8px 32px 0 rgba(0,0,0,.16);display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;height:",[0,177],";position:absolute;right:",[0,-6],";top:",[0,60],";width:",[0,280],"}\n.",[1],"nav-menu-reddot{position:absolute;right:",[0,0],";top:",[0,0],"}\n.",[1],"nav-menu-guide{-webkit-align-items:center;align-items:center;background-image:url(\x22https://p0.meituan.net/travelcube/e977b1f659b1809062b1b98a8256db1e3068.png\x22);background-position:0 0;background-repeat:no-repeat;background-size:100% 100%;display:-webkit-flex;display:flex;height:",[0,83],";position:absolute;right:",[0,-6],";top:",[0,60],";width:",[0,526],"}\n.",[1],"nav-guide-text{color:#fff;font-family:PingFangSC-Regular;font-size:",[0,24],";font-weight:400;letter-spacing:0;line-height:",[0,24],";margin-left:",[0,24],";margin-top:",[0,12],"}\n.",[1],"nav-guide-close-wrap{height:",[0,42],";position:absolute;right:",[0,14],";top:",[0,28],";width:",[0,42],"}\n.",[1],"nav-guide-close{background-image:url(\x22https://p0.meituan.net/travelcube/f795fa578ca8331666524b4f8f6a81e5591.png\x22);height:",[0,22],";margin:",[0,10],";width:",[0,22],"}\n.",[1],"nav-guide-close,.",[1],"nav-menu-triangle{background-position:0 0;background-repeat:no-repeat;background-size:100% 100%}\n.",[1],"nav-menu-triangle{background-image:url(\x22https://p0.meituan.net/travelcube/0c66863095593ab115e16fc579647b42550.png\x22);height:",[0,11],";position:absolute;right:",[0,12],";top:",[0,-11],";width:",[0,30],"}\n.",[1],"nav-menu-item-mmp{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;height:",[0,88],";position:relative;width:",[0,232],"}\n.",[1],"nav-menu-divider-mmp{background-color:#e5e5e5;height:",[0,1],";width:",[0,232],"}\n.",[1],"nav-item-icon{background-position:0 0;background-repeat:no-repeat;background-size:100% 100%;height:",[0,32],";width:",[0,32],"}\n.",[1],"nav-icon-edit{background-image:url(\x22https://p1.meituan.net/travelcube/9f28de67af2e31c68eb87aa6e02b2b5a903.png\x22)}\n.",[1],"nav-icon-push{background-image:url(\x22https://p0.meituan.net/travelcube/67fe3d4ea745fde871de13add31597d21641.png\x22)}\n.",[1],"nav-item-name{color:#191919;font-family:PingFangSC-Regular;font-size:",[0,28],";font-weight:400;letter-spacing:0;line-height:",[0,40],";margin-left:",[0,8],"}\n.",[1],"nav-push-guide{position:absolute;right:",[0,-6],";top:50%;-webkit-transform:translateY(-50%);transform:translateY(-50%)}\n.",[1],"reddot{background:#ff2d19;border-radius:",[0,6],";height:",[0,12],";width:",[0,12],"}\n.",[1],"book-shelf-btn-section{height:",[0,96],";position:relative;width:",[0,750],"}\n.",[1],"book-shelf-btn-box,.",[1],"book-shelf-btn-section{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;-webkit-justify-content:flex-start;justify-content:flex-start}\n.",[1],"book-shelf-btn-box{padding-left:",[0,30],"}\n.",[1],"book-shelf-btn-wx{color:rgba(0,0,0,.9);font-family:SFProDisplay-Medium,Roboto-Medium,PingFangSC-Medium,NotoSansHans-Medium;font-size:",[0,34],";font-weight:500;letter-spacing:0;margin-right:",[0,40],";text-align:center}\n.",[1],"book-history-btn-wx{color:#000;font-family:SFProDisplay-Regular,Roboto-Regular,PingFangSC-Regular,NotoSansHans-Regular;font-size:",[0,32],";font-weight:400;opacity:.7}\n.",[1],"nav-edit-area-wx{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;height:",[0,96],";-webkit-justify-content:flex-end;justify-content:flex-end;padding-right:",[0,30],";position:absolute;right:0;top:0}\n.",[1],"nav-edit-btn-wx{color:#000;font-family:SFProDisplay-Regular,Roboto-Regular,PingFangSC-Regular,NotoSansHans-Regular;font-size:",[0,28],";font-weight:400;opacity:.9}\n.",[1],"check-box-group{display:-webkit-flex;display:flex;-webkit-flex-flow:wrap;flex-flow:wrap;padding-bottom:",[0,24],"}\n.",[1],"bookshelf-item-container{box-sizing:border-box;-webkit-flex:0 0 33%;flex:0 0 33%;margin-bottom:",[0,37],";padding:0 ",[0,30],";width:",[0,192],"}\n.",[1],"container-nodata-background{background-image:url(\x22https://p1.meituan.net/travelcube/4cfe7f48635253a5a5049e7538987a0133004.png\x22)}\n.",[1],"book-img{height:",[0,256],";position:relative;width:100%}\n.",[1],"book-title{word-wrap:break-word;-webkit-box-orient:vertical;-webkit-line-clamp:2;color:#000;display:-webkit-box;font-family:SFProDisplay-Medium,Roboto-Medium,PingFangSC-Medium,NotoSansHans-Medium;font-size:",[0,28],";font-weight:500;margin-top:",[0,12],";opacity:.9;overflow:hidden;text-overflow:ellipsis;white-space:normal!important}\n.",[1],"book-sub-title{color:#000;font-family:SFProDisplay-Regular,Roboto-Regular,PingFangSC-Regular,NotoSansHans-Regular;font-size:",[0,24],";font-weight:400;opacity:.5}\n.",[1],"bookshelf-choose-book-container{background-color:rgba(0,0,0,.03);border:",[0,1]," solid rgba(0,0,0,.1);border-radius:",[0,12],";height:",[0,256],";margin:0 ",[0,30],";text-align:center;width:",[0,190],"}\n.",[1],"choose-book-icon{height:",[0,36],";margin:",[0,87]," auto 0;width:",[0,36],"}\n.",[1],"book-img-image{border-radius:",[0,18],";height:100%;width:100%}\n.",[1],"choose-book-text{color:#000;font-family:SFProDisplay-Regular,Roboto-Regular,PingFangSC-Regular,NotoSansHans-Regular;font-size:",[0,24],";font-weight:400;margin-top:",[0,18],";opacity:.5}\n.",[1],"bookshelf-booklist-item-checkbox{bottom:",[0,12],";height:",[0,36],";position:absolute;right:",[0,12],";width:",[0,36],"}\n.",[1],"bookshelf-booklist-item-checked{background:url(\x22https://p0.meituan.net/travelcube/12a150a5c25a41c169b7cb7d93052014882.png\x22);background-size:cover}\n.",[1],"bookshelf-booklist-item-unchecked{background:url(\x22https://p0.meituan.net/travelcube/bcd24321af74b0fb09729404547892551624.png\x22);background-size:cover}\n.",[1],"book-img-icon{height:",[0,34],";position:absolute;right:",[0,-2],";top:",[0,6],";width:",[0,62],"}\n.",[1],"bookshelf-booklist-unshelf{opacity:.4}\n.",[1],"text-unable{opacity:.35}\n.",[1],"book-shelf-choose-book{margin-top:",[0,35],";padding:",[0,11]," ",[0,24],"}\n.",[1],"book-shelf-choose-book,.",[1],"book-shelf-retry{background:#ffd100;border-radius:",[0,12],";color:rgba(0,0,0,.9);display:inline-block;font-family:SFProDisplay-Medium,Roboto-Medium,PingFangSC-Medium,NotoSansHans-Medium;font-size:",[0,26],";font-weight:500;text-align:center}\n.",[1],"book-shelf-retry{height:",[0,62],";line-height:",[0,62],";margin-top:",[0,60],";width:",[0,152],"}\n.",[1],"login-reminder{bottom:",[0,116],";height:",[0,70],";padding-bottom:env(safe-area-inset-bottom);position:fixed;width:100%;z-index:99}\n.",[1],"login-container{-webkit-align-items:center;align-items:center;background-color:rgba(0,0,0,.9);border-radius:",[0,16],";display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;height:",[0,72],";-webkit-justify-content:space-between;justify-content:space-between;margin:0 auto;width:",[0,702],"}\n.",[1],"login-text{color:#fff;font-family:PingFangSC-Regular;font-size:",[0,24],";font-weight:400;height:",[0,33],";letter-spacing:0;line-height:",[0,33],";margin-left:",[0,24],"}\n.",[1],"login-button{background-image:linear-gradient(90deg,#ffe74d,#ffd70f);border-radius:",[0,24],";border-radius:45px;color:rgba(0,0,0,.9);font-size:",[0,24],";font-weight:500;height:",[0,48],";line-height:",[0,48],";margin-right:",[0,24],";text-align:center;width:",[0,136],"}\n",],undefined,{path:"./pages/bookShelf/index.wxss"});__wxAppCode__['plugin-private://wx4550a456696a513a/pages/changeTaste/index.wxss'] = setCssToHead([".",[1],"nav-header{position:fixed;top:0;width:100%;z-index:900}\n.",[1],"taste-page-bg{background-color:#eee;background-image:url(\x22https://p0.meituan.net/travelcube/7387eed420660584314d1de8aee8f9a532956.png\x22);background-size:100% 100%;height:",[0,600],";position:fixed;top:0;width:",[0,750],";z-index:-1}\n.",[1],"nav-bar{-webkit-flex-direction:row;flex-direction:row;-webkit-justify-content:space-between;justify-content:space-between;position:relative}\n.",[1],"nav-bar,.",[1],"nav-bar-left{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex}\n.",[1],"nav-bar-left{height:100%;padding-left:16px;padding-right:16px}\n.",[1],"nav-back-img{height:",[0,48],";width:",[0,48],"}\n.",[1],"taste-top{height:",[0,374],";width:",[0,750],"}\n.",[1],"taste-main-title{font-size:",[0,60],";font-weight:700;opacity:.9}\n.",[1],"taste-main-title,.",[1],"taste-sub-title{color:#000;text-align:center;width:100%}\n.",[1],"taste-sub-title{font-size:",[0,28],";margin-top:",[0,6],";opacity:.5}\n.",[1],"taste-content{padding:0 ",[0,48],"}\n.",[1],"taste-cateTitle{color:rgba(0,0,0,.9);font-size:",[0,32],";font-weight:700;margin-top:",[0,40],"}\n.",[1],"taste-subCate-area{display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;-webkit-flex-wrap:wrap;flex-wrap:wrap;-webkit-justify-content:space-between;justify-content:space-between;margin-top:",[0,6],"}\n.",[1],"taste-subCate-item,.",[1],"taste-subCate-item-empty{border-radius:",[0,18],";font-size:",[0,28],";height:",[0,72],";line-height:",[0,72],";margin-top:",[0,18],";width:",[0,200],"}\n.",[1],"normal-item{background:#fff;border:",[0,2]," solid rgba(0,0,0,.07);color:rgba(0,0,0,.7);text-align:center}\n.",[1],"hightlight-item{background:rgba(255,150,0,.04);border:",[0,2]," solid #ffc300;color:rgba(0,0,0,.9);font-weight:700;text-align:center}\n.",[1],"blank-space{height:",[0,140],";width:",[0,600],"}\n.",[1],"blank-space,.",[1],"taste-bottom-bar{padding:",[0,30]," ",[0,48]," env(safe-area-inset-bottom)}\n.",[1],"taste-bottom-bar{background-color:#fff;bottom:0;display:-webkit-flex;display:flex;height:",[0,120],";-webkit-justify-content:space-between;justify-content:space-between;position:fixed;width:",[0,664],"}\n.",[1],"taste-bottom-clear-all{color:rgba(0,0,0,.9);font-size:",[0,30],";font-weight:700;line-height:",[0,90],"}\n.",[1],"taste-bottom-btn{background-image:linear-gradient(270deg,#ffe74d,#ffe74d);border-radius:",[0,45],";color:#222;font-size:",[0,30],";font-weight:500;height:",[0,90],";line-height:",[0,90],";text-align:center;width:",[0,468],"}\n.",[1],"middle-gap{margin-left:",[0,12],"}\n.",[1],"retry-button{background:#ffd100;border-radius:",[0,12],";color:rgba(0,0,0,.9);display:inline-block;font-family:SFProDisplay-Medium,Roboto-Medium,PingFangSC-Medium,NotoSansHans-Medium;font-size:",[0,26],";font-weight:400;height:",[0,62],";line-height:",[0,62],";margin-top:",[0,60],";text-align:center;width:",[0,152],"}\n",],undefined,{path:"./pages/changeTaste/index.wxss"});__wxAppCode__['plugin-private://wx4550a456696a513a/pages/index/index.wxss'] = setCssToHead([".",[1],"novel-index-tab-bar,.",[1],"tab-bar{background-color:#fff;border-top:",[0,1]," solid rgba(0,0,0,.1);bottom:0;display:-webkit-flex;display:flex;height:",[0,96],";padding-bottom:env(safe-area-inset-bottom);position:fixed;width:100%;z-index:10}\n.",[1],"tab-bar-bookshelf,.",[1],"tab-bar-bookstore{height:",[0,96],";line-height:",[0,96],";text-align:center;width:50%}\n.",[1],"tab-bar-icon{height:",[0,52],";margin:0 auto;width:",[0,52],"}\n.",[1],"tab-bar-icon\x3ewx-image{height:100%;width:100%}\n.",[1],"tab-bar-text{color:#222;font-family:SFProDisplay-Regular,Roboto-Regular,PingFangSC-Regular,NotoSansHans-Regular;font-size:",[0,20],";font-weight:400;line-height:",[0,28],";margin-top:",[0,8],";text-align:center}\n.",[1],"nav-header{background:#ffd100;position:fixed;width:100%;z-index:999}\n.",[1],"nav-bar{-webkit-flex-direction:row;flex-direction:row;position:relative}\n.",[1],"nav-bar,.",[1],"nav-bar-left{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex}\n.",[1],"nav-bar-left{height:100%;padding:0 ",[0,24],"}\n.",[1],"nav-bar-left-btn{border-left:",[0,4]," solid #fff;border-top:",[0,4]," solid #fff;height:",[0,18],";-webkit-transform:rotate(-45deg);transform:rotate(-45deg);width:",[0,18],"}\n.",[1],"nav-bar-title{-webkit-align-items:center;align-items:center;bottom:0;display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center;left:106px;position:absolute;right:106px;top:0}\n.",[1],"nav-bar-title-text-wx{font-family:SFProDisplay-Medium,Roboto-Medium,PingFangSC-Medium,NotoSansHans-Medium;font-size:",[0,34],";font-weight:500;letter-spacing:0;line-height:",[0,48],"}\n.",[1],"nav-bar-title-text-mmp,.",[1],"nav-bar-title-text-wx{color:#000;opacity:.9;overflow:hidden;text-align:center;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"nav-bar-title-text-mmp{font-family:MEITUANTYPE-REGULAR;font-size:",[0,36],";font-weight:400;line-height:",[0,50],"}\n.",[1],"top-background{background:#ffd100;height:",[0,300],";position:absolute;width:100%;z-index:0}\n.",[1],"top-background-filter{background-image:linear-gradient(180deg,rgba(255,209,0,0),#f5f5f5);height:",[0,220],";margin-top:",[0,86],";position:absolute;width:",[0,750],";z-index:1}\n.",[1],"store-nav-placeholder{background:#ffd100}\n.",[1],"store-container{background:#f5f5f5 100%;overflow-x:hidden;padding-bottom:calc(48px + env(safe-area-inset-bottom));position:absolute;width:100%;z-index:0}\n.",[1],"retry-button{background:#ffd100;border-radius:",[0,12],";color:rgba(0,0,0,.9);display:inline-block;font-family:SFProDisplay-Medium,Roboto-Medium,PingFangSC-Medium,NotoSansHans-Medium;font-size:",[0,26],";font-weight:400;height:",[0,62],";line-height:",[0,62],";margin-top:",[0,60],";text-align:center;width:",[0,152],"}\n.",[1],"module-title{line-height:",[0,44],"}\n.",[1],"module-title,.",[1],"recommend-title{color:#000;font-family:SFProDisplay-Medium,Roboto-Medium,PingFangSC-Medium,NotoSansHans-Medium;font-size:",[0,32],";font-weight:500;opacity:.9}\n.",[1],"recommend-title{height:",[0,44],";-webkit-justify-content:space-between;justify-content:space-between;padding:",[0,30]," ",[0,30]," ",[0,23],";width:",[0,644],"}\n.",[1],"recommend-list-frame,.",[1],"recommend-title{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row}\n.",[1],"recommend-list-frame{-webkit-justify-content:center;justify-content:center;padding-top:",[0,24],";position:relative;width:",[0,750],";z-index:1}\n.",[1],"recommend-list{background:#fff;border-radius:",[0,18],";width:",[0,704],"}\n.",[1],"recommend-book{margin:0 ",[0,30],";width:",[0,704],"}\n.",[1],"change-taste{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;height:",[0,44],";width:",[0,120],"}\n.",[1],"change-taste-title{color:#000;font-family:SFProDisplay-Regular,Roboto-Regular,PingFangSC-Regular,NotoSansHans-Regular;font-size:",[0,24],";font-weight:400;line-height:",[0,32],";opacity:.35}\n.",[1],"change-taste-icon{font-weight:300;height:",[0,24],";line-height:",[0,24],";width:",[0,24],"}\n.",[1],"recommend-request-state{color:#000;font-family:SFProDisplay-Regular,Roboto-Regular,PingFangSC-Regular,NotoSansHans-Regular;font-size:",[0,24],";font-weight:400;line-height:",[0,33],";opacity:.5;padding-bottom:",[0,30],";text-align:center;width:",[0,644],"}\n.",[1],"reading-banner-container{-webkit-align-items:center;align-items:center;bottom:",[0,117],";display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;height:",[0,134],";-webkit-justify-content:center;justify-content:center;padding-bottom:env(safe-area-inset-bottom);position:fixed;width:100%;z-index:2}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/index/index.wxss:1:390)",{path:"./pages/index/index.wxss"});__wxAppCode__['plugin-private://wx4550a456696a513a/pages/inform/index.wxss'] = setCssToHead([".",[1],"inform-wrap{padding:",[0,0]," ",[0,36]," ",[0,50],"}\n.",[1],"inform-title{color:rgba(0,0,0,.9);font-size:",[0,36],";font-weight:500;line-height:",[0,50],";margin-top:",[0,36],"}\n.",[1],"inform-content{color:rgba(0,0,0,.7);font-size:",[0,28],";line-height:",[0,40],";margin-top:",[0,10],";text-align:justify;white-space:pre-wrap}\n",],undefined,{path:"./pages/inform/index.wxss"});__wxAppCode__['plugin-private://wx4550a456696a513a/pages/reader/components/audio-listen/index.wxss'] = setCssToHead([],undefined,{path:"./pages/reader/components/audio-listen/index.wxss"});__wxAppCode__['plugin-private://wx4550a456696a513a/pages/reader/components/audio-volume/index.wxss'] = setCssToHead([],undefined,{path:"./pages/reader/components/audio-volume/index.wxss"});__wxAppCode__['plugin-private://wx4550a456696a513a/pages/reader/components/bottom-task-modal/index.wxss'] = setCssToHead([],undefined,{path:"./pages/reader/components/bottom-task-modal/index.wxss"});__wxAppCode__['plugin-private://wx4550a456696a513a/pages/reader/components/cover-book-comment/index.wxss'] = setCssToHead([],undefined,{path:"./pages/reader/components/cover-book-comment/index.wxss"});__wxAppCode__['plugin-private://wx4550a456696a513a/pages/reader/index.wxss'] = setCssToHead(["body{--trasition-color:color .4s ease-in}\n.",[1],"nav-bar-mmp{position:fixed;transition:background-color .5s ease-in;width:100%;z-index:99}\n.",[1],"nav-bar-fake{min-width:",[0,400],";position:fixed;right:0;z-index:100}\n.",[1],"nav-bar-bottom-normal{border-bottom:1px solid rgba(0,0,0,.1)}\n.",[1],"nav-bar-bottom-in-dark{border-bottom:1px solid hsla(0,0%,100%,.06)}\n.",[1],"nav-bar-area{display:-webkit-flex;display:flex;height:",[0,88],";-webkit-justify-content:space-between;justify-content:space-between;text-align:center;width:100%}\n.",[1],"nav-bar-area,.",[1],"relative-position{-webkit-align-items:center;align-items:center}\n.",[1],"relative-position{-webkit-justify-content:unset;justify-content:unset;position:relative}\n.",[1],"nav-capsule-area{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;height:",[0,88],";-webkit-justify-content:flex-end;justify-content:flex-end;width:calc(100% - ",[0,19],")}\n.",[1],"nav-capsule-area-wx{-webkit-align-items:flex-start;align-items:flex-start;height:",[0,78],";padding-right:0;padding-top:",[0,10],";width:calc(100% - ",[0,210],")}\n.",[1],"nav-tasks-wrap{height:100%;position:relative;width:100%}\n.",[1],"single-task-wrap{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;height:100%;-webkit-justify-content:flex-end;justify-content:flex-end;position:absolute;width:100%}\n.",[1],"nav-back-area{height:",[0,88],";position:absolute;width:",[0,100],";z-index:99}\n.",[1],"nav-icon-group{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex}\n.",[1],"exchange-book-btn{color:#000;font-family:PingFangSC-Regular;font-size:",[0,28],";font-weight:400;letter-spacing:",[0,-.14],";line-height:",[0,56],";margin-right:",[0,41],";white-space:nowrap}\n.",[1],"clean-button{-webkit-tap-highlight-color:transparent;background-color:initial;border:0;color:rgba(0,0,0,.9);font-size:",[0,20],";font-weight:400;line-height:",[0,28],";margin:0;overflow:hidden;padding:0;text-align:center;text-decoration:none}\n.",[1],"clean-button::after{border:0}\n.",[1],"bar-share-block,.",[1],"bar-shelf-block{color:rgba(0,0,0,.9);display:-webkit-flex;display:flex;font-size:",[0,28],";font-weight:400;height:",[0,48],";line-height:",[0,28],";margin-right:",[0,32],";text-align:center;width:",[0,48],"}\n.",[1],"bar-shelf-block{font-size:",[0,28],";height:",[0,28],";margin-right:",[0,32],";text-align:right;width:",[0,120],"}\n.",[1],"bar-share-img,.",[1],"bar-shelf-img{height:",[0,48],";width:",[0,48],"}\n.",[1],"join-shelf{font-size:",[0,28],";width:",[0,120],"}\n.",[1],"margin-left-24{margin-left:",[0,24],"}\n.",[1],"bar-text-in-dark{color:hsla(0,0%,100%,.7)}\n.",[1],"back-mini{height:",[0,24],";padding:",[0,48],";width:",[0,24],"}\n.",[1],"bar-title-text{width:",[0,600],"}\n.",[1],"bar-title-text,.",[1],"bar-title-text-short{color:rgba(0,0,0,.35);font-size:",[0,24],";margin-left:",[0,-30],";text-align:left}\n.",[1],"bar-title-text-short{width:",[0,418],"}\n.",[1],"head-icons{background:#fff;left:0;padding-bottom:",[0,16],";position:fixed;top:0;transition:background-color .5s ease-in;width:100%;z-index:99}\n.",[1],"head-bottom-in-dark{border-bottom:1px solid hsla(0,0%,100%,.06)}\n.",[1],"back-icon{height:",[0,52],";left:0;padding:",[0,10]," ",[0,12],";position:absolute;top:0;width:",[0,58],";z-index:9}\n.",[1],"back-img{padding:",[0,24]," ",[0,24]," ",[0,24]," ",[0,38],"}\n.",[1],"back-img,.",[1],"back-img-mini{height:",[0,42],";width:",[0,42],"}\n.",[1],"img-invert{-webkit-filter:invert(65%);filter:invert(65%)}\n.",[1],"title-text{font-size:",[0,30],";font-weight:700;position:relative;text-align:center;width:",[0,750],"}\n.",[1],"wx-nav-title{color:rgba(0,0,0,.5);font-size:",[0,28],";font-weight:400;margin-left:",[0,80],";text-align:left;width:",[0,480],"}\n.",[1],"wx-nav-title-short{width:",[0,246],"}\n.",[1],"reader-container{font-family:SFProDisplay-Regular,Roboto-Regular,PingFangSC-Regular,NotoSansHans-Regular;font-weight:400;height:100%;padding-top:",[0,88],";position:fixed;text-align:center;transition:background-color .5s ease-in;width:100%;z-index:3}\n.",[1],"cover-wrap{border:0;margin:0 ",[0,30]," ",[0,60],";padding-bottom:",[0,32],";position:relative;width:",[0,690],"}\n.",[1],"cover-wrap-fake{left:",[0,12],";padding-bottom:",[0,12],";top:0;width:",[0,666],"}\n.",[1],"cover-wrap-fake,.",[1],"cover-wrap-fake2{border:",[0,1]," solid rgba(0,0,0,.06);border-radius:",[0,4],";height:0;position:absolute;z-index:-1}\n.",[1],"cover-wrap-fake2{left:0;top:",[0,12],";width:",[0,690],"}\n.",[1],"cover-wrap-white{border:",[0,1]," solid hsla(0,0%,100%,.06)}\n.",[1],"cover-img{border-radius:",[0,12],";height:",[0,272],";margin-top:",[0,104],";width:",[0,204],"}\n.",[1],"cover-book-title{color:rgba(0,0,0,.9);font-size:",[0,40],";font-weight:500;line-height:",[0,56],";margin:",[0,24]," ",[0,40]," 0;text-align:center}\n.",[1],"cover-author-name,.",[1],"cover-book-title{transition:var(--trasition-color);width:",[0,610],"}\n.",[1],"cover-author-name{color:rgba(0,0,0,.7);font-size:",[0,24],";height:",[0,33],";line-height:",[0,33],";margin:",[0,6]," ",[0,40]," 0}\n.",[1],"cover-basic-info{display:-webkit-flex;display:flex;-webkit-justify-content:space-between;justify-content:space-between;margin-top:",[0,45],";padding:0 ",[0,100],"}\n.",[1],"basic-item{font-size:",[0,24],";text-align:center}\n.",[1],"cover-text-light{color:rgba(0,0,0,.5);height:",[0,33],";line-height:",[0,33],";padding-top:",[0,6],"}\n.",[1],"cover-text-light,.",[1],"cover-text-normal{font-size:",[0,24],";transition:var(--trasition-color)}\n.",[1],"cover-text-normal{color:rgba(0,0,0,.9);height:",[0,24],";line-height:",[0,24],"}\n.",[1],"cover-text-emphsis{color:rgba(0,0,0,.9);font-size:",[0,40],";font-weight:500;height:",[0,56],";line-height:",[0,56],";text-align:center;transition:var(--trasition-color)}\n.",[1],"cover-flex{-webkit-align-items:center;align-items:center;display:-webkit-inline-flex;display:inline-flex}\n.",[1],"cover-click-img{height:",[0,20],";margin-left:",[0,4],";width:",[0,20],"}\n.",[1],"thin-line{background:rgba(0,0,0,.1);height:",[0,1],";margin:",[0,32]," ",[0,48]," 0;width:",[0,594],"}\n.",[1],"thin-line-white{background:hsla(0,0%,100%,.06)}\n.",[1],"intro-inform{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-justify-content:space-between;justify-content:space-between}\n.",[1],"intro-emphsis{color:rgba(0,0,0,.9);display:inline-block;font-size:",[0,32],";font-weight:500;height:",[0,56],";line-height:",[0,56],";margin-left:",[0,48],";margin-top:",[0,32],";text-align:left;transition:var(--trasition-color);width:",[0,80],"}\n.",[1],"intro-content{color:rgba(0,0,0,.7);font-size:",[0,28],";line-height:",[0,45],";margin:",[0,24]," ",[0,48]," ",[0,0],";position:relative;text-align:justify;transition:var(--trasition-color);width:",[0,594],"}\n.",[1],"introduction-more{bottom:0;color:rgba(0,0,0,.4);font-family:SFProDisplay-Regular,Roboto-Regular,PingFangSC-Regular,NotoSansHans-Regular;font-size:",[0,28],";-webkit-justify-content:flex-end;justify-content:flex-end;line-height:",[0,45],";position:absolute;right:0;width:",[0,200],"}\n.",[1],"inform-block,.",[1],"introduction-more{display:-webkit-inline-flex;display:inline-flex}\n.",[1],"inform-block{-webkit-align-items:center;align-items:center;-webkit-justify-content:center;justify-content:center;margin-right:",[0,48],";margin-top:",[0,22],";width:",[0,110],"}\n.",[1],"inform-icon{height:",[0,24],";width:",[0,24],"}\n.",[1],"inform-text{color:rgba(0,0,0,.35);font-size:",[0,20],";font-weight:400;height:",[0,28],";line-height:",[0,28],";transition:var(--trasition-color)}\n.",[1],"canvas-wrap{height:100%;left:0;min-height:20px;min-width:20px;overflow:hidden;position:fixed;top:0;transition:background-color .5s ease-in;width:100%}\n.",[1],"scroll-wrap{height:100%}\n.",[1],"chapter-title{font-size:",[0,44],";font-weight:700;margin:0 ",[0,48]," ",[0,24],";text-align:left;transition:var(--trasition-color)}\n.",[1],"chapter-content,.",[1],"chapter-title{color:#000;line-height:2;width:",[0,654],"}\n.",[1],"chapter-content{margin:0 ",[0,48],";text-align:justify}\n.",[1],"chapter-paragraph{margin-bottom:",[0,12],";position:relative;text-align:justify;transition:var(--trasition-color);width:",[0,654],"}\n.",[1],"content-group{display:-webkit-flex;display:flex;height:",[0,224],";-webkit-justify-content:space-between;justify-content:space-between;padding:",[0,50]," ",[0,48]," 0;width:",[0,654],"}\n.",[1],"content-group-bottom{height:",[0,50],";height:calc(",[0,50]," + env(safe-area-inset-bottom))}\n.",[1],"content-item-btn{border:1px solid rgba(0,0,0,.1);border-radius:",[0,18],";color:rgba(0,0,0,.9)}\n.",[1],"content-item-btn,.",[1],"content-item-btn-white{font-size:",[0,28],";height:",[0,72],";line-height:",[0,72],";text-align:center;width:",[0,200],"}\n.",[1],"content-item-btn-white{border:1px solid hsla(0,0%,100%,.5);border-radius:",[0,18],";color:hsla(0,0%,100%,.5)}\n.",[1],"blur-btn{border:1px solid rgba(0,0,0,.1);color:rgba(0,0,0,.12)}\n.",[1],"blur-btn-white{border:1px solid hsla(0,0%,100%,.1);color:hsla(0,0%,100%,.12)}\n.",[1],"slider-toast-info{-webkit-align-items:center;align-items:center;background:#2e2e2e;border-radius:",[0,60],";bottom:",[0,250],";box-sizing:border-box;color:hsla(0,0%,100%,.7);display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;height:",[0,108],";left:",[0,182],";margin-bottom:env(safe-area-inset-bottom);padding:",[0,16]," 0;position:fixed;width:",[0,382],";z-index:7}\n.",[1],"toast-info-text{font-size:",[0,28],";height:",[0,36],";line-height:",[0,36],";text-align:center;width:",[0,262],"}\n.",[1],"text-ellipsis{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"newer-guide{background:rgba(0,0,0,.3);height:100%;position:fixed;width:100%;z-index:99}\n.",[1],"guide-info{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;height:100%;-webkit-justify-content:center;justify-content:center;left:50%;position:absolute;text-align:center;top:50%;-webkit-transform:translate(-50%,-50%);transform:translate(-50%,-50%);width:33%}\n.",[1],"guide-left-blank{left:0}\n.",[1],"guide-left-blank,.",[1],"guide-right-blank{height:100%;position:absolute;top:0;width:50%}\n.",[1],"guide-right-blank{left:50%}\n.",[1],"guide-text{color:#fff;font-size:",[0,32],";font-weight:500;height:",[0,50],";line-height:",[0,50],";position:absolute;text-align:center}\n.",[1],"guide-img{height:",[0,1334],";width:",[0,270],"}\n.",[1],"text-white-7{color:hsla(0,0%,100%,.7)}\n.",[1],"text-white-5{color:hsla(0,0%,100%,.5)}\n.",[1],"text-white-35{color:hsla(0,0%,100%,.35)}\n.",[1],"text-white-3{color:hsla(0,0%,100%,.3)}\n.",[1],"share-canvas{border:",[0,2]," solid #000;height:",[0,352],";left:",[0,-9000],";position:absolute;top:0;width:",[0,440],"}\n.",[1],"introduction-text{color:#000;font-family:SFProDisplay-Regular,Roboto-Regular,PingFangSC-Regular,NotoSansHans-Regular;font-size:",[0,30],";font-weight:400;line-height:",[0,42],";opacity:.9;text-align:justify}\n.",[1],"swipe-up-container{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;font-size:",[0,28],";-webkit-justify-content:center;justify-content:center;margin:",[0,80]," 0 ",[0,132],";width:100%}\n.",[1],"swipe-up-img{height:",[0,24],";margin-right:",[0,4],";width:",[0,24],"}\n.",[1],"swipe-guide-container{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;height:",[0,320],";-webkit-justify-content:center;justify-content:center;left:50%;margin-bottom:env(safe-area-inset-bottom);position:fixed;top:50%;-webkit-transform:translate(-50%,-50%);transform:translate(-50%,-50%);width:",[0,360],"}\n.",[1],"swipe-guide-container .",[1],"swipe-guide-text{opacity:1}\n.",[1],"swipe-guide-text{-webkit-animation:guideShowHide 3.4s linear;animation:guideShowHide 3.4s linear;-webkit-animation-fill-mode:both;animation-fill-mode:both;background-image:url(\x22https://p0.meituan.net/travelcube/5d4bef7da5e9b0544cd4faf03b58e40a35268.png\x22);background-position:50%;background-repeat:no-repeat;background-size:contain;height:",[0,94],";width:",[0,352],"}\n.",[1],"tuan-coin{background-image:url(\x22https://p0.meituan.net/travelcube/9c52587d63df950cd0e8e4ad3ab9a9e77434.png\x22);width:",[0,386],"}\n.",[1],"swipe-guide-hand{background-image:url(\x22https://p0.meituan.net/travelcube/0a8ce0ebb589e5e9083ad9ba994610c614174.png\x22);background-repeat:no-repeat;background-size:0;bottom:",[0,20],";display:none;height:",[0,140],";position:absolute;right:0;width:",[0,300],"}\n.",[1],"swipe-guide-hand.",[1],"show{-webkit-animation:stepAni 1.6s steps(22,start);animation:stepAni 1.6s steps(22,start);-webkit-animation-fill-mode:both;animation-fill-mode:both;-webkit-animation-iteration-count:2;animation-iteration-count:2;background-size:auto ",[0,140],";display:block;opacity:1}\n.",[1],"text-highlight-color{background-color:#ff0}\n.",[1],"publish-bottom-comment-tips-container{background:rgba(26,26,26,.9);border-radius:",[0,16],";left:50%;padding:",[0,24]," ",[0,36]," ",[0,29],";position:fixed;top:50%;-webkit-transform:translate(-50%,-50%);transform:translate(-50%,-50%);z-index:110}\n.",[1],"publish-bottom-comment-tips-container wx-text{color:#fff;font-family:SFProDisplay-Regular,Roboto-Regular,PingFangSC-Regular,NotoSansHans-Regular;font-size:",[0,28],";font-weight:400;text-align:center}\n@-webkit-keyframes guideShowHide{0%{opacity:0}\n4.7%{opacity:1}\n95.3%{opacity:1}\n100%{opacity:0}\n}@keyframes guideShowHide{0%{opacity:0}\n4.7%{opacity:1}\n95.3%{opacity:1}\n100%{opacity:0}\n}@-webkit-keyframes stepAni{0%{background-position:0 0;opacity:1}\n50%{background-position:100% 0;opacity:1}\n51%{background-position:100% 0;opacity:0}\n100%{background-position:100% 0;opacity:0}\n}@keyframes stepAni{0%{background-position:0 0;opacity:1}\n50%{background-position:100% 0;opacity:1}\n51%{background-position:100% 0;opacity:0}\n100%{background-position:100% 0;opacity:0}\n}.",[1],"selection-text-dialog{background-color:rgba(0,0,0,.8);border-radius:",[0,16],";display:-webkit-flex;display:flex;left:50%;padding:",[0,24]," ",[0,26],";position:fixed;-webkit-transform:translate(-50%,",[0,-130],");transform:translate(-50%,",[0,-130],");z-index:109}\n.",[1],"selection-btn{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;margin-right:",[0,8],";width:",[0,84],"}\n.",[1],"selection-btn:last-of-type{margin-right:0}\n.",[1],"selection-img{height:",[0,40],";width:",[0,40],"}\n.",[1],"selection-text{color:#fff;font-size:",[0,22],";height:",[0,22],";margin-top:",[0,4],"}\n.",[1],"selection-corner{background-image:url(https://p0.meituan.net/travelcube/a5bcb66a4f75f3e7025b154643d7bbfe560.png);background-repeat:no-repeat;background-size:100% 100%;height:",[0,12],";left:50%;position:absolute;top:100%;-webkit-transform:translate(-50%,0);transform:translate(-50%,0);width:",[0,32],"}\n.",[1],"selection-text-dialog.",[1],"bottom{-webkit-transform:translate(-50%,",[0,12],");transform:translate(-50%,",[0,12],")}\n.",[1],"selection-text-dialog.",[1],"bottom .",[1],"selection-corner{top:0;-webkit-transform:rotate(180deg);transform:rotate(180deg);-webkit-transform-origin:25% 0;transform-origin:25% 0}\n.",[1],"selection-text-dialog.",[1],"selection-black{background-color:#3e3e3e}\n.",[1],"selection-text-dialog.",[1],"selection-black .",[1],"selection-corner{background-image:url(https://p0.meituan.net/travelcube/3c7bb9fce952bba8336c9880dffc1fc0518.png)}\n.",[1],"paragraph-comment-back{-webkit-align-items:center;align-items:center;background-color:rgba(0,0,0,.7);bottom:0;display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center;left:0;position:fixed;right:0;top:0;z-index:100}\n.",[1],"paragraph-comment-guide{border-radius:",[0,36],";display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;overflow:hidden;position:relative;width:",[0,624],"}\n.",[1],"para-comment-img{border-top-left-radius:",[0,36],";border-top-right-radius:",[0,36],";height:",[0,406],";width:",[0,624],"}\n.",[1],"para-comment-close-btn{background-image:url(https://p0.meituan.net/travelcube/c9b7ee9dc97f1b96f4593b503944fef5966.png);background-position:50%;background-repeat:no-repeat;background-size:contain;height:",[0,44],";position:absolute;right:",[0,20],";top:",[0,20],";width:",[0,44],"}\n.",[1],"para-comment-content{-webkit-align-items:center;align-items:center;background-color:#fff;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;padding:",[0,40]," 0 ",[0,32],"}\n.",[1],"para-comment-text{font-family:PingFang SC;font-size:",[0,36],";font-weight:600;line-height:",[0,50],";text-align:center}\n.",[1],"para-comment-btn{-webkit-align-items:center;align-items:center;background-image:linear-gradient(98deg,#ffe733,#ffdd1a);border:0;border-radius:",[0,40],";color:rgba(0,0,0,.9);display:-webkit-flex;display:flex;font-size:",[0,30],";font-weight:500;height:",[0,80],";-webkit-justify-content:center;justify-content:center;margin-top:",[0,40],";position:relative;width:",[0,560],"}\n.",[1],"paragraph-toast{background-color:rgba(26,26,26,.9);border-radius:",[0,16],";color:hsla(0,0%,100%,.8);font-size:",[0,28],";left:50%;line-height:",[0,28],";padding:",[0,32]," ",[0,36],";position:fixed;top:",[0,120],";-webkit-transform:translateX(-50%);transform:translateX(-50%);z-index:19}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/reader/index.wxss:1:11335)",{path:"./pages/reader/index.wxss"});__wxAppCode__['plugin-private://wx4550a456696a513a/pages/welfareArea/components/base/index.wxss'] = setCssToHead([".",[1],"welfare-area-container{-webkit-align-items:center;align-items:center;background:#f2f2f2;background-image:url(\x22https://p1.meituan.net/travelcube/10cbf5987f7ed997d4b6125e2c1cb87075519.png\x22);background-position:top;background-repeat:no-repeat;background-size:",[0,750]," ",[0,800],";display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;-webkit-justify-content:flex-start;justify-content:flex-start;min-height:calc(100vh - ",[0,98],");min-height:calc(100vh - ",[0,98]," - env(safe-area-inset-bottom));position:relative;width:100%}\n.",[1],"nav-header{position:fixed;width:100%;z-index:500}\n.",[1],"nav-bar{-webkit-justify-content:center;justify-content:center;position:relative}\n.",[1],"nav-bar,.",[1],"nav-bar-btn{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex}\n.",[1],"nav-bar-btn{-webkit-flex-direction:row;flex-direction:row;height:100%;-webkit-justify-content:flex-start;justify-content:flex-start;left:0;padding-left:",[0,24],";position:absolute;top:0;width:",[0,48],"}\n.",[1],"nav-bar-btn-icon{height:",[0,48],";padding:0;width:",[0,48],"}\n.",[1],"nav-bar-title{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center}\n.",[1],"nav-bar-title-text{color:#000;font-family:SFProDisplay-Medium,Roboto-Medium,PingFangSC-Medium,NotoSansHans-Medium;font-size:",[0,38],";font-weight:500;line-height:",[0,52],";overflow:hidden;text-align:center;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"tab-bar{background:#fff;bottom:0;height:",[0,96],";-webkit-justify-content:space-around;justify-content:space-around;padding-bottom:",[0,68],";position:fixed;right:0;width:100%;z-index:999}\n.",[1],"tab-bar,.",[1],"tab-bar .",[1],"tab{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row}\n.",[1],"tab-bar .",[1],"tab{-webkit-flex:1;flex:1;height:100%;-webkit-justify-content:center;justify-content:center}\n.",[1],"tab-bar .",[1],"tab wx-image{height:",[0,52],";padding:0;width:",[0,52],"}\n.",[1],"modal-mask{background:rgba(0,0,0,.7);bottom:0;-webkit-flex-direction:row;flex-direction:row;-webkit-justify-content:center;justify-content:center;left:0;position:fixed;right:0;top:0;z-index:500}\n.",[1],"modal-mask,.",[1],"rule-modal-container{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex}\n.",[1],"rule-modal-container{background:#fff;background-image:url(\x22https://p1.meituan.net/travelcube/f032bc19a74dc8d116c436a7361b1e2239753.png\x22);background-position:top;background-repeat:no-repeat;background-size:",[0,654]," ",[0,354],";border-radius:",[0,36],";-webkit-flex-direction:column;flex-direction:column;height:",[0,880],";-webkit-justify-content:flex-start;justify-content:flex-start;position:relative;width:",[0,654],"}\n.",[1],"rule-title{color:#000;font-family:SFProDisplay-Medium,Roboto-Medium,PingFangSC-Medium,NotoSansHans-Medium;font-size:",[0,40],";font-weight:500;letter-spacing:0;line-height:",[0,56],";padding:",[0,40]," 0 ",[0,32],";text-align:center;vertical-align:middle}\n.",[1],"rule-modal-close{background-image:url(\x22https://p0.meituan.net/ingee/cf2ff581f00631ad95e81ff96b0f760e1028.png\x22);background-repeat:no-repeat;background-size:",[0,40]," ",[0,40],";height:",[0,40],";position:absolute;right:",[0,40],";top:",[0,40],";width:",[0,40],"}\n.",[1],"rule-box{-webkit-flex-direction:row;flex-direction:row;margin-left:",[0,26],";overflow-y:scroll;width:",[0,584],"}\n.",[1],"rule-box,.",[1],"rule-text-box{-webkit-align-items:flex-start;align-items:flex-start;display:-webkit-flex;display:flex;height:",[0,560],";-webkit-justify-content:flex-start;justify-content:flex-start}\n.",[1],"rule-text-box{-webkit-flex-direction:column;flex-direction:column;width:",[0,558],"}\n.",[1],"rule-text{color:#000;font-family:SFProDisplay-Regular,Roboto-Regular,PingFangSC-Regular,NotoSansHans-Regular;font-size:",[0,28],";font-weight:400;margin-bottom:",[0,40],";opacity:.7;text-align:justify;width:",[0,558],"}\n.",[1],"rule-text:nth-last-child(1){margin-bottom:0}\n.",[1],"rule-modal-btn{background-image:url(\x22https://p0.meituan.net/travelcube/255947f795db41aef6e42ff40d87346f38418.png@750w_80q\x22);background-repeat:no-repeat;background-size:",[0,558]," ",[0,96],";color:#fff;font-family:SFProDisplay-Semibold,Roboto-Medium,PingFangSC-Semibold,NotoSansHans-Medium;font-size:",[0,32],";font-weight:600;height:",[0,96],";line-height:",[0,96],";margin:",[0,56]," auto ",[0,40],";text-align:center;text-shadow:0 ",[0,4]," ",[0,12]," rgba(40,120,54,.24);vertical-align:middle;width:",[0,558],"}\n.",[1],"error-page{-webkit-align-items:center;align-items:center;background:#fff;bottom:0;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;-webkit-justify-content:center;justify-content:center;left:0;position:fixed;right:0;top:0;z-index:10}\n.",[1],"error-page .",[1],"title{color:#000;font-family:SFProDisplay-Medium,Roboto-Medium,PingFangSC-Medium,NotoSansHans-Medium;font-size:",[0,34],";font-weight:500;height:",[0,48],";line-height:",[0,48],";margin-bottom:",[0,12],";opacity:.9;white-space:nowrap}\n.",[1],"error-page .",[1],"sub-title{color:#000;font-size:",[0,26],";height:",[0,36],";line-height:",[0,36],";margin-bottom:",[0,40],";opacity:.5;white-space:nowrap}\n.",[1],"error-page .",[1],"retry-btn,.",[1],"error-page .",[1],"sub-title{font-family:SFProDisplay-Regular,Roboto-Regular,PingFangSC-Regular,NotoSansHans-Regular;font-weight:400}\n.",[1],"error-page .",[1],"retry-btn{background-image:linear-gradient(270deg,#ffd70f,#ffe74d);border-radius:",[0,34],";color:rgba(0,0,0,.9);font-size:",[0,28],";height:",[0,68],";line-height:",[0,68],";opacity:.9;text-align:center;width:",[0,182],"}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/welfareArea/components/base/index.wxss:1:1857)",{path:"./pages/welfareArea/components/base/index.wxss"});__wxAppCode__['plugin-private://wx4550a456696a513a/pages/welfareArea/components/signArea/index.wxss'] = setCssToHead([".",[1],"sign-container{-webkit-align-items:flex-start;align-items:flex-start;-webkit-flex-direction:column;flex-direction:column;position:relative}\n.",[1],"notice-banner,.",[1],"sign-container{display:-webkit-flex;display:flex;-webkit-justify-content:flex-start;justify-content:flex-start;width:",[0,750],"}\n.",[1],"notice-banner{-webkit-align-items:center;align-items:center;background-color:#fffad8;-webkit-flex-direction:row;flex-direction:row;height:",[0,56],";margin-bottom:",[0,17],"}\n.",[1],"notice-banner .",[1],"text-content{height:",[0,34],";margin-left:",[0,24],";overflow:hidden;position:relative;width:",[0,653],"}\n.",[1],"notice-banner .",[1],"text-content .",[1],"scroll-text{-webkit-animation:scroll-left 20s linear infinite;animation:scroll-left 20s linear infinite;color:#7a3100;font-family:PingFang SC;font-size:",[0,24],";font-weight:400;height:",[0,34],";line-height:",[0,34],";position:absolute;-webkit-transform:translateX(",[0,653],");transform:translateX(",[0,653],");white-space:nowrap}\n@-webkit-keyframes scroll-left{0%{-webkit-transform:translateX(",[0,653],");transform:translateX(",[0,653],")}\n100%{-webkit-transform:translateX(-100%);transform:translateX(-100%)}\n}@keyframes scroll-left{0%{-webkit-transform:translateX(",[0,653],");transform:translateX(",[0,653],")}\n100%{-webkit-transform:translateX(-100%);transform:translateX(-100%)}\n}.",[1],"notice-banner .",[1],"close-button-contianer{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;height:",[0,56],";-webkit-justify-content:flex-start;justify-content:flex-start;width:",[0,48],"}\n.",[1],"notice-banner .",[1],"close-button{height:",[0,24],";margin-left:",[0,24],";width:",[0,24],"}\n.",[1],"info-section{-webkit-align-items:flex-start;align-items:flex-start;-webkit-flex-direction:column;flex-direction:column}\n.",[1],"coin-box,.",[1],"info-section{display:-webkit-flex;display:flex;-webkit-justify-content:flex-start;justify-content:flex-start}\n.",[1],"coin-box{-webkit-align-items:center;align-items:center;border-radius:0 ",[0,56]," ",[0,56]," 0;-webkit-flex-direction:row;flex-direction:row;height:",[0,74],";line-height:",[0,74],";padding:",[0,18]," ",[0,24]," ",[0,18]," 0;position:relative}\n.",[1],"coin-box .",[1],"info-coin{margin-left:",[0,24],";margin-right:",[0,12],"}\n.",[1],"coin-box .",[1],"info-coin,.",[1],"coin-box .",[1],"info-coin .",[1],"info-coin-img{height:",[0,64],";width:",[0,64],"}\n.",[1],"coin-box .",[1],"info-amount{color:#480808;font-family:MEITUANDIGITALTYPE-SEMIBOLD;font-size:",[0,76],";font-weight:600;letter-spacing:0}\n.",[1],"withdraw-box{-webkit-align-items:center;align-items:center;background:hsla(0,0%,100%,.24);border:",[0,2]," solid hsla(0,0%,100%,.42);border-radius:",[0,25],";display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;height:",[0,40],";-webkit-justify-content:space-between;justify-content:space-between;margin-bottom:",[0,18],";margin-left:",[0,24],"}\n.",[1],"withdraw-box-no-login{background:#fff}\n.",[1],"withdraw-box .",[1],"money{color:#663737;font-family:SFProDisplay-Regular,Roboto-Regular,PingFangSC-Regular,NotoSansHans-Regular;font-size:",[0,24],";font-weight:400;letter-spacing:0;line-height:",[0,40],";padding:0 ",[0,24],";vertical-align:middle}\n.",[1],"withdraw-box .",[1],"withdraw-btn{-webkit-align-items:center;align-items:center;background:#fff;border-radius:",[0,25],";display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;height:",[0,40],";-webkit-justify-content:center;justify-content:center;width:",[0,132],"}\n.",[1],"withdraw-box .",[1],"wx-icon{display:block;height:",[0,24],";padding:0;width:",[0,26],"}\n.",[1],"withdraw-box .",[1],"btn-text{color:#07c160;font-family:SFProDisplay-Medium,Roboto-Medium,PingFangSC-Medium,NotoSansHans-Medium;font-size:",[0,22],";font-weight:500;letter-spacing:0;padding:0 ",[0,4]," 0 ",[0,6],";white-space:nowrap}\n.",[1],"withdraw-box .",[1],"arrow{display:block;height:",[0,14],";padding:0;width:",[0,8],"}\n.",[1],"sign-section{-webkit-align-items:flex-start;align-items:flex-start;background:#fff;border-radius:",[0,30],";-webkit-flex-direction:column;flex-direction:column;height:",[0,242],";margin:0 auto ",[0,24],";padding:0 ",[0,30],"}\n.",[1],"sign-section,.",[1],"sign-section .",[1],"tip-box{display:-webkit-flex;display:flex;-webkit-justify-content:flex-start;justify-content:flex-start;width:",[0,642],"}\n.",[1],"sign-section .",[1],"tip-box{-webkit-align-items:center;align-items:center;-webkit-flex-direction:row;flex-direction:row;height:",[0,44],";margin:",[0,34]," 0 ",[0,20],"}\n.",[1],"sign-section .",[1],"tip-box .",[1],"next-tip{color:#000;font-family:SFProDisplay-Medium,Roboto-Medium,PingFangSC-Medium,NotoSansHans-Medium;font-size:",[0,32],";font-weight:500;height:",[0,44],";line-height:",[0,44],";margin-right:",[0,12],";opacity:.9}\n.",[1],"sign-section .",[1],"tip-box .",[1],"next-tip-skeleton{background:#fafafa;border-radius:",[0,8],";height:",[0,44],";width:",[0,300],"}\n.",[1],"sign-section .",[1],"tip-box .",[1],"subscribe-container{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;-webkit-justify-content:center;justify-content:center;margin-left:auto}\n.",[1],"sign-section .",[1],"tip-box .",[1],"subscribe-text{color:#000;font-family:PingFangSC-Regular;font-size:",[0,24],";font-weight:400;letter-spacing:0;line-height:",[0,34],";margin-left:auto;opacity:.5}\n.",[1],"sign-section .",[1],"tip-box .",[1],"subscribe-button-container{background-color:#e5e5e5;border-radius:",[0,16],";height:",[0,32],";margin-left:",[0,12],";position:relative;transition:background-color .2s;width:",[0,60],"}\n.",[1],"sign-section .",[1],"tip-box .",[1],"subscribe-button-ball{background-color:#fff;border-radius:",[0,14],";box-shadow:0 ",[0,2]," ",[0,10]," 0 rgba(0,0,0,.07);height:",[0,24],";left:",[0,4],";position:absolute;top:50%;-webkit-transform:translate(0,-50%);transform:translate(0,-50%);transition:left .2s;width:",[0,24],"}\n.",[1],"sign-section .",[1],"tip-box .",[1],"sign-info{background:#ffebeb;border-radius:",[0,18]," ",[0,18]," ",[0,18]," ",[0,2],";color:#ff2424;font-family:SFProDisplay-Medium,Roboto-Medium,PingFangSC-Medium,NotoSansHans-Medium;font-size:",[0,22],";font-weight:500;height:",[0,36],";line-height:",[0,36],";padding:0 ",[0,16],"}\n.",[1],"sign-section .",[1],"award-list{-webkit-align-items:flex-start;align-items:flex-start;-webkit-flex-direction:row;flex-direction:row;width:100%}\n.",[1],"sign-section .",[1],"award-list,.",[1],"sign-section .",[1],"sign-award{display:-webkit-flex;display:flex;height:",[0,114],";-webkit-justify-content:space-between;justify-content:space-between}\n.",[1],"sign-section .",[1],"sign-award{-webkit-align-items:center;align-items:center;background-image:linear-gradient(-19deg,#ff1e4a 7%,#ff6789);border-radius:",[0,18],";-webkit-flex-direction:column;flex-direction:column;position:relative;width:",[0,80],"}\n.",[1],"sign-section .",[1],"sign-award-skeleton{background:#fafafa;border-radius:",[0,8],";height:",[0,114],";width:",[0,80],"}\n.",[1],"sign-section .",[1],"sign-award .",[1],"bubble{-webkit-align-items:center;align-items:center;bottom:",[0,106],";display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;height:",[0,30],";-webkit-justify-content:center;justify-content:center;left:0;position:absolute;width:",[0,90],"}\n.",[1],"sign-section .",[1],"sign-award .",[1],"bubble-img{height:",[0,30],";padding:0}\n.",[1],"sign-section .",[1],"sign-coin-signed{background-image:url(\x22https://p0.meituan.net/travelcube/4c05cfacd3cf07586d08edc8831a01b45939.png\x22)}\n.",[1],"sign-section .",[1],"sign-coin,.",[1],"sign-section .",[1],"sign-coin-signed{background-repeat:no-repeat;background-size:",[0,44]," ",[0,44],";height:",[0,44],";margin:",[0,18]," 0 ",[0,14],";width:",[0,44],"}\n.",[1],"sign-section .",[1],"sign-coin{background-image:url(\x22https://p0.meituan.net/ingee/1dc1783430a0bf7db1e815d2520530405349.png\x22);color:#d37245;font-family:MEITUANDIGITALTYPE-SEMIBOLD;font-size:",[0,21],";font-weight:600;letter-spacing:0;line-height:",[0,44],";text-align:center;vertical-align:middle}\n.",[1],"sign-section .",[1],"sign-coin-big{background-size:",[0,56]," ",[0,56],";font-size:",[0,26],";height:",[0,56],";line-height:",[0,56],";margin:",[0,12]," 0 ",[0,8],";width:",[0,56],"}\n.",[1],"sign-section .",[1],"award-text-signed{color:#744028;font-family:SFProDisplay-Regular,Roboto-Regular,PingFangSC-Regular,NotoSansHans-Regular;font-weight:400;opacity:.8}\n.",[1],"sign-section .",[1],"award-text,.",[1],"sign-section .",[1],"award-text-signed{font-size:",[0,22],";line-height:",[0,30],";margin-bottom:",[0,8],";text-align:center;white-space:nowrap}\n.",[1],"sign-section .",[1],"award-text{color:#fff;font-family:SFProDisplay-Medium,Roboto-Medium,PingFangSC-Medium,NotoSansHans-Medium;font-weight:500}\n.",[1],"coin-bag{height:",[0,196],";position:absolute;right:",[0,59],";top:",[0,-6],";width:",[0,260],";z-index:10}\n.",[1],"side-btn{background-image:url(\x22https://p1.meituan.net/travelcube/d0b68f0754f8f4fca9b541a76e1a867a4194.png\x22);background-position:100%;background-repeat:no-repeat;background-size:",[0,70]," ",[0,54],";color:#480808;font-family:SFProDisplay-Medium,Roboto-Medium,PingFangSC-Medium,NotoSansHans-Medium;font-size:",[0,20],";font-weight:500;height:",[0,54],";letter-spacing:0;line-height:",[0,54],";padding-left:",[0,14],";position:absolute;right:0;top:",[0,28],";vertical-align:middle;width:",[0,60],"}\n.",[1],"sign-area-mask{background:hsla(0,0%,7%,.7);bottom:0;-webkit-justify-content:center;justify-content:center;left:0;position:fixed;right:0;top:0;z-index:150}\n.",[1],"sign-area-mask,.",[1],"sign-modal-container{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column}\n.",[1],"sign-modal-container{-webkit-justify-content:flex-start;justify-content:flex-start;left:",[0,61],";position:absolute;top:",[0,230],";width:",[0,628],";z-index:160}\n.",[1],"sign-modal-container .",[1],"close-button{background-image:url(\x22https://p0.meituan.net/travelcube/49db6b3908fce3425e0d1bad5d635bc73322.png\x22);background-size:100% 100%;height:",[0,48],";margin-left:auto;margin-right:0;width:",[0,48],"}\n.",[1],"sign-modal-container .",[1],"modal-title{color:#ffdca4;font-family:PingFangSC-Medium;font-size:",[0,40],";font-weight:500;height:",[0,38],";letter-spacing:0;line-height:",[0,38],";margin-top:",[0,24],";text-align:center}\n.",[1],"sign-modal-container .",[1],"subscribe-card{-webkit-align-items:center;align-items:center;background-color:#fff;background-image:url(\x22https://p0.meituan.net/travelcube/99972e3ab6af77575fc6ba3e9b577f2a57388.png\x22);background-size:100% 100%;border-radius:",[0,36],";display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;height:",[0,349],";-webkit-justify-content:flex-start;justify-content:flex-start;margin-top:",[0,52],";width:",[0,628],"}\n.",[1],"sign-modal-container .",[1],"subscribe-card .",[1],"content{color:#7a3100;font-family:PingFangSC-Regular;font-size:",[0,28],";font-weight:400;height:",[0,28],";line-height:",[0,28],";margin-top:",[0,52],"}\n.",[1],"sign-modal-container .",[1],"subscribe-card .",[1],"image{background-image:url(\x22https://p0.meituan.net/travelcube/04a8e0bbe177b18dc78b98b8c8d2638b29923.png\x22);background-size:100% 100%;height:",[0,193],";margin-top:",[0,32],";width:",[0,500],"}\n.",[1],"sign-modal-container .",[1],"subscribe-button{background-image:linear-gradient(270deg,#ffe74d,#ffe74d);border-radius:",[0,40],";color:rgba(0,0,0,.9);font-family:PingFangSC-Medium;font-size:",[0,30],";font-weight:500;height:",[0,80],";line-height:",[0,80],";margin-top:",[0,52],";text-align:center;width:",[0,372],"}\n.",[1],"sign-modal-container .",[1],"give-up-button{color:#fff;font-family:PingFangSC-Medium;font-size:",[0,28],";font-weight:500;height:",[0,30],";line-height:",[0,30],";margin-top:",[0,36],";opacity:.6;text-align:center}\n.",[1],"sign-modal-container .",[1],"recommend-card{-webkit-align-items:center;align-items:center;background-color:#fff;background-image:url(\x22https://p0.meituan.net/travelcube/07972214090f9431a5d410c59e5370b956236.png\x22);background-size:100% 100%;border-radius:",[0,36],";display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;height:",[0,502],";-webkit-justify-content:flex-start;justify-content:flex-start;margin-top:",[0,52],";width:",[0,624],"}\n.",[1],"sign-modal-container .",[1],"recommend-card .",[1],"modal-title{color:#000;font-family:PingFangSC-Medium;font-size:",[0,36],";font-weight:500;height:",[0,36],";letter-spacing:0;line-height:",[0,36],";margin-top:",[0,48],";opacity:.9;text-align:center}\n.",[1],"sign-modal-container .",[1],"recommend-card .",[1],"book-area{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;-webkit-justify-content:space-between;justify-content:space-between;margin-top:",[0,40],";width:",[0,568],"}\n.",[1],"sign-modal-container .",[1],"recommend-card .",[1],"book-item{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;-webkit-justify-content:flex-start;justify-content:flex-start;position:relative;width:",[0,134],"}\n.",[1],"sign-modal-container .",[1],"recommend-card .",[1],"book-cover{border-radius:",[0,6],";height:",[0,179],";width:",[0,134],"}\n.",[1],"sign-modal-container .",[1],"recommend-card .",[1],"red-packet{background-image:url(\x22https://p0.meituan.net/travelcube/e3a0df7eb8de51e8ac57c7385920a4963717.png\x22);background-size:100% 100%;height:",[0,52],";position:absolute;right:",[0,-5],";top:",[0,132],";width:",[0,46],"}\n.",[1],"sign-modal-container .",[1],"recommend-card .",[1],"book-title{-webkit-line-clamp:2;-webkit-box-orient:vertical;color:#000;display:-webkit-box;font-family:PingFangSC-Regular;font-size:",[0,24],";font-weight:400;height:",[0,70],";letter-spacing:0;line-height:",[0,34],";margin-top:",[0,16],";opacity:.9;overflow:hidden;text-align:center;text-overflow:ellipsis;width:",[0,134],"}\n.",[1],"sign-modal-container .",[1],"recommend-card .",[1],"jump-button{background-image:linear-gradient(270deg,#ffe74d,#ffe74d);border-radius:",[0,24],";color:rgba(0,0,0,.9);font-family:PingFangSC-Medium;font-size:",[0,24],";font-weight:500;height:",[0,48],";line-height:",[0,48],";margin-top:",[0,19],";text-align:center;width:",[0,112],"}\n.",[1],"coin-bubble{background-image:url(\x22https://p1.meituan.net/travelcube/0e29af8fe7892232ad29fb6990dfb9ef8019.png\x22);background-size:",[0,48]," ",[0,48],";height:",[0,48],";opacity:0;position:absolute;right:",[0,160],";top:",[0,30],";width:",[0,48],"}\n.",[1],"flying-animation{-webkit-animation:flying 1.17s ease-in-out;animation:flying 1.17s ease-in-out}\n@-webkit-keyframes flying{0%{opacity:0}\n5%{opacity:1}\n11%{opacity:1;-webkit-transform:translateX(",[0,-10],") translateY(",[0,-24],");transform:translateX(",[0,-10],") translateY(",[0,-24],")}\n17%{-webkit-transform:translateX(",[0,-20],") translateY(",[0,-37],");transform:translateX(",[0,-20],") translateY(",[0,-37],")}\n24%{-webkit-transform:translateX(",[0,-30],") translateY(",[0,-52],");transform:translateX(",[0,-30],") translateY(",[0,-52],")}\n30%{-webkit-transform:translateX(",[0,-50],") translateY(",[0,-65],");transform:translateX(",[0,-50],") translateY(",[0,-65],")}\n36%{-webkit-transform:translateX(",[0,-100],") translateY(",[0,-78],");transform:translateX(",[0,-100],") translateY(",[0,-78],")}\n43%{-webkit-transform:translateX(",[0,-150],") translateY(",[0,-94],");transform:translateX(",[0,-150],") translateY(",[0,-94],")}\n49%{-webkit-transform:translateX(",[0,-200],") translateY(",[0,-107],");transform:translateX(",[0,-200],") translateY(",[0,-107],")}\n55%{-webkit-transform:translateX(",[0,-250],") translateY(",[0,-120],");transform:translateX(",[0,-250],") translateY(",[0,-120],")}\n61%{-webkit-transform:translateX(",[0,-300],") translateY(",[0,-133],");transform:translateX(",[0,-300],") translateY(",[0,-133],")}\n67%{-webkit-transform:translateX(",[0,-350],") translateY(",[0,-146],");transform:translateX(",[0,-350],") translateY(",[0,-146],")}\n75%{-webkit-transform:translateX(",[0,-400],") translateY(",[0,-164],");transform:translateX(",[0,-400],") translateY(",[0,-164],")}\n81%{-webkit-transform:translateX(",[0,-415],") translateY(",[0,-177],");transform:translateX(",[0,-415],") translateY(",[0,-177],")}\n85%{-webkit-transform:translateX(",[0,-425],") translateY(",[0,-186],");transform:translateX(",[0,-425],") translateY(",[0,-186],")}\n90%{-webkit-transform:translateX(",[0,-435],") translateY(",[0,-197],");transform:translateX(",[0,-435],") translateY(",[0,-197],")}\n92%{-webkit-transform:translateX(",[0,-437],") translateY(",[0,-201],");transform:translateX(",[0,-437],") translateY(",[0,-201],")}\n95%{opacity:.8;-webkit-transform:translateX(",[0,-439],") translateY(",[0,-208],");transform:translateX(",[0,-439],") translateY(",[0,-208],")}\n100%{opacity:0;-webkit-transform:translateX(",[0,-440],") translateY(",[0,-219],");transform:translateX(",[0,-440],") translateY(",[0,-219],")}\n}@keyframes flying{0%{opacity:0}\n5%{opacity:1}\n11%{opacity:1;-webkit-transform:translateX(",[0,-10],") translateY(",[0,-24],");transform:translateX(",[0,-10],") translateY(",[0,-24],")}\n17%{-webkit-transform:translateX(",[0,-20],") translateY(",[0,-37],");transform:translateX(",[0,-20],") translateY(",[0,-37],")}\n24%{-webkit-transform:translateX(",[0,-30],") translateY(",[0,-52],");transform:translateX(",[0,-30],") translateY(",[0,-52],")}\n30%{-webkit-transform:translateX(",[0,-50],") translateY(",[0,-65],");transform:translateX(",[0,-50],") translateY(",[0,-65],")}\n36%{-webkit-transform:translateX(",[0,-100],") translateY(",[0,-78],");transform:translateX(",[0,-100],") translateY(",[0,-78],")}\n43%{-webkit-transform:translateX(",[0,-150],") translateY(",[0,-94],");transform:translateX(",[0,-150],") translateY(",[0,-94],")}\n49%{-webkit-transform:translateX(",[0,-200],") translateY(",[0,-107],");transform:translateX(",[0,-200],") translateY(",[0,-107],")}\n55%{-webkit-transform:translateX(",[0,-250],") translateY(",[0,-120],");transform:translateX(",[0,-250],") translateY(",[0,-120],")}\n61%{-webkit-transform:translateX(",[0,-300],") translateY(",[0,-133],");transform:translateX(",[0,-300],") translateY(",[0,-133],")}\n67%{-webkit-transform:translateX(",[0,-350],") translateY(",[0,-146],");transform:translateX(",[0,-350],") translateY(",[0,-146],")}\n75%{-webkit-transform:translateX(",[0,-400],") translateY(",[0,-164],");transform:translateX(",[0,-400],") translateY(",[0,-164],")}\n81%{-webkit-transform:translateX(",[0,-415],") translateY(",[0,-177],");transform:translateX(",[0,-415],") translateY(",[0,-177],")}\n85%{-webkit-transform:translateX(",[0,-425],") translateY(",[0,-186],");transform:translateX(",[0,-425],") translateY(",[0,-186],")}\n90%{-webkit-transform:translateX(",[0,-435],") translateY(",[0,-197],");transform:translateX(",[0,-435],") translateY(",[0,-197],")}\n92%{-webkit-transform:translateX(",[0,-437],") translateY(",[0,-201],");transform:translateX(",[0,-437],") translateY(",[0,-201],")}\n95%{opacity:.8;-webkit-transform:translateX(",[0,-439],") translateY(",[0,-208],");transform:translateX(",[0,-439],") translateY(",[0,-208],")}\n100%{opacity:0;-webkit-transform:translateX(",[0,-440],") translateY(",[0,-219],");transform:translateX(",[0,-440],") translateY(",[0,-219],")}\n}.",[1],"error-section{-webkit-align-items:center;align-items:center;background:#fff;border-radius:",[0,32],";display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;height:100%;-webkit-justify-content:center;justify-content:center;margin:0 auto;width:100%}\n.",[1],"error-section .",[1],"title{color:#000;font-family:SFProDisplay-Medium,Roboto-Medium,PingFangSC-Medium,NotoSansHans-Medium;font-size:",[0,34],";font-weight:500;height:",[0,48],";line-height:",[0,48],";margin-bottom:",[0,40],";opacity:.9;white-space:nowrap}\n.",[1],"error-section .",[1],"retry-btn{background-image:linear-gradient(270deg,#ffd70f,#ffe74d);border-radius:",[0,34],";color:rgba(0,0,0,.9);font-family:SFProDisplay-Regular,Roboto-Regular,PingFangSC-Regular,NotoSansHans-Regular;font-size:",[0,28],";font-weight:400;height:",[0,68],";line-height:",[0,68],";opacity:.9;text-align:center;width:",[0,182],"}\n.",[1],"subscribe-modal-container{-webkit-align-items:center;align-items:center;background:#fff;border-radius:",[0,36],";display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;-webkit-justify-content:flex-start;justify-content:flex-start;position:relative;width:",[0,624],";z-index:160}\n.",[1],"subscribe-modal-container .",[1],"notification-image-mt{background-image:url(\x22https://p0.meituan.net/travelcube/a4ff08b6c60ce08efaef67e319ca971615671.png\x22);background-size:100% 100%;height:",[0,284],";margin-bottom:",[0,7],";width:",[0,624],"}\n.",[1],"subscribe-modal-container .",[1],"notification-image-yx{background-image:url(\x22https://p0.meituan.net/travelcube/764ff3eb0f926818b9f2ddb7ec21f07c21527.png\x22);background-size:100% 100%;height:",[0,304],";margin-bottom:",[0,7],";width:",[0,624],"}\n.",[1],"subscribe-modal-container .",[1],"modal-title{color:#000;font-family:PingFangSC-Medium;font-size:",[0,36],";font-weight:500;height:",[0,50],";line-height:",[0,50],";margin-top:",[0,41],";opacity:.9}\n.",[1],"subscribe-modal-container .",[1],"modal-sub-title{color:#000;font-family:PingFangSC-Regular;font-size:",[0,28],";font-weight:400;height:",[0,40],";letter-spacing:0;line-height:",[0,40],";margin-top:",[0,21],";opacity:.9}\n.",[1],"subscribe-modal-container .",[1],"button{background-image:url(\x22https://p0.meituan.net/travelcube/255947f795db41aef6e42ff40d87346f38418.png@750w_80q\x22);background-repeat:no-repeat;background-size:100% 100%;border-radius:",[0,48],";color:#fff;font-family:PingFangSC-Semibold;font-size:",[0,32],";font-weight:600;height:",[0,96],";line-height:",[0,96],";margin-bottom:",[0,32],";margin-top:",[0,44],";text-align:center;text-shadow:0 4px 12px rgba(40,120,54,.24);width:",[0,560],"}\n.",[1],"subscribe-modal-container .",[1],"close-button{background-image:url(\x22https://p1.meituan.net/travelcube/a41b8276573c5e884935b65e79be4cbe333.png\x22);background-size:100% 100%;height:",[0,48],";position:absolute;right:",[0,12],";top:",[0,12],";width:",[0,48],"}\n",],undefined,{path:"./pages/welfareArea/components/signArea/index.wxss"});__wxAppCode__['plugin-private://wx4550a456696a513a/pages/welfareArea/components/taskArea/index.wxss'] = setCssToHead([".",[1],"task-list-container{-webkit-align-items:flex-start;align-items:flex-start;background:#fff;border:",[0,4]," solid #fff;border-radius:",[0,32],";display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;-webkit-justify-content:flex-start;justify-content:flex-start;margin:0 ",[0,24]," ",[0,24],";width:",[0,694],"}\n.",[1],"task-list-container-bg{background-image:linear-gradient(161deg,hsla(22,65%,93%,.9),hsla(0,0%,100%,0) 48%),linear-gradient(194deg,rgba(236,226,252,.7),hsla(0,0%,100%,0) 43%)}\n.",[1],"task-section-title{color:#000;font-family:SFProDisplay-Medium,Roboto-Medium,PingFangSC-Medium,NotoSansHans-Medium;font-size:",[0,32],";font-weight:500;height:",[0,44],";line-height:",[0,44],";margin-left:",[0,30],";margin-top:",[0,30],";min-width:",[0,128],";opacity:.9;white-space:nowrap}\n.",[1],"task-container{-webkit-align-items:flex-start;align-items:flex-start;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;-webkit-justify-content:flex-start;justify-content:flex-start;min-height:",[0,84],";padding:",[0,36]," ",[0,26],";width:",[0,642],"}\n.",[1],"task-info{height:",[0,84],";-webkit-justify-content:space-between;justify-content:space-between;width:",[0,642],"}\n.",[1],"task-info,.",[1],"task-info-l{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row}\n.",[1],"task-info-l{-webkit-justify-content:flex-start;justify-content:flex-start}\n.",[1],"task-icon{height:",[0,84],";margin-right:",[0,20],";width:",[0,84],"}\n.",[1],"task-icon-img{height:",[0,84],";padding:0;width:",[0,84],"}\n.",[1],"title-section{-webkit-align-items:flex-start;align-items:flex-start;-webkit-flex-direction:column;flex-direction:column}\n.",[1],"title-section,.",[1],"title-section .",[1],"title-box{display:-webkit-flex;display:flex;-webkit-justify-content:flex-start;justify-content:flex-start}\n.",[1],"title-section .",[1],"title-box{-webkit-align-items:center;align-items:center;-webkit-flex-direction:row;flex-direction:row;height:",[0,40],";max-width:",[0,406],";padding:",[0,4]," 0 ",[0,2],"}\n.",[1],"title-section .",[1],"title{-webkit-line-clamp:1;-webkit-box-orient:vertical;color:#000;display:-webkit-box;font-family:SFProDisplay-Medium,Roboto-Medium,PingFangSC-Medium,NotoSansHans-Medium;font-size:",[0,28],";font-weight:500;height:",[0,40],";line-height:",[0,40],";opacity:.9;overflow:hidden;text-overflow:ellipsis}\n.",[1],"title-section .",[1],"title-skeleton{background:#fafafa;border-radius:",[0,4],";height:",[0,28],";margin:",[0,10]," 0 ",[0,13],";width:",[0,300],"}\n.",[1],"title-section .",[1],"sub-title-skeleton{background:#fafafa;border-radius:",[0,4],";height:",[0,24],";width:",[0,300],"}\n.",[1],"title-section .",[1],"sub-title{-webkit-line-clamp:1;-webkit-box-orient:vertical;color:#000;display:-webkit-box;font-family:SFProDisplay-Regular,Roboto-Regular,PingFangSC-Regular,NotoSansHans-Regular;font-size:",[0,24],";font-weight:400;height:",[0,34],";line-height:",[0,34],";max-width:",[0,406],";opacity:.4;overflow:hidden;text-overflow:ellipsis}\n.",[1],"title-section .",[1],"coin-icon{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;height:",[0,28],";-webkit-justify-content:center;justify-content:center;padding:0 ",[0,5]," 0 ",[0,10],";width:",[0,30],"}\n.",[1],"title-section .",[1],"coin-img{height:",[0,28],";padding:0;width:",[0,28],"}\n.",[1],"title-section .",[1],"task-award{color:#ff3c47;font-family:MEITUANDIGITALTYPE-MEDIUM;font-size:",[0,30],";font-weight:500;height:",[0,36],";line-height:",[0,36],"}\n.",[1],"task-btn{background:#fc3b3b;background-image:linear-gradient(180deg,rgba(255,200,242,.32),rgba(255,28,48,0) 32%,rgba(255,28,48,0) 68%,rgba(255,200,242,.32));border-radius:",[0,30],";color:#fff;font-family:SFProDisplay-Medium,Roboto-Medium,PingFangSC-Medium,NotoSansHans-Medium;font-size:",[0,24],";font-weight:500;height:",[0,56],";line-height:",[0,56],";margin:0;text-align:center;vertical-align:middle;width:",[0,132],"}\n.",[1],"task-btn.",[1],"active{background:#ffedbf;background-image:linear-gradient(180deg,rgba(255,235,172,.42),rgba(255,211,93,0) 32% rgba(255,211,93,0) 68% rgba(255,235,172,.42) 100%);color:#744028}\n.",[1],"task-btn.",[1],"finish{background-image:linear-gradient(180deg,#f2f2f2,#f2f2f2);background:#f2f2f2;color:#aaa}\n.",[1],"task-process-scroll-view{height:",[0,114],";margin:",[0,40]," 0 0;width:",[0,668],"}\n.",[1],"task-process{height:",[0,114],";position:relative;width:",[0,642],"}\n.",[1],"task-process-skeleton{background:#fafafa;border-radius:",[0,8],";height:",[0,110],";margin:",[0,40]," 0 0;width:",[0,642],"}\n.",[1],"process-bar{background:rgba(0,0,0,.06);border-radius:2px;height:",[0,4],";margin:",[0,18]," 0;width:",[0,642],"}\n.",[1],"process-bar-active{background:#f2d1a1;border-radius:2px;height:",[0,4],";width:0}\n.",[1],"stage-container{-webkit-flex-direction:row;flex-direction:row;-webkit-justify-content:space-between;justify-content:space-between;left:0;position:absolute;top:0;width:",[0,642],"}\n.",[1],"stage,.",[1],"stage-container{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;height:",[0,114],"}\n.",[1],"stage{-webkit-flex-direction:column;flex-direction:column;-webkit-justify-content:flex-start;justify-content:flex-start;width:",[0,92],"}\n.",[1],"stage-award{-webkit-align-items:flex-start;align-items:flex-start;background-image:url(\x22https://p1.meituan.net/travelcube/7d2cd5a28b883d9e1f98d848055514dc8267.png\x22);background-repeat:no-repeat;background-size:",[0,92]," ",[0,40],";display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;-webkit-flex-shrink:0;flex-shrink:0;height:",[0,40],";-webkit-justify-content:center;justify-content:center;width:",[0,92],"}\n.",[1],"stage-award.",[1],"active{background-image:url(\x22https://p0.meituan.net/travelcube/f7118d1d55eb80f2ca0cc2a80c5bde1d7012.png\x22)}\n.",[1],"stage-award-box{height:",[0,36],";width:100%}\n.",[1],"stage-award-box,.",[1],"stage-award-icon{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;-webkit-justify-content:center;justify-content:center}\n.",[1],"stage-award-icon{height:",[0,24],";margin-right:",[0,5],";width:",[0,24],"}\n.",[1],"stage-award-icon .",[1],"coin-img{height:",[0,24],";padding:0;width:",[0,24],"}\n.",[1],"stage-award .",[1],"stage-award-amount{color:#fff;font-family:MEITUANDIGITALTYPE-MEDIUM;font-size:",[0,24],";font-weight:700;line-height:",[0,36],";text-align:center}\n.",[1],"stage-award .",[1],"stage-award-amount.",[1],"active{color:rgba(116,64,40,.8)}\n.",[1],"stage-dot{-webkit-align-items:center;align-items:center;background:#efefef;border-radius:",[0,8],";display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;-webkit-flex-shrink:0;flex-shrink:0;-webkit-justify-content:center;justify-content:center;line-height:",[0,16],";margin:",[0,12]," 0;min-height:",[0,16],";width:",[0,16],"}\n.",[1],"stage-dot.",[1],"active{background:#f2d1a1}\n.",[1],"stage-dot .",[1],"stage-dot-can-receive{background:#fff;border-radius:",[0,4],";height:",[0,8],";width:",[0,8],"}\n.",[1],"stage-intro{color:rgba(0,0,0,.4);font-family:SFProDisplay-Regular,Roboto-Regular,PingFangSC-Regular,NotoSansHans-Regular;font-size:",[0,24],";font-weight:400;height:",[0,34],";line-height:",[0,34],";min-height:",[0,72],";text-align:center;vertical-align:middle;white-space:nowrap}\n.",[1],"stage-intro.",[1],"active{color:rgba(116,64,40,.8)}\n.",[1],"task-dividing-line{background:#000;border-radius:2px;height:1px;margin:0 auto;opacity:.02;width:",[0,642],"}\n.",[1],"error-section{-webkit-align-items:center;align-items:center;background:#fff;border-radius:",[0,32],";display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;height:",[0,822],";-webkit-justify-content:center;justify-content:center;margin:0 auto ",[0,22],";width:",[0,702],"}\n.",[1],"error-section .",[1],"title{color:#000;font-family:SFProDisplay-Medium,Roboto-Medium,PingFangSC-Medium,NotoSansHans-Medium;font-size:",[0,34],";font-weight:500;height:",[0,48],";line-height:",[0,48],";margin-bottom:",[0,12],";opacity:.9;white-space:nowrap}\n.",[1],"error-section .",[1],"sub-title{color:#000;font-size:",[0,26],";height:",[0,36],";line-height:",[0,36],";margin-bottom:",[0,40],";opacity:.5;white-space:nowrap}\n.",[1],"error-section .",[1],"retry-btn,.",[1],"error-section .",[1],"sub-title{font-family:SFProDisplay-Regular,Roboto-Regular,PingFangSC-Regular,NotoSansHans-Regular;font-weight:400}\n.",[1],"error-section .",[1],"retry-btn{background-image:linear-gradient(270deg,#ffd70f,#ffe74d);border-radius:",[0,34],";color:rgba(0,0,0,.9);font-size:",[0,28],";height:",[0,68],";line-height:",[0,68],";opacity:.9;text-align:center;width:",[0,182],"}\n.",[1],"setting-guide-modal-mask{background:hsla(0,0%,7%,.7);bottom:0;-webkit-justify-content:center;justify-content:center;left:0;position:fixed;right:0;top:0;z-index:501}\n.",[1],"setting-guide-modal,.",[1],"setting-guide-modal-mask{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column}\n.",[1],"setting-guide-modal{background:#fff;border-radius:",[0,36],";-webkit-justify-content:flex-start;justify-content:flex-start;position:relative;width:",[0,624],";z-index:502}\n.",[1],"setting-guide-modal .",[1],"close-btn-box{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;height:",[0,48],";-webkit-justify-content:center;justify-content:center;padding:",[0,12],";position:absolute;right:0;top:0;width:",[0,48],"}\n.",[1],"setting-guide-modal .",[1],"close-btn{height:",[0,48],";width:",[0,48],"}\n.",[1],"setting-guide-modal .",[1],"guide-img-box{-webkit-align-items:flex-start;align-items:flex-start;display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;-webkit-justify-content:center;justify-content:center;width:",[0,624],"}\n.",[1],"setting-guide-modal .",[1],"guide-img{height:",[0,300],";width:",[0,624],"}\n.",[1],"setting-guide-modal .",[1],"title{color:rgba(0,0,0,.9);font-family:PingFangSC-Medium;font-size:",[0,36],";font-weight:500;padding:",[0,41]," 0 0;text-align:center}\n.",[1],"setting-guide-modal .",[1],"description-ios{color:rgba(0,0,0,.9);font-family:PingFangSC-Semibold;font-size:",[0,36],";font-weight:600;letter-spacing:0;margin:",[0,41]," auto;text-align:center;width:",[0,552],"}\n.",[1],"setting-guide-modal .",[1],"description{color:rgba(0,0,0,.9);font-family:PingFangSC-Regular;font-size:",[0,28],";font-weight:400;letter-spacing:0;margin:",[0,19]," auto ",[0,42],";text-align:center;width:",[0,552],"}\n.",[1],"setting-guide-modal .",[1],"setting-button{background-image:url(\x22https://p0.meituan.net/travelcube/255947f795db41aef6e42ff40d87346f38418.png@750w_80q\x22);background-repeat:no-repeat;background-size:100% 100%;border-radius:",[0,48],";color:#fff;font-family:PingFangSC-Semibold;font-size:",[0,32],";font-weight:600;height:",[0,96],";line-height:",[0,96],";margin-bottom:",[0,32],";text-align:center;text-shadow:0 4px 12px rgba(40,120,54,.24);width:",[0,560],"}\n",],undefined,{path:"./pages/welfareArea/components/taskArea/index.wxss"});__wxAppCode__['plugin-private://wx4550a456696a513a/pages/welfareArea/components/withdrawArea/index.wxss'] = setCssToHead([".",[1],"withdraw-area-mask{background-color:rgba(0,0,0,.84);bottom:0;left:0;position:fixed;right:0;top:0;z-index:25}\n.",[1],"withdraw-area-modal{-webkit-align-items:center;align-items:center;background:#fff;background-image:url(\x22https://p0.meituan.net/travelcube/c7d09fbf2156fd2ec95a2df8f8d4a7fb75945.png\x22);background-position:top;background-repeat:no-repeat;background-size:",[0,750]," ",[0,1004],";border-radius:",[0,30]," ",[0,30]," 0 0;bottom:0;box-sizing:border-box;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;-webkit-justify-content:flex-start;justify-content:flex-start;left:0;padding:0 ",[0,18]," ",[0,20],";position:absolute;width:",[0,750],"}\n.",[1],"title-bar{color:#000;font-family:SFProDisplay-Medium,Roboto-Medium,PingFangSC-Medium,NotoSansHans-Medium;font-size:",[0,40],";font-weight:500;height:",[0,56],";line-height:",[0,56],";margin:",[0,34]," 0 ",[0,17],";text-align:center;width:",[0,750],"}\n.",[1],"coin-area{height:",[0,154],";overflow:hidden;width:100%}\n.",[1],"coin-area-container{display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;height:",[0,154],";-webkit-justify-content:space-between;justify-content:space-between;width:100%}\n.",[1],"coin-area-container .",[1],"l{-webkit-align-items:flex-start;align-items:flex-start;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;-webkit-justify-content:flex-start;justify-content:flex-start;margin-left:",[0,6],"}\n.",[1],"l .",[1],"gold-coin{height:",[0,74],"}\n.",[1],"l .",[1],"coin-money,.",[1],"l .",[1],"gold-coin{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex}\n.",[1],"l .",[1],"coin-money{background:hsla(0,0%,100%,.24);border:1px solid hsla(0,0%,100%,.42);border-radius:",[0,25],";height:",[0,44],";margin:",[0,14]," 0 ",[0,14]," ",[0,6],"}\n.",[1],"l .",[1],"coin-money-login{-webkit-align-items:center;align-items:center;background:#fff;border-radius:12.5px;display:-webkit-flex;display:flex;height:",[0,40],";-webkit-justify-content:center;justify-content:center;margin:",[0,18]," 0;width:",[0,240],"}\n.",[1],"coin-money .",[1],"changeCash,.",[1],"coin-money .",[1],"money{color:#663737;font-family:SFProDisplay-Regular,Roboto-Regular,PingFangSC-Regular,NotoSansHans-Regular;font-size:",[0,24],";font-weight:400;letter-spacing:0}\n.",[1],"coin-money .",[1],"changeCash{margin-left:",[0,12],";opacity:.5}\n.",[1],"coin-money-login .",[1],"login-tips{-webkit-align-items:center;align-items:center;color:#000;display:-webkit-flex;display:flex;font-family:SFProDisplay-Regular,Roboto-Regular,PingFangSC-Regular,NotoSansHans-Regular;font-size:",[0,22],";font-weight:400;letter-spacing:0;opacity:.9}\n.",[1],"coin-money-login .",[1],"right-icon{height:",[0,14],";margin-left:",[0,4],";width:",[0,8],"}\n.",[1],"gold-coin .",[1],"coin-icon{background-image:url(\x22https://p0.meituan.net/travelcube/f7124bd76ef1112408612d2f37cd901714179.png\x22);background-size:",[0,64]," ",[0,64],";height:",[0,64],";width:",[0,64],"}\n.",[1],"gold-coin .",[1],"coin{font-family:MEITUANDIGITALTYPE-SEMIBOLD;font-weight:600;margin-left:",[0,12],"}\n.",[1],"gold-coin .",[1],"coin,.",[1],"gold-coin .",[1],"hasLogin{color:#480808;font-size:",[0,72],";letter-spacing:0}\n.",[1],"gold-coin .",[1],"hasLogin{font-family:MEITUANDIGITALTYPE-MEDIUM;font-weight:500;margin-left:",[0,16],";margin-top:",[0,24],"}\n.",[1],"coin-area-container .",[1],"r{background-image:url(\x22https://p1.meituan.net/travelcube/76578cff433da5b96862b9705d28a89f157711.png\x22);background-repeat:no-repeat;background-size:",[0,326]," ",[0,236],";height:",[0,236],";width:",[0,326],"}\n.",[1],"exchange-area{background:#fff;border-radius:",[0,24],";box-sizing:border-box;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;-webkit-justify-content:space-between;justify-content:space-between;padding:",[0,30],";width:100%}\n.",[1],"padding-bottom-placeholder{height:",[0,96],";padding-bottom:env(safe-area-inset-bottom);width:100%}\n.",[1],"exchange-area .",[1],"exchange-title{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;height:",[0,44],";-webkit-justify-content:flex-start;justify-content:flex-start}\n.",[1],"exchange-title .",[1],"title{color:rgba(0,0,0,.9);font-family:SFProDisplay-Medium,Roboto-Medium,PingFangSC-Medium,NotoSansHans-Medium;font-size:16px;font-weight:500}\n.",[1],"exchange-title .",[1],"sub-title{-webkit-align-items:center;align-items:center;background:rgba(7,193,96,.1);border-radius:",[0,18]," ",[0,18]," ",[0,18]," ",[0,2],";display:-webkit-flex;display:flex;height:",[0,36],";margin-left:",[0,12],";padding:0 ",[0,16],"}\n.",[1],"sub-title .",[1],"icon{height:",[0,22],";margin-right:",[0,6],";width:",[0,24],"}\n.",[1],"sub-title .",[1],"wx-text{color:#07c160;font-family:SFProDisplay-Medium,Roboto-Medium,PingFangSC-Medium,NotoSansHans-Medium;font-size:",[0,22],";font-weight:500;height:",[0,36],";line-height:",[0,36],";vertical-align:middle}\n.",[1],"exchange-area .",[1],"loading-exchange-cash{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;height:",[0,546],";-webkit-justify-content:center;justify-content:center;width:100%}\n.",[1],"loading-exchange-cash .",[1],"loading{height:",[0,82],";width:",[0,82],"}\n.",[1],"loading-exchange-cash .",[1],"loading-text{color:#999;font-family:SFProDisplay-Medium,Roboto-Medium,PingFangSC-Medium,NotoSansHans-Medium;font-size:",[0,28],";font-weight:500;margin-top:",[0,6],";text-align:center}\n.",[1],"exchange-area .",[1],"exchange-cash{-webkit-align-items:flex-start;align-items:flex-start;box-sizing:border-box;display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;-webkit-flex-wrap:wrap;flex-wrap:wrap;-webkit-justify-content:space-between;justify-content:space-between;margin-top:",[0,30],";width:100%}\n.",[1],"exchange-cash-item{-webkit-align-items:center;align-items:center;background:#fff;border-radius:",[0,18],";display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;-webkit-flex-shrink:0;flex-shrink:0;height:",[0,234],";overflow:hidden;position:relative;width:",[0,200],"}\n.",[1],"empt-item{margin-bottom:0;margin-top:0;width:",[0,200],"}\n.",[1],"exchange-cash-item .",[1],"cash-info{background-color:#07c160;border-radius:",[0,24],";-webkit-flex-direction:column;flex-direction:column;padding:",[0,8]," ",[0,8]," 0}\n.",[1],"cash-info .",[1],"money,.",[1],"exchange-cash-item .",[1],"cash-info{display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center}\n.",[1],"cash-info .",[1],"money{-webkit-align-items:baseline;align-items:baseline;background:#fff;border-radius:9px 9px 0 0;-webkit-flex-direction:row;flex-direction:row;height:",[0,100],";line-height:",[0,100],";width:",[0,184],"}\n.",[1],"money .",[1],"cash-money{color:#07c160;font-family:MEITUANDIGITALTYPE-SEMIBOLD;font-size:",[0,68],";font-weight:600;text-align:center}\n.",[1],"money .",[1],"cash-unit{color:#07c160;font-family:SFProDisplay-Semibold,Roboto-Medium,PingFangSC-Semibold,NotoSansHans-Medium;font-size:12px;font-weight:600;margin-left:",[0,5],"}\n.",[1],"cash-info .",[1],"icon{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;height:",[0,60],";-webkit-justify-content:center;justify-content:center}\n.",[1],"icon .",[1],"wx-icon{height:",[0,26],";margin-right:",[0,8],";width:",[0,28],"}\n.",[1],"icon .",[1],"cash{color:#fff;font-family:SFProDisplay-Semibold,Roboto-Medium,PingFangSC-Semibold,NotoSansHans-Medium;font-size:",[0,24],";font-weight:600}\n.",[1],"cash-info .",[1],"employees{background-image:url(\x22https://p0.meituan.net/travelcube/fa6005d4ccad1fe070f13d614072b48f3735.png\x22);background-repeat:no-repeat;background-size:",[0,104]," ",[0,28],";border-radius:0 0 0 4px 4px 0;color:#fff;font-family:SFProDisplay-Medium,Roboto-Medium,PingFangSC-Medium,NotoSansHans-Medium;font-size:",[0,18],";font-weight:500;height:",[0,28],";left:50%;line-height:",[0,28],";margin-left:",[0,-52],";position:absolute;text-align:center;top:0;width:",[0,104],"}\n.",[1],"exchange-cash-item .",[1],"exchange-btn{background:#ffe2c4;background-image:radial-gradient(circle at 14% 24%,#fff2e4 0,rgba(255,226,196,0) 73%);padding:0}\n.",[1],"exchange-cash-item .",[1],"disable-btn,.",[1],"exchange-cash-item .",[1],"exchange-btn{-webkit-align-items:center;align-items:center;border-radius:",[0,24],";display:-webkit-flex;display:flex;height:",[0,48],";-webkit-justify-content:center;justify-content:center;margin-top:",[0,18],";width:",[0,164],"}\n.",[1],"exchange-cash-item .",[1],"disable-btn{background:#f2f2f2;color:#aaa;font-family:SFProDisplay-Regular,Roboto-Regular,PingFangSC-Regular,NotoSansHans-Regular;font-size:",[0,22],";font-weight:400;line-height:",[0,48],"}\n.",[1],"exchange-cash-item wx-button::after{border:0}\n.",[1],"exchange-btn .",[1],"exchange-coin{color:#b44918;font-family:SFProDisplay-Medium,Roboto-Medium,PingFangSC-Medium,NotoSansHans-Medium;font-size:",[0,21],";font-weight:500}\n.",[1],"exchange-btn .",[1],"exchange-point{color:#b44918;font-family:MEITUANDIGITALTYPE-MEDIUM;font-weight:500;height:",[0,48],"}\n.",[1],"exchange-btn .",[1],"exchange-point,.",[1],"exchange-mask{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center}\n.",[1],"exchange-mask{background:rgba(0,0,0,.8);bottom:0;-webkit-flex-direction:column;flex-direction:column;left:0;position:fixed;right:0;top:0;z-index:500}\n.",[1],"exchange-content-modal{background:#fff;background-image:url(\x22https://p1.meituan.net/travelcube/f032bc19a74dc8d116c436a7361b1e2239753.png\x22);background-position:top;background-repeat:no-repeat;background-size:",[0,654]," ",[0,354],";border-radius:",[0,36],";-webkit-justify-content:flex-start;justify-content:flex-start;width:",[0,654],"}\n.",[1],"exchange-content,.",[1],"exchange-content-modal{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;position:relative}\n.",[1],"exchange-content{height:100%;width:100%}\n.",[1],"close-btn{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;-webkit-justify-content:center;justify-content:center;padding:",[0,40],";position:absolute;right:0;top:0}\n.",[1],"close-btn-img{height:",[0,40],";padding:0;width:",[0,40],"}\n.",[1],"exchange-content .",[1],"cash-out-tip{color:#000;font-family:SFProDisplay-Medium,Roboto-Medium,PingFangSC-Medium,NotoSansHans-Medium;font-size:",[0,40],";font-weight:500;letter-spacing:0;line-height:",[0,56],";margin:",[0,40]," 0 ",[0,4],";text-align:center}\n.",[1],"exchange-content .",[1],"cash-money{color:#ff3e3a}\n.",[1],"exchange-content .",[1],"exchangeAmount{-webkit-align-items:center;align-items:center;color:#000;display:-webkit-flex;display:flex;font-family:SFProDisplay-Regular,Roboto-Regular,PingFangSC-Regular,NotoSansHans-Regular;font-size:",[0,28],";font-weight:400;margin-top:",[0,4],"}\n.",[1],"exchangeAmount .",[1],"coin-icon{background-image:url(\x22https://p1.meituan.net/travelcube/0e29af8fe7892232ad29fb6990dfb9ef8019.png\x22);background-repeat:no-repeat;background-size:",[0,30]," ",[0,30],";height:",[0,30],";margin:0 ",[0,5],";width:",[0,30],"}\n.",[1],"exchange-content .",[1],"exchange-money{background:#07c160;border-radius:16px;-webkit-flex-direction:column;flex-direction:column;height:",[0,220],";margin:",[0,32]," 0 ",[0,48],";width:",[0,262],"}\n.",[1],"exchange-content .",[1],"exchange-money,.",[1],"exchange-money .",[1],"money{display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center}\n.",[1],"exchange-money .",[1],"money{-webkit-align-items:baseline;align-items:baseline;background:#fff;border-radius:",[0,24]," ",[0,24]," 0 0;-webkit-flex-direction:row;flex-direction:row;height:",[0,136],";margin:4px 4px 0;width:",[0,246],"}\n.",[1],"exchange-money .",[1],"cash-money{color:#07c160;font-family:MEITUANDIGITALTYPE-SEMIBOLD;font-size:",[0,88],";font-weight:600;margin-top:",[0,4],";text-align:center}\n.",[1],"exchange-money .",[1],"cash-unit{color:#07c160;font-family:SFProDisplay-Semibold,Roboto-Medium,PingFangSC-Semibold,NotoSansHans-Medium;font-size:",[0,32],";font-weight:600}\n.",[1],"exchange-money .",[1],"icon{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;height:",[0,76],";-webkit-justify-content:center;justify-content:center}\n.",[1],"exchange-money .",[1],"wx-icon{height:",[0,36],";margin-right:",[0,8],";width:",[0,38],"}\n.",[1],"confirm-button,.",[1],"exchange-money .",[1],"cash{color:#fff;font-family:SFProDisplay-Semibold,Roboto-Medium,PingFangSC-Semibold,NotoSansHans-Medium;font-size:",[0,32],";font-weight:600}\n.",[1],"confirm-button{-webkit-align-items:center;align-items:center;background-image:url(\x22https://p1.meituan.net/travelcube/f6d20f4f58288548813b5b54f6551b7a38350.png\x22);background-repeat:no-repeat;background-size:",[0,558]," ",[0,96],";border-radius:",[0,36],";display:-webkit-flex;display:flex;height:",[0,96],";-webkit-justify-content:center;justify-content:center;margin-top:",[0,40],";width:",[0,558],"}\n.",[1],"exchange-content .",[1],"cancel-button{color:#000;font-family:SFProDisplay-Regular,Roboto-Regular,PingFangSC-Regular,NotoSansHans-Regular;font-size:",[0,28],";font-weight:400;line-height:",[0,40],";opacity:.6;padding-bottom:",[0,48],";padding-top:",[0,37],";text-align:center;width:",[0,558],"}\n.",[1],"exchange-success-modal{-webkit-align-items:center;align-items:center;background:#fff;background-image:url(\x22https://p1.meituan.net/travelcube/f032bc19a74dc8d116c436a7361b1e2239753.png\x22);background-position:top;background-repeat:no-repeat;background-size:",[0,654]," ",[0,354],";border-radius:",[0,36],";display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;-webkit-justify-content:flex-start;justify-content:flex-start;position:relative;width:",[0,654],"}\n.",[1],"exchange-success-modal .",[1],"tip-msg{color:#000;font-family:SFProDisplay-Medium,Roboto-Medium,PingFangSC-Medium,NotoSansHans-Medium;font-size:20px;font-weight:500;letter-spacing:0;margin:",[0,40]," 0 ",[0,4],";text-align:center}\n.",[1],"exchange-success-modal .",[1],"tip-text-blod{background:#07c160;border-radius:16px;height:",[0,220],";margin:",[0,32]," 0 ",[0,48],";width:",[0,262],"}\n.",[1],"exchange-success-modal .",[1],"money{-webkit-align-items:center;align-items:center;background-color:#fff;border-radius:12px 12px 0 0;display:-webkit-flex;display:flex;height:",[0,136],";-webkit-justify-content:center;justify-content:center;margin:",[0,8]," ",[0,8]," 0}\n.",[1],"exchange-success-modal .",[1],"wx-icon{height:",[0,102],";width:",[0,102],"}\n.",[1],"exchange-success-modal .",[1],"icon{color:#fff;font-family:SFProDisplay-Semibold,Roboto-Medium,PingFangSC-Semibold,NotoSansHans-Medium;font-size:",[0,32],";font-weight:600;height:",[0,76],";line-height:",[0,76],";text-align:center}\n.",[1],"exchange-success-modal .",[1],"exchangeAmount{color:#000;font-family:SFProDisplay-Regular,Roboto-Regular,PingFangSC-Regular,NotoSansHans-Regular;font-size:14px;font-weight:400;margin-top:",[0,4],";opacity:.6}\n.",[1],"exchange-success-modal .",[1],"confirm-button{-webkit-align-items:center;align-items:center;background-image:url(\x22https://p1.meituan.net/travelcube/f6d20f4f58288548813b5b54f6551b7a38350.png\x22);background-repeat:no-repeat;background-size:",[0,558]," ",[0,96],";border-radius:",[0,36],";color:#fff;display:-webkit-flex;display:flex;font-family:SFProDisplay-Semibold,Roboto-Medium,PingFangSC-Semibold,NotoSansHans-Medium;font-size:",[0,32],";font-weight:600;height:",[0,96],";-webkit-justify-content:center;justify-content:center;margin-bottom:",[0,48],";width:",[0,558],"}\n.",[1],"exchange-error-modal .",[1],"error-msg{color:#000;font-family:SFProDisplay-Medium,Roboto-Medium,PingFangSC-Medium,NotoSansHans-Medium;font-size:",[0,40],";font-weight:500;letter-spacing:0;line-height:",[0,56],";margin:",[0,40]," 0 ",[0,4],";text-align:center}\n.",[1],"exchange-error-modal .",[1],"tip-msg{color:#000;font-family:SFProDisplay-Regular,Roboto-Regular,PingFangSC-Regular,NotoSansHans-Regular;font-size:",[0,28],";font-weight:400;line-height:",[0,40],";opacity:.6}\n.",[1],"exchange-error-modal .",[1],"error-icon{height:",[0,220],";margin:",[0,32]," 0 ",[0,48],";width:",[0,262],"}\n.",[1],"exchange-error-modal .",[1],"phoneNumber{color:#000;font-family:SFProDisplay-Regular,Roboto-Regular,PingFangSC-Regular,NotoSansHans-Regular;font-size:",[0,28],";font-weight:400;line-height:",[0,40],";margin-top:",[0,37],";opacity:.6}\n.",[1],"bind-wechat-modal-mt{-webkit-align-items:center;align-items:center;background:#fff;background-image:url(\x22https://p1.meituan.net/travelcube/f032bc19a74dc8d116c436a7361b1e2239753.png\x22);background-position:top;background-repeat:no-repeat;background-size:",[0,654]," ",[0,354],";border-radius:",[0,36],";display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;height:",[0,700],";-webkit-justify-content:flex-start;justify-content:flex-start;position:relative;width:",[0,654],"}\n.",[1],"bind-wechat-modal-mt .",[1],"wechat-msg{color:#000;font-family:SFProDisplay-Medium,Roboto-Medium,PingFangSC-Medium,NotoSansHans-Medium;font-size:",[0,40],";font-weight:500;letter-spacing:0;line-height:",[0,56],";margin:",[0,40]," 0 ",[0,4],";text-align:center}\n.",[1],"bind-wechat-modal-mt .",[1],"tip-msg{font-size:",[0,28],";line-height:",[0,40],";margin-top:",[0,4],"}\n.",[1],"bind-wechat-modal-mt .",[1],"tip-msg,.",[1],"bind-wechat-modal-mt .",[1],"tip-msg-dp{color:#000;font-family:SFProDisplay-Regular,Roboto-Regular,PingFangSC-Regular,NotoSansHans-Regular;font-weight:400;opacity:.6}\n.",[1],"bind-wechat-modal-mt .",[1],"tip-msg-dp{font-size:",[0,24],";line-height:",[0,28],";margin-top:",[0,16],"}\n.",[1],"bind-wechat-modal-mt .",[1],"wechat-icon{height:",[0,212],";margin-top:",[0,36],";width:",[0,558],"}\n.",[1],"bind-wechat-modal-mt .",[1],"identity-information{color:#000;display:-webkit-flex;display:flex;font-family:SFProDisplay-Regular,Roboto-Regular,PingFangSC-Regular,NotoSansHans-Regular;font-size:",[0,24],";font-weight:400;line-height:",[0,34],";margin-top:",[0,18],";opacity:.6}\n.",[1],"bind-wechat-modal-mt .",[1],"bind-button{-webkit-align-items:center;align-items:center;background-image:url(\x22https://p0.meituan.net/travelcube/454fefcf89466a4e49033d9560e118d238208.png\x22);background-repeat:no-repeat;background-size:",[0,558]," ",[0,96],";color:#fff;display:-webkit-flex;display:flex;font-family:SFProDisplay-Semibold,Roboto-Medium,PingFangSC-Semibold,NotoSansHans-Medium;height:",[0,96],";-webkit-justify-content:center;justify-content:center;margin-top:",[0,48],";width:",[0,558],"}\n.",[1],"bind-wechat-modal-mt .",[1],"wx-icon{height:",[0,34],";margin-right:",[0,12],";width:",[0,38],"}\n.",[1],"bind-wechat-modal-mt .",[1],"cancel-button{color:#000;font-family:SFProDisplay-Regular,Roboto-Regular,PingFangSC-Regular,NotoSansHans-Regular;font-size:",[0,28],";font-weight:400;line-height:",[0,40],";margin-top:",[0,37],";opacity:.6;text-align:center;width:",[0,558],"}\n.",[1],"bind-wechat-modal-yx{bottom:0;height:",[0,1094],";position:fixed;width:100%}\n.",[1],"bind-wechat-modal-yx .",[1],"container{-webkit-align-items:center;align-items:center;background-color:#fff;background-image:url(\x22https://p0.meituan.net/travelcube/7bbc0fa39fb74bc9247a7cca12574848135247.png\x22);background-size:100% 100%;border-radius:",[0,44]," ",[0,44]," 0 0;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;height:",[0,1094],";-webkit-justify-content:flex-start;justify-content:flex-start;position:relative;width:100%}\n.",[1],"bind-wechat-modal-yx .",[1],"close-button{display:-webkit-flex;display:flex;height:",[0,32],";-webkit-justify-content:center;justify-content:center;position:absolute;right:",[0,32],";top:",[0,32],";width:",[0,32],"}\n.",[1],"bind-wechat-modal-yx .",[1],"title{color:#000;font-family:PingFangSC-Medium;font-size:",[0,36],";font-weight:500;height:",[0,50],";letter-spacing:0;line-height:",[0,50],";margin-top:",[0,48],";opacity:.9;text-align:center}\n.",[1],"bind-wechat-modal-yx .",[1],"image{height:",[0,676],";margin-top:",[0,32],";width:",[0,644],"}\n.",[1],"bind-wechat-modal-yx .",[1],"sub-title{color:#000;font-family:PingFangSC-Regular;font-size:",[0,24],";font-weight:400;height:",[0,40],";letter-spacing:0;line-height:",[0,40],";margin-top:",[0,44],";opacity:.4;text-align:center}\n.",[1],"bind-wechat-modal-yx .",[1],"confirm-button{background-image:linear-gradient(270deg,#ffdd19,#ffe74d);background-size:100% 100%;border-radius:",[0,40],";color:rgba(0,0,0,.9);font-family:PingFangSC-Medium;font-size:",[0,30],";font-weight:500;height:",[0,80],";line-height:",[0,80],";text-align:justify;width:",[0,686],"}\n.",[1],"exchange-mask wx-button::after{border:0}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/welfareArea/components/withdrawArea/index.wxss:1:18266)",{path:"./pages/welfareArea/components/withdrawArea/index.wxss"});__wxAppCode__['plugin-private://wx4550a456696a513a/pages/welfareArea/detail/index.wxss'] = setCssToHead([".",[1],"detail-container{background:#f5f5f5;min-height:calc(100vh - ",[0,24],");padding-bottom:",[0,24],";position:relative;width:",[0,750],"}\n.",[1],"detail-container .",[1],"header{background:#f5f5f5;position:-webkit-sticky;position:sticky;top:0;width:100%;z-index:20}\n.",[1],"detail-container .",[1],"navBar{-webkit-justify-content:space-between;justify-content:space-between;position:relative}\n.",[1],"detail-container .",[1],"navBar,.",[1],"detail-container .",[1],"navBarLeft{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex}\n.",[1],"detail-container .",[1],"navBarLeft{height:100%;padding-left:18px}\n.",[1],"detail-container .",[1],"navBarLeftBtn{border-left:",[0,4]," solid #fff;border-top:",[0,4]," solid #fff;height:",[0,18],";-webkit-transform:rotate(-45deg);transform:rotate(-45deg);width:",[0,18],"}\n.",[1],"detail-container .",[1],"navBarTitle{-webkit-align-items:center;align-items:center;bottom:0;display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center;left:106px;position:absolute;right:106px;top:0}\n.",[1],"detail-container .",[1],"navBarTitleText{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"detail-container .",[1],"tab{background:#f5f5f5;-webkit-flex-direction:column;flex-direction:column;min-height:",[0,90],";overflow:hidden;position:-webkit-sticky;position:sticky;top:64px;width:",[0,750],";z-index:10}\n.",[1],"detail-container .",[1],"tab,.",[1],"detail-container .",[1],"tab .",[1],"tab-title{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-wrap:nowrap;flex-wrap:nowrap;-webkit-justify-content:flex-start;justify-content:flex-start}\n.",[1],"detail-container .",[1],"tab .",[1],"tab-title{-webkit-flex-direction:row;flex-direction:row;height:",[0,88],";position:relative;width:100%}\n.",[1],"detail-container .",[1],"tab .",[1],"tab-title .",[1],"tab-element{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;height:100%;-webkit-justify-content:flex-end;justify-content:flex-end;width:50%}\n.",[1],"detail-container .",[1],"tab .",[1],"tab-title .",[1],"tab-element .",[1],"tab-name{color:#000;font-family:SFProDisplay-Regular,Roboto-Regular,PingFangSC-Regular,NotoSansHans-Regular;font-size:",[0,28],";font-weight:400;line-height:",[0,40],";opacity:.8;padding:",[0,30]," 0 ",[0,8],";text-align:center}\n.",[1],"detail-container .",[1],"tab .",[1],"tab-title .",[1],"tab-element .",[1],"tab-line{background:#ffd100;border-radius:",[0,7],";height:",[0,6],";width:",[0,140],"}\n.",[1],"detail-container .",[1],"tab .",[1],"tab-bot-border{background:#eaeaea;bottom:0;height:",[0,2],";left:0;position:absolute;width:",[0,750],";z-index:18}\n.",[1],"detail-container .",[1],"detail-list{padding:",[0,24]," ",[0,24]," 0}\n.",[1],"detail-list .",[1],"record{-webkit-justify-content:space-between;justify-content:space-between;margin:0 ",[0,30],";padding:",[0,30]," 0}\n.",[1],"detail-container .",[1],"no-more,.",[1],"detail-list .",[1],"record{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;-webkit-flex-wrap:nowrap;flex-wrap:nowrap}\n.",[1],"detail-container .",[1],"no-more{background-color:#fff;border-radius:0 0 ",[0,18]," ",[0,18],";font-family:SFProDisplay-Regular,Roboto-Regular,PingFangSC-Regular,NotoSansHans-Regular;height:",[0,130],";-webkit-justify-content:center;justify-content:center;margin:0 ",[0,24],";width:",[0,702],"}\n.",[1],"no-more .",[1],"no-more-line{background:#000;height:",[0,2],";opacity:.5;width:",[0,18],"}\n.",[1],"detail-list .",[1],"record .",[1],"l{-webkit-align-items:flex-start;align-items:flex-start;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;height:100%;-webkit-justify-content:space-between;justify-content:space-between}\n.",[1],"detail-list .",[1],"record .",[1],"l .",[1],"name{color:#000;font-family:SFProDisplay-Medium,Roboto-Medium,PingFangSC-Medium,NotoSansHans-Medium;font-size:",[0,28],";font-weight:500;line-height:",[0,44],";opacity:.8}\n.",[1],"detail-list .",[1],"record .",[1],"l .",[1],"time{color:#000;font-family:SFProDisplay-Regular,Roboto-Regular,PingFangSC-Regular,NotoSansHans-Regular;font-size:",[0,24],";font-weight:400;line-height:",[0,34],";margin-top:4px;opacity:.4;white-space:nowrap}\n.",[1],"detail-list .",[1],"record .",[1],"r{-webkit-align-items:flex-end;align-items:flex-end;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;height:100%;-webkit-justify-content:space-between;justify-content:space-between}\n.",[1],"r .",[1],"r-coin-log{font-size:",[0,32],";margin-right:",[0,6],"}\n.",[1],"r .",[1],"r-coin-log,.",[1],"r .",[1],"r-coin-num{font-family:SFProDisplay-Medium,Roboto-Medium,PingFangSC-Medium,NotoSansHans-Medium;font-weight:500;text-align:right}\n.",[1],"r .",[1],"r-coin-num{font-size:",[0,28],"}\n.",[1],"add{color:#ff3c47}\n.",[1],"sub{color:#000;opacity:.8}\n.",[1],"r-left .",[1],"exchange-money{font-size:",[0,32],";line-height:",[0,44],"}\n.",[1],"r-left .",[1],"exchange-money,.",[1],"r-left .",[1],"exchange-unit{color:#000;font-family:SFProDisplay-Medium,Roboto-Medium,PingFangSC-Medium,NotoSansHans-Medium;font-weight:500;opacity:.8;text-align:right}\n.",[1],"r-left .",[1],"exchange-unit{font-size:",[0,28],"}\n.",[1],"r .",[1],"fail-text{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;line-height:",[0,28],"}\n.",[1],"fail-text .",[1],"text{color:#ff3c47;font-family:SFProDisplay-Medium,Roboto-Medium,PingFangSC-Medium,NotoSansHans-Medium;font-size:",[0,20],";font-weight:500}\n.",[1],"fail-text .",[1],"icon{height:",[0,20],";width:",[0,20],"}\n.",[1],"detail-container .",[1],"no-record{-webkit-align-items:center;align-items:center;color:#000;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;font-family:SFProDisplay-Regular,Roboto-Regular,PingFangSC-Regular,NotoSansHans-Regular;font-size:",[0,24],";font-weight:400;height:",[0,500],";-webkit-justify-content:center;justify-content:center;opacity:.5;white-space:nowrap}\n.",[1],"no-record .",[1],"loading-icon{height:",[0,82],";width:",[0,82],"}\n.",[1],"no-record .",[1],"loading-text{color:#999;font-family:SFProDisplay-Medium,Roboto-Medium,PingFangSC-Medium,NotoSansHans-Medium;font-size:",[0,28],";font-weight:500;margin-top:",[0,6],";text-align:center}\n.",[1],"detail-item-container{background:#fff;border-radius:",[0,18]," ",[0,18]," 0 0}\n.",[1],"bottom-tip{-webkit-flex-direction:row;flex-direction:row;-webkit-flex-wrap:nowrap;flex-wrap:nowrap;padding:0 ",[0,24],"}\n.",[1],"bottom-tip,.",[1],"fail-area-mask{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center}\n.",[1],"fail-area-mask{background:rgba(0,0,0,.8);bottom:0;left:0;position:fixed;right:0;top:0;z-index:25}\n.",[1],"fail-area-mask,.",[1],"unregistered-content-modal{-webkit-flex-direction:column;flex-direction:column}\n.",[1],"unregistered-content-modal{-webkit-align-items:center;align-items:center;background:#fff;background-image:url(\x22https://p1.meituan.net/travelcube/f032bc19a74dc8d116c436a7361b1e2239753.png\x22);background-position:top;background-repeat:no-repeat;background-size:",[0,654]," ",[0,354],";border-radius:",[0,36],";display:-webkit-flex;display:flex;-webkit-justify-content:flex-start;justify-content:flex-start;overflow:hidden;position:relative;width:",[0,654],"}\n.",[1],"unregistered-content-modal .",[1],"unregister-bg{height:",[0,504],";width:",[0,558],"}\n.",[1],"close-btn{background-image:url(\x22https://p1.meituan.net/travelcube/32854413d28bcea6ec5db2547e3a98521313.png\x22);background-repeat:no-repeat;background-size:",[0,40]," ",[0,40],";height:",[0,40],";position:absolute;right:",[0,40],";top:",[0,40],";width:",[0,40],"}\n.",[1],"unregistered-content-modal .",[1],"tip-msg{color:#000;font-family:SFProDisplay-Medium,Roboto-Medium,PingFangSC-Medium,NotoSansHans-Medium;font-size:20px;font-weight:500;letter-spacing:0;line-height:",[0,56],";margin:",[0,40]," 0 ",[0,32],";text-align:center}\n.",[1],"identity-information{color:#000;display:-webkit-flex;display:flex;font-family:SFProDisplay-Regular,Roboto-Regular,PingFangSC-Regular,NotoSansHans-Regular;font-size:",[0,24],";font-weight:400;line-height:",[0,34],";margin:",[0,24]," 0 0}\n.",[1],"bind-button{-webkit-align-items:center;align-items:center;background-image:url(\x22https://p1.meituan.net/travelcube/f6d20f4f58288548813b5b54f6551b7a38350.png\x22);background-repeat:no-repeat;background-size:",[0,558]," ",[0,96],";color:#fff;display:-webkit-flex;display:flex;font-family:SFProDisplay-Semibold,Roboto-Medium,PingFangSC-Semibold,NotoSansHans-Medium;font-size:",[0,32],";height:",[0,96],";-webkit-justify-content:center;justify-content:center;margin:",[0,48]," 0;width:",[0,558],"}\n.",[1],"bind-button .",[1],"wx-icon{height:",[0,34],";margin-right:",[0,12],";width:",[0,38],"}\n.",[1],"cancel-button{color:#000;font-family:SFProDisplay-Regular,Roboto-Regular,PingFangSC-Regular,NotoSansHans-Regular;font-size:",[0,28],";font-weight:400;line-height:",[0,40],";opacity:.6}\n.",[1],"status-error-modal{-webkit-align-items:center;align-items:center;background:#fff;background-image:url(\x22https://p1.meituan.net/travelcube/f032bc19a74dc8d116c436a7361b1e2239753.png\x22);background-position:top;background-repeat:no-repeat;background-size:",[0,654]," ",[0,354],";border-radius:",[0,36],";display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;height:",[0,354],";-webkit-justify-content:flex-start;justify-content:flex-start;overflow:hidden;position:relative;width:",[0,654],"}\n.",[1],"status-error-modal .",[1],"status-error-msg{color:#000;font-family:SFProDisplay-Medium,Roboto-Medium,PingFangSC-Medium,NotoSansHans-Medium;font-size:",[0,40],";font-weight:500;letter-spacing:0;line-height:",[0,56],";margin-top:",[0,40],";text-align:center}\n.",[1],"status-error-modal .",[1],"status-error-number{color:#000;font-family:SFProDisplay-Regular,Roboto-Regular,PingFangSC-Regular,NotoSansHans-Regular;font-size:",[0,28],";font-weight:400;line-height:",[0,40],";margin:",[0,8]," 0 ",[0,70],";opacity:.6}\n.",[1],"status-error-modal .",[1],"status-error-phone{-webkit-align-items:center;align-items:center;background-image:url(\x22https://p1.meituan.net/travelcube/f6d20f4f58288548813b5b54f6551b7a38350.png\x22);background-repeat:no-repeat;background-size:",[0,558]," ",[0,96],";color:#fff;display:-webkit-flex;display:flex;font-family:SFProDisplay-Semibold,Roboto-Medium,PingFangSC-Semibold,NotoSansHans-Medium;font-size:",[0,32],";font-weight:600;height:",[0,96],";-webkit-justify-content:center;justify-content:center;width:",[0,558],"}\n.",[1],"phone-icon{height:",[0,32],";margin-right:",[0,12],";width:",[0,32],"}\n.",[1],"exchange-error-modal{-webkit-align-items:center;align-items:center;background:#fff;background-image:url(\x22https://p1.meituan.net/travelcube/f032bc19a74dc8d116c436a7361b1e2239753.png\x22);background-position:top;background-repeat:no-repeat;background-size:",[0,654]," ",[0,354],";border-radius:",[0,36],";display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;height:",[0,656],";-webkit-justify-content:flex-start;justify-content:flex-start;overflow:hidden;position:relative;width:",[0,654],"}\n.",[1],"exchange-error-modal .",[1],"error-msg{color:#000;font-family:SFProDisplay-Medium,Roboto-Medium,PingFangSC-Medium,NotoSansHans-Medium;font-size:",[0,40],";font-weight:500;letter-spacing:0;line-height:",[0,56],";margin:",[0,40]," 0 ",[0,4],";text-align:center}\n.",[1],"exchange-error-modal .",[1],"tip-msg{color:#000;font-family:SFProDisplay-Regular,Roboto-Regular,PingFangSC-Regular,NotoSansHans-Regular;font-size:",[0,28],";font-weight:400;line-height:",[0,40],";opacity:.6}\n.",[1],"exchange-error-modal .",[1],"error-icon{height:",[0,220],";margin:",[0,32]," 0 ",[0,48],";width:",[0,262],"}\n.",[1],"exchange-error-modal .",[1],"confirm-button{-webkit-align-items:center;align-items:center;background-image:url(\x22https://p1.meituan.net/travelcube/f6d20f4f58288548813b5b54f6551b7a38350.png\x22);background-repeat:no-repeat;background-size:",[0,558]," ",[0,96],";color:#fff;display:-webkit-flex;display:flex;font-family:SFProDisplay-Semibold,Roboto-Medium,PingFangSC-Semibold,NotoSansHans-Medium;font-size:",[0,32],";font-weight:600;height:",[0,96],";-webkit-justify-content:center;justify-content:center;width:",[0,558],"}\n.",[1],"exchange-error-modal .",[1],"phoneNumber{color:#000;font-family:SFProDisplay-Regular,Roboto-Regular,PingFangSC-Regular,NotoSansHans-Regular;font-size:",[0,28],";font-weight:400;line-height:",[0,40],";margin-top:",[0,37],";opacity:.6}\n.",[1],"detail-container .",[1],"network-error{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;-webkit-justify-content:center;justify-content:center;margin-top:",[0,320],"}\n.",[1],"network-error-msg{color:#000;font-family:SFProDisplay-Medium,Roboto-Medium,PingFangSC-Medium,NotoSansHans-Medium;font-size:",[0,34],";font-weight:500;opacity:.9;text-align:center}\n.",[1],"network-fail{color:#000;font-family:SFProDisplay-Regular,Roboto-Regular,PingFangSC-Regular,NotoSansHans-Regular;font-size:",[0,26],";font-weight:400;margin-top:",[0,12],";opacity:.5;text-align:center}\n.",[1],"network-error-retry{-webkit-align-items:center;align-items:center;background-image:linear-gradient(270deg,#ffd70f,#ffe74d);border-radius:17px;display:-webkit-flex;display:flex;height:",[0,68],";-webkit-justify-content:center;justify-content:center;margin-top:",[0,40],";width:",[0,182],"}\n.",[1],"network-error-retry .",[1],"retry{color:#000;font-family:SFProDisplay-Regular,Roboto-Regular,PingFangSC-Regular,NotoSansHans-Regular;font-size:",[0,28],";font-weight:400;opacity:.9}\n.",[1],"detail-container .",[1],"no-data-record{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;-webkit-justify-content:center;justify-content:center;margin-top:",[0,320],"}\n.",[1],"no-data-record .",[1],"no-data-image{height:",[0,276],";width:",[0,300],"}\n.",[1],"no-data-record .",[1],"no-record-text{color:#000;font-family:SFProDisplay-Medium,Roboto-Medium,PingFangSC-Medium,NotoSansHans-Medium;font-size:",[0,32],";font-weight:500;margin-top:",[0,18],";opacity:.9;text-align:center}\n",],undefined,{path:"./pages/welfareArea/detail/index.wxss"});__wxAppCode__['plugin-private://wx4550a456696a513a/pages/welfareArea/index/index.wxss'] = setCssToHead([],undefined,{path:"./pages/welfareArea/index/index.wxss"});__wxAppCode__['plugin-private://wx4550a456696a513a/pages/welfareArea/lite/index.wxss'] = setCssToHead([],undefined,{path:"./pages/welfareArea/lite/index.wxss"});__wxAppCode__['plugin-private://wx4550a456696a513a/search/components/before-search/index.wxss'] = setCssToHead(["::-webkit-scrollbar{color:transparent;height:0;width:0}\n.",[1],"search-home{overflow-y:scroll}\n.",[1],"suggest{color:#999;margin-top:",[0,36],";padding:0 ",[0,24],"}\n.",[1],"suggest-area{max-height:",[0,198],";overflow:hidden}\n.",[1],"history{margin-top:",[0,35],";padding:0 ",[0,24],"}\n.",[1],"history-area{overflow:hidden}\n.",[1],"section-title{-webkit-align-items:center;align-items:center;color:#1a1a1a;display:-webkit-flex;display:flex;font-family:SFProDisplay-Medium,Roboto-Medium,PingFangSC-Medium,NotoSansHans-Medium;font-size:",[0,28],";font-weight:700;-webkit-justify-content:space-between;justify-content:space-between;line-height:1;margin-bottom:",[0,22],"}\n.",[1],"del-icon{height:",[0,30],";width:",[0,30],"}\n.",[1],"arrow-container{display:inline-block;vertical-align:middle}\n.",[1],"arrow-container,.",[1],"arrow-image{height:",[0,56],";width:",[0,56],"}\n.",[1],"delete-modal{height:100%;width:100%}\n.",[1],"label-container{display:inline-block}\n.",[1],"label{-webkit-align-items:center;align-items:center;background:rgba(0,0,0,.03);border-radius:",[0,27],";box-sizing:border-box;color:#1a1a1a;display:-webkit-inline-flex;display:inline-flex;font-family:SFProDisplay-Regular,Roboto-Regular,PingFangSC-Regular,NotoSansHans-Regular;font-size:",[0,24],";height:",[0,56],";-webkit-justify-content:center;justify-content:center;margin-bottom:",[0,18],";margin-right:",[0,18],";max-width:",[0,326],";opacity:.9;padding:",[0,10]," ",[0,24],"}\n.",[1],"label .",[1],"label-icon{height:",[0,20],";margin-right:",[0,11],";-webkit-transform:scale(1.4);transform:scale(1.4);width:",[0,20],"}\n.",[1],"label .",[1],"label-text{-webkit-line-clamp:1;-webkit-box-orient:vertical;display:-webkit-box;-webkit-flex:1;flex:1;overflow:hidden;text-overflow:ellipsis}\n.",[1],"loading-gif-box{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex:1;flex:1;-webkit-flex-direction:column;flex-direction:column;height:",[0,800],";-webkit-justify-content:center;justify-content:center;width:100%}\n.",[1],"loading-gif{height:",[0,82],";padding:0;width:",[0,82],"}\n.",[1],"error-section{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;height:",[0,1000],";-webkit-justify-content:center;justify-content:center}\n.",[1],"error-section .",[1],"error-img{height:",[0,270],";padding:0;width:",[0,360],"}\n.",[1],"error-section .",[1],"error-title{color:rgba(0,0,0,.9);font-family:SFProDisplay-Medium,Roboto-Medium,PingFangSC-Medium,NotoSansHans-Medium;font-size:",[0,32],";font-weight:500;line-height:",[0,44],";margin-top:",[0,12],";text-align:center;white-space:nowrap}\n.",[1],"error-section .",[1],"error-sub-title{color:rgba(0,0,0,.4);font-family:SFProDisplay-Regular,Roboto-Regular,PingFangSC-Regular,NotoSansHans-Regular;font-size:",[0,28],";font-weight:400;line-height:",[0,40],";margin-top:",[0,8],";text-align:center;white-space:nowrap}\n.",[1],"error-section .",[1],"error-retry-btn{background-image:linear-gradient(270deg,#ffe74d,#ffe74d);border-radius:",[0,30],";color:rgba(0,0,0,.9);font-family:SFProDisplay-Medium,Roboto-Medium,PingFangSC-Medium,NotoSansHans-Medium;font-size:",[0,28],";font-weight:500;height:",[0,64],";line-height:",[0,60],";margin-top:",[0,34],";text-align:center;width:",[0,168],"}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./search/components/before-search/index.wxss:1:1)",{path:"./search/components/before-search/index.wxss"});__wxAppCode__['plugin-private://wx4550a456696a513a/search/components/search-bar/index.wxss'] = setCssToHead([".",[1],"nav-header{position:fixed;width:100%;z-index:999}\n.",[1],"nav-header,.",[1],"nav-placeholder{background-color:#fff}\n.",[1],"nav-bar{-webkit-flex-direction:row;flex-direction:row;position:fixed}\n.",[1],"nav-bar,.",[1],"nav-bar-left{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex}\n.",[1],"nav-bar-left{height:100%;padding:0 ",[0,24],"}\n.",[1],"nav-bar-left-btn{border-left:",[0,4]," solid #fff;border-top:",[0,4]," solid #fff;height:",[0,18],";-webkit-transform:rotate(-45deg);transform:rotate(-45deg);width:",[0,18],"}\n.",[1],"nav-bar-search{-webkit-align-items:center;align-items:center;background:#fff;background:rgba(0,0,0,.04);border-radius:34px;box-sizing:border-box;display:-webkit-flex;display:flex;font-size:",[0,26],";height:",[0,68],";padding:",[0,0]," ",[0,24],";position:relative}\n.",[1],"nav-bar-sesrch-icon-container{-webkit-align-items:center;align-items:center;display:-webkit-inline-flex;display:inline-flex;height:",[0,32],";-webkit-justify-content:center;justify-content:center;width:",[0,32],"}\n.",[1],"nav-bar-search-icon{height:",[0,32],";width:",[0,32],"}\n.",[1],"nav-bar-search-box{color:#000;font-family:SFProDisplay-Regular,Roboto-Regular,PingFangSC-Regular,NotoSansHans-Regular;font-size:",[0,28],";height:",[0,36],";line-height:",[0,36],";padding-left:",[0,16],";padding-right:",[0,20],"}\n.",[1],"placeholder-over-hidden{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"nav-bar-search-button{color:#000;font-family:SFProDisplay-Regular,Roboto-Regular,PingFangSC-Regular,NotoSansHans-Regular;font-size:",[0,28],";font-weight:400;height:",[0,40],";margin-left:",[0,24],";opacity:.9;width:",[0,56],"}\n.",[1],"search-del-input-container{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center;position:relative;right:",[0,-8],"}\n.",[1],"search-del-input-icon{height:",[0,44],";width:",[0,44],"}\n",],undefined,{path:"./search/components/search-bar/index.wxss"});__wxAppCode__['plugin-private://wx4550a456696a513a/search/components/searchHistoryDeleteModal/index.wxss'] = setCssToHead([".",[1],"background{background:rgba(0,0,0,.6);bottom:0;height:100%;-webkit-justify-content:center;justify-content:center;left:0;position:fixed;width:100%;z-index:1000}\n.",[1],"background,.",[1],"modal-container{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column}\n.",[1],"modal-container{background:#fff;border-radius:",[0,40],";height:",[0,276],";-webkit-justify-content:flex-start;justify-content:flex-start;position:relative;width:",[0,624],"}\n.",[1],"modal-close{height:",[0,40],";position:absolute;right:",[0,24],";top:",[0,24],";width:",[0,40],"}\n.",[1],"title{color:#000;font-family:SFProDisplay-Medium,Roboto-Medium,PingFangSC-Medium,NotoSansHans-Medium;font-size:",[0,34],";font-weight:500;letter-spacing:0;line-height:",[0,48],";margin-top:",[0,57],";text-align:center}\n.",[1],"subtitle{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center;margin-top:",[0,12],"}\n.",[1],"normal-text{font-family:SFProDisplay-Regular,Roboto-Regular,PingFangSC-Regular,NotoSansHans-Regular;font-weight:400}\n.",[1],"entrance-text,.",[1],"normal-text{color:#000;font-size:",[0,28],";letter-spacing:0;line-height:",[0,40],";opacity:.7;text-align:center}\n.",[1],"entrance-text{font-family:SFProDisplay-Medium,Roboto-Medium,PingFangSC-Medium,NotoSansHans-Medium;font-weight:500}\n.",[1],"main-image{height:",[0,325],";margin-top:",[0,24],";width:",[0,552],"}\n.",[1],"btn-group{-webkit-flex-direction:row;flex-direction:row;margin-top:",[0,57],"}\n.",[1],"btn-group,.",[1],"btn-outline{display:-webkit-flex;display:flex}\n.",[1],"btn-outline{-webkit-align-items:center;align-items:center;border-radius:",[0,45],";height:",[0,90],";-webkit-justify-content:center;justify-content:center;width:",[0,268],"}\n.",[1],"grey-btn{background:#f7f7f7;margin-right:",[0,16],"}\n.",[1],"grey-text{color:#000;font-family:SFProDisplay-Medium,Roboto-Medium,PingFangSC-Medium,NotoSansHans-Medium;font-size:",[0,30],";font-weight:500;line-height:",[0,40],";opacity:.9;text-align:center}\n.",[1],"yellow-btn{background-image:linear-gradient(270deg,#ffe74d,#ffe74d)}\n.",[1],"yellow-text{color:#000;font-family:SFProDisplay-Medium,Roboto-Medium,PingFangSC-Medium,NotoSansHans-Medium;font-size:",[0,30],";font-weight:500;opacity:.9;text-align:center}\n",],undefined,{path:"./search/components/searchHistoryDeleteModal/index.wxss"});__wxAppCode__['plugin-private://wx4550a456696a513a/search/components/sug-list/index.wxss'] = setCssToHead([".",[1],"placeholder{background-color:#fff;left:0;opacity:1;position:fixed;top:0;width:100%;z-index:50}\n.",[1],"sug-result-list-wrapper{box-sizing:border-box;overflow:hidden}\n.",[1],"sug-result-list{padding:0 ",[0,32],"}\n.",[1],"suggest-item{-webkit-align-items:center;align-items:center;box-sizing:border-box;color:#101010;display:-webkit-flex;display:flex;font-size:",[0,30],";height:",[0,92],";overflow:hidden;padding:",[0,24]," 0}\n.",[1],"sug-book-name{max-width:",[0,632],"}\n.",[1],"sug-book-author{max-width:",[0,560],"}\n.",[1],"sug-result-rich-text{color:rgba(0,0,0,.9);display:inline-block;font-family:SanFranciscoDisplay-Regular;font-size:",[0,28],";font-weight:400;height:",[0,40],";overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"fill{-webkit-flex-grow:1;flex-grow:1}\n.",[1],"fill,.",[1],"shrink,.",[1],"top-row-left{overflow:hidden}\n.",[1],"top-row-left{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-grow:1;flex-grow:1}\n.",[1],"sug-search-icon{display:inline-block;-webkit-flex-shrink:0;flex-shrink:0;height:",[0,32],";margin-right:",[0,20],";width:",[0,32],"}\n.",[1],"right-info{color:#eee;max-width:50%;white-space:nowrap}\n.",[1],"highlight{color:#f70;font-family:SFProDisplay-Medium,Roboto-Medium,PingFangSC-Medium,NotoSansHans-Medium;font-weight:500}\n.",[1],"sug-result-image-wrap{-webkit-align-items:center;align-items:center;display:-webkit-inline-flex;display:inline-flex;height:",[0,40],";margin-left:",[0,12],";width:",[0,48],"}\n.",[1],"sug-result-image{height:",[0,28],";width:",[0,48],"}\n.",[1],"sug-result-title{max-width:",[0,634],";text-overflow:ellipsis;white-space:nowrap}\n",],undefined,{path:"./search/components/sug-list/index.wxss"});__wxAppCode__['plugin-private://wx4550a456696a513a/search/pages/search/index.wxss'] = setCssToHead([".",[1],"search-result-container{min-height:100vh;position:relative;width:100%}\n.",[1],"error-section{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;-webkit-justify-content:center;justify-content:center}\n.",[1],"error-section .",[1],"error-img{height:",[0,270],";padding:0;width:",[0,360],"}\n.",[1],"error-section .",[1],"error-title{word-wrap:break-word;color:rgba(0,0,0,.9);font-family:SFProDisplay-Medium,Roboto-Medium,PingFangSC-Medium,NotoSansHans-Medium;font-size:",[0,32],";font-weight:500;line-height:",[0,44],";margin-top:",[0,12],";max-width:",[0,560],";text-align:center;white-space:pre-wrap;word-break:break-all}\n.",[1],"error-section .",[1],"error-sub-title{color:rgba(0,0,0,.4);font-family:SFProDisplay-Regular,Roboto-Regular,PingFangSC-Regular,NotoSansHans-Regular;font-size:",[0,28],";font-weight:400;line-height:",[0,40],";margin-top:",[0,8],";text-align:center;white-space:nowrap}\n.",[1],"error-section .",[1],"error-retry-btn{border-radius:",[0,30],";line-height:",[0,60],";width:",[0,168],"}\n.",[1],"error-section .",[1],"error-jump-btn,.",[1],"error-section .",[1],"error-retry-btn{background-image:linear-gradient(270deg,#ffe74d,#ffe74d);color:rgba(0,0,0,.9);font-family:SFProDisplay-Medium,Roboto-Medium,PingFangSC-Medium,NotoSansHans-Medium;font-size:",[0,28],";font-weight:500;height:",[0,64],";margin-top:",[0,34],";text-align:center}\n.",[1],"error-section .",[1],"error-jump-btn{border-radius:",[0,32],";line-height:",[0,64],";vertical-align:middle;width:",[0,228],"}\n.",[1],"result-section{-webkit-justify-content:flex-start;justify-content:flex-start}\n.",[1],"result-section,.",[1],"result-section .",[1],"loading-gif-box{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column}\n.",[1],"result-section .",[1],"loading-gif-box{-webkit-flex:1;flex:1;-webkit-justify-content:center;justify-content:center;width:100%}\n.",[1],"result-section .",[1],"loading-gif{height:",[0,82],";padding:0;width:",[0,82],"}\n.",[1],"book-card-container{-webkit-align-items:flex-start;align-items:flex-start;display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;-webkit-justify-content:space-between;justify-content:space-between;min-height:",[0,176],";padding:0 ",[0,32]," ",[0,52],";width:",[0,686],"}\n.",[1],"book-card-container .",[1],"book-cover-section{border-radius:",[0,8],";height:",[0,176],";position:relative;width:",[0,132],"}\n.",[1],"book-cover-section .",[1],"book-shadow-l{background-image:linear-gradient(180deg,rgba(0,0,0,.08) 5%,hsla(0,0%,100%,0) 0,rgba(0,0,0,.1));background-image:linear-gradient(90deg,hsla(0,0%,100%,.06),hsla(0,0%,100%,0) 100%,#fff 0);height:",[0,176],";left:0;opacity:.06;position:absolute;right:0;top:0;width:",[0,8.8],";width:",[0,123.2],";z-index:10}\n.",[1],"book-cover-section .",[1],"book-tag{height:",[0,34],";padding:0;position:absolute;right:",[0,-3],";top:0;width:",[0,62],";z-index:11}\n.",[1],"book-cover-section .",[1],"book-cover{border-radius:",[0,8],";height:",[0,176],";padding:0;width:",[0,132],"}\n.",[1],"book-info-section{-webkit-align-items:flex-start;align-items:flex-start;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;height:",[0,176],";justify-items:flex-start;width:",[0,530],"}\n.",[1],"book-info-section .",[1],"book-title-box{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;height:",[0,44],";-webkit-justify-content:space-between;justify-content:space-between;margin-bottom:",[0,18],";width:100%}\n.",[1],"book-info-section .",[1],"book-title{-webkit-line-clamp:1;-webkit-box-orient:vertical;color:rgba(0,0,0,.9);display:-webkit-box;font-family:SanFranciscoDisplay-Medium;font-size:",[0,32],";font-weight:400;line-height:",[0,44],";overflow:hidden;text-overflow:ellipsis;width:100%}\n.",[1],"book-info-section .",[1],"book-score{-webkit-align-items:baseline;align-items:baseline;display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;-webkit-justify-content:flex-end;justify-content:flex-end}\n.",[1],"book-info-section .",[1],"book-score .",[1],"amount{color:#88461b;font-family:SanFranciscoDisplay-Medium;font-size:",[0,32],";font-weight:500;line-height:",[0,44],"}\n.",[1],"book-info-section .",[1],"book-score .",[1],"unit{color:#88461b;font-family:SFProDisplay-Medium,Roboto-Medium,PingFangSC-Medium,NotoSansHans-Medium;font-size:",[0,24],";font-weight:500;line-height:",[0,34],";margin-left:",[0,4],"}\n.",[1],"book-info-section .",[1],"book-author-box{margin-bottom:",[0,19],"}\n.",[1],"book-info-section .",[1],"book-author,.",[1],"book-info-section .",[1],"book-author-box{color:rgba(0,0,0,.4);font-family:SFProDisplay-Regular,Roboto-Regular,PingFangSC-Regular,NotoSansHans-Regular;font-size:",[0,24],";font-weight:400;line-height:",[0,24],";width:100%}\n.",[1],"book-info-section .",[1],"book-introduction,.",[1],"book-info-section .",[1],"book-introduction-box{color:rgba(0,0,0,.4);font-family:SFProDisplay-Regular,Roboto-Regular,PingFangSC-Regular,NotoSansHans-Regular;font-size:",[0,24],";font-weight:400;height:",[0,68],";line-height:",[0,34],"}\n.",[1],"book-info-section .",[1],"book-introduction{-webkit-line-clamp:2;-webkit-box-orient:vertical;display:-webkit-box;overflow:hidden;text-overflow:ellipsis;word-break:break-word}\n.",[1],"book-info-section .",[1],"highlight{color:#f70}\n.",[1],"result-section .",[1],"has-shown-all{color:rgba(0,0,0,.4);font-family:SFProDisplay-Regular,Roboto-Regular,PingFangSC-Regular,NotoSansHans-Regular;font-size:",[0,24],";font-weight:400;line-height:",[0,34],";padding-bottom:",[0,40],";text-align:center;width:100%}\n",],undefined,{path:"./search/pages/search/index.wxss"});__wxAppCode__['plugin-private://wx4550a456696a513a/search/pages/searchEdu/index.wxss'] = setCssToHead([".",[1],"before-search-container{height:100%;overflow:hidden;position:relative;width:100%}\n",],undefined,{path:"./search/pages/searchEdu/index.wxss"});
}})();var __pluginFrameEndTime_wx4550a456696a513a__ = Date.now();;/*v0.5vv_20211229_syb_scopedata*/__globalThis.__wcc_version__='v0.5vv_20211229_syb_scopedata';__globalThis.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
var outerGlobal=typeof __globalThis==='undefined'?window:__globalThis;$gwx99=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx99 || [];
__WXML_GLOBAL__.ops_set.$gwx99=z;
__WXML_GLOBAL__.ops_init.$gwx99=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=[];if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx99";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx99();;var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){var BASE_DEVICE_WIDTH = 750;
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
setCssToHead(["[is\x3d\x22components/badge-img/index\x22]{width:100%}\n[is\x3d\x22components/badge/badge\x22]{width:100%}\n[is\x3d\x22food/pages/mt/npm/_hfe/max-lifecycle_5.0.1/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22food/pages/mt/npm/_max/mbc-sensor_0.0.5/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22food2/pages/npm/_hfe/max-image_4.0.5-beta.12/lib/miniapp-wechat/index\x22]{font-size:0}\n[is\x3d\x22food2/pages/npm/_hfe/max-imagebackground_4.0.2/lib/miniapp-wechat/index\x22]{-webkit-box-align:stretch;-webkit-box-direction:normal;-webkit-box-orient:vertical;align-items:stretch;border:0 solid #000;box-sizing:border-box;display:flex;flex-basis:auto;flex-direction:column;flex-shrink:0;margin:0;min-height:0;min-width:0;padding:0;z-index:0}\n[is\x3d\x22food2/pages/npm/_max/leez-invalid-state_2.3.37/npm/_hfe/max-image/lib/miniapp-wechat/index\x22]{font-size:0}\n[is\x3d\x22food2/pages/npm/_max/mbc-animate-view_0.0.7/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22food2/pages/npm/_max/mbc-pan-view_1.0.0/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22food2/pages/npm/_max/mbc-scrollpicker_2.0.0/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22food2/pages/npm/_max/mbc-sensor_0.0.5/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22food2/pages/npm/_meishi/filter_0.1.35/npm/_hfe/max-image/lib/miniapp-wechat/index\x22]{font-size:0}\n[is\x3d\x22food2/pages/npm/_meishi/smart-tag_0.1.5/npm/_hfe/max-image/lib/miniapp-wechat/index\x22]{font-size:0}\n[is\x3d\x22food2/pages/npm/_meishi/star_1.0.7/npm/_hfe/max-image/lib/miniapp-wechat/index\x22]{font-size:0}\n[is\x3d\x22food3/pages/npm/_max/mbc-sensor_0.0.5/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22gcpoi-skyline/npm/@hfe/max-image/lib/miniapp-wechat/index\x22]{font-size:0}\n[is\x3d\x22gnc/npm/@hfe/max-image/lib/miniapp-wechat/index\x22]{font-size:0}\n[is\x3d\x22gnc/npm/@max/mbc-animate-view/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22gnc/npm/@max/mbc-scrollpicker/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22gnc/npm/@max/mbc-sensor/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22max-base/npm/_hfe/max-imagebackground/lib/miniapp-wechat/index\x22]{-webkit-box-align:stretch;-webkit-box-direction:normal;-webkit-box-orient:vertical;align-items:stretch;border:0 solid #000;box-sizing:border-box;display:flex;flex-basis:auto;flex-direction:column;flex-shrink:0;margin:0;min-height:0;min-width:0;padding:0;z-index:0}\n[is\x3d\x22max-base/npm/_max/mbc-sensor/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22mc-one-base/react-native/MRNComponents/ActivityIndicator/index\x22]{align-items:center;display:flex;justify-content:center}\n[is\x3d\x22oversea-hotel/pages/npm/_max/mbc-animate-view_0.0.3/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22oversea-hotel/pages/npm/_max/mbc-sensor_0.0.6/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22pepper/components/loading/loading\x22]{width:100%}\n[is\x3d\x22pepper/pages/goodDetail/components/parser/parser\x22]{-webkit-overflow-scrolling:touch;display:block;overflow:auto}\n[is\x3d\x22pepper/pages/goodDetail/components/parser/trees/trees\x22]{display:inline}\n[is\x3d\x22shangou/npm/r2x/module-container/lib/container/index\x22]{position:relative}\n[is\x3d\x22shangou/sub-trade/restaurant/sg-scroll-view/sg-scroll-view\x22]{display:block;overflow:hidden;position:relative}\n[is\x3d\x22sub_medicine2/medicine2/pages/wmp/drug-poi/scroll-view/scroll-view\x22]{display:block;overflow:hidden;position:relative}\n[is\x3d\x22ticketMaxLanding/components/calendar/Components/CalendarCell\x22]{height:100%;width:100%}\n[is\x3d\x22ticketMaxLanding/npm/_hfe/max-imagebackground/lib/miniapp-wechat/index\x22]{-webkit-box-align:stretch;-webkit-box-direction:normal;-webkit-box-orient:vertical;align-items:stretch;border:0 solid #000;box-sizing:border-box;display:flex;flex-basis:auto;flex-direction:column;flex-shrink:0;margin:0;min-height:0;min-width:0;padding:0;z-index:0}\n[is\x3d\x22ticketMaxLanding/npm/_max/mbc-sensor/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22ticketOrderDetail/npm/_hfe/max-image_4.1.0/lib/miniapp-wechat/index\x22]{font-size:0}\n[is\x3d\x22ticketOrderDetail/npm/_hfe/max-imagebackground_4.0.2/lib/miniapp-wechat/index\x22]{-webkit-box-align:stretch;-webkit-box-direction:normal;-webkit-box-orient:vertical;align-items:stretch;border:0 solid #000;box-sizing:border-box;display:flex;flex-basis:auto;flex-direction:column;flex-shrink:0;margin:0;min-height:0;min-width:0;padding:0;z-index:0}\n[is\x3d\x22ticketOrderDetail/npm/_max/mbc-sensor_0.0.5/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22ugc/pages/meituan/max/npm/_max/leez-image_2.5.5/npm/_hfe/max-image/lib/miniapp-wechat/index\x22]{font-size:0}\n[is\x3d\x22ugc/pages/meituan/max/npm/_max/leez-loading-icon_2.5.5/npm/_hfe/max-image/lib/miniapp-wechat/index\x22]{font-size:0}\n[is\x3d\x22ugc/pages/meituan/max/npm/_max/mbc-sensor_0.0.5/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22waimai-mt-sub-1/packages/restaurant/restaurant/mach_pro_waimai_restaurant_food_list_page/custom-component/components/list\x22]{height:100%;width:100%}\n[is\x3d\x22waimai-mt-sub-3/packages/machpro-restaurant-template/mach_pro_waimai_restaurant_combo_page_general/custom-component/components/list\x22]{height:100%;width:100%}\n[is\x3d\x22waimai-mt-sub-3/packages/machpro-restaurant-template/mach_pro_waimai_restaurant_shop_cart_main/custom-component/components/list\x22]{height:100%;width:100%}\n[is\x3d\x22waimai-mt-sub-6/packages/index/channel-page/poilist-recycle-view/recycle-item\x22]{display:inline-block}\n[is\x3d\x22waimai-mt-sub-6/packages/index/channel-page/poilist-recycle-view/recycle-view\x22]{display:block;width:100%}\n[is\x3d\x22waimai-mt/npm/r2x/module-container1_5_2/lib/container/index\x22]{position:relative}\n[is\x3d\x22waimai-mt/pages/index/components/mt-back/mt-back\x22]{-webkit-box-flex:0;-webkit-flex:0 0 auto;flex:0 0 auto}\n[is\x3d\x22zhenguo/components/miniprogram-recycle-view/recycle-item\x22]{display:inline-block}\n[is\x3d\x22zhenguo/components/miniprogram-recycle-view/recycle-view\x22]{display:block;width:100%}\n[is\x3d\x22zhenguo/subpackage/products/search/components/cities\x22]{height:100%}\n[is\x3d\x22zhenguo/subpackage/products/search/components/keyword\x22]{height:100%}\n",])();setCssToHead([],undefined,{path:"./free-novel/app.wxss"})();;;}var __subPageFrameEndTime__=Date.now();__subPageFrameReady__('/free-novel/');$gwx99_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx99_XC_0 || [];
function gz$gwx99_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx99_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx99_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx99_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'goToNovel'])
Z([3,'width: 750rpx;height: 300rpx;line-height: 300rpx;text-align: center;'])
Z([3,'去小说261938 单卷~~'])
Z([3,'goToNovel2'])
Z(z[1])
Z([3,'去小说269915 多卷~~'])
Z([3,'goToIndex'])
Z(z[1])
Z([3,'去小说首页'])
})(__WXML_GLOBAL__.ops_cached.$gwx99_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx99_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx99_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx99_XC_0=true;
var x=['./free-novel/pages/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx99_XC_0_1()
var oB=_mz(z,'view',['bindtap',0,'style',1],[],e,s,gg)
var xC=_oz(z,2,e,s,gg)
_(oB,xC)
_(r,oB)
var oD=_mz(z,'view',['bindtap',3,'style',1],[],e,s,gg)
var fE=_oz(z,5,e,s,gg)
_(oD,fE)
_(r,oD)
var cF=_mz(z,'view',['bindtap',6,'style',1],[],e,s,gg)
var hG=_oz(z,8,e,s,gg)
_(cF,hG)
_(r,cF)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx99_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx99_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['free-novel/pages/index.wxml'] = [$gwx99_XC_0, './free-novel/pages/index.wxml'];else __wxAppCode__['free-novel/pages/index.wxml'] = $gwx99_XC_0( './free-novel/pages/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['free-novel/pages/index.wxss'] = setCssToHead([],undefined,{path:"./free-novel/pages/index.wxss"});
}$gwx99_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx99_XC_1 || [];
function gz$gwx99_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx99_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx99_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx99_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showInfo']])
Z([3,'goToNovel'])
Z([3,'login-btn'])
Z([a,[[7],[3,'loginStatus']]])
})(__WXML_GLOBAL__.ops_cached.$gwx99_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx99_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx99_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx99_XC_1=true;
var x=['./free-novel/pages/jump.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx99_XC_1_1()
var cI=_v()
_(r,cI)
if(_oz(z,0,e,s,gg)){cI.wxVkey=1
var oJ=_n('view')
_rz(z,oJ,'bindtap',1,e,s,gg)
var lK=_n('view')
_rz(z,lK,'class',2,e,s,gg)
var aL=_oz(z,3,e,s,gg)
_(lK,aL)
_(oJ,lK)
_(cI,oJ)
}
else{cI.wxVkey=2
var tM=_n('view')
_(cI,tM)
}
cI.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx99_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx99_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['free-novel/pages/jump.wxml'] = [$gwx99_XC_1, './free-novel/pages/jump.wxml'];else __wxAppCode__['free-novel/pages/jump.wxml'] = $gwx99_XC_1( './free-novel/pages/jump.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['free-novel/pages/jump.wxss'] = setCssToHead([".",[1],"login-btn{align-items:center;background-image:-webkit-linear-gradient(left top,#ffd000,#ffbd00);border:none;border-radius:",[0,18],";color:#222;display:inline-flex;font-size:",[0,32],";height:",[0,90],";justify-content:center;line-height:",[0,90],";margin:",[0,180]," ",[0,45]," ",[0,24],";opacity:.9;width:",[0,660],"}\n",],undefined,{path:"./free-novel/pages/jump.wxss"});
}$gwx99_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx99_XC_2 || [];
function gz$gwx99_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx99_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx99_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx99_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showInfo']])
Z([3,'login-info'])
Z([a,[[6],[[7],[3,'info']],[3,'title']]])
Z([3,'retry-info'])
Z([a,[[6],[[7],[3,'info']],[3,'tip']]])
Z([3,'login'])
Z([3,'login-btn'])
Z([a,[[6],[[7],[3,'info']],[3,'btnText']]])
Z(z[1])
Z([3,'margin-top: 200rpx;'])
Z([a,[3,' '],[[7],[3,'loginStatus']],[3,' ']])
})(__WXML_GLOBAL__.ops_cached.$gwx99_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx99_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx99_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx99_XC_2=true;
var x=['./free-novel/pages/login.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx99_XC_2_1()
var bO=_v()
_(r,bO)
if(_oz(z,0,e,s,gg)){bO.wxVkey=1
var oP=_n('view')
var xQ=_n('view')
_rz(z,xQ,'class',1,e,s,gg)
var oR=_oz(z,2,e,s,gg)
_(xQ,oR)
_(oP,xQ)
var fS=_n('view')
_rz(z,fS,'class',3,e,s,gg)
var cT=_oz(z,4,e,s,gg)
_(fS,cT)
_(oP,fS)
var hU=_mz(z,'view',['bindtap',5,'class',1],[],e,s,gg)
var oV=_oz(z,7,e,s,gg)
_(hU,oV)
_(oP,hU)
_(bO,oP)
}
else{bO.wxVkey=2
var cW=_mz(z,'view',['class',8,'style',1],[],e,s,gg)
var oX=_oz(z,10,e,s,gg)
_(cW,oX)
_(bO,cW)
}
bO.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx99_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx99_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['free-novel/pages/login.wxml'] = [$gwx99_XC_2, './free-novel/pages/login.wxml'];else __wxAppCode__['free-novel/pages/login.wxml'] = $gwx99_XC_2( './free-novel/pages/login.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['free-novel/pages/login.wxss'] = setCssToHead([".",[1],"login-info{font-size:",[0,36],"}\n.",[1],"login-info,.",[1],"retry-info{height:",[0,90],";line-height:",[0,90],";margin-top:",[0,90],";text-align:center;width:",[0,750],"}\n.",[1],"retry-info{font-size:",[0,28],"}\n.",[1],"login-btn{align-items:center;background-image:-webkit-linear-gradient(left top,#ffd000,#ffbd00);border:none;border-radius:",[0,18],";color:#222;display:inline-flex;font-size:",[0,32],";height:",[0,90],";justify-content:center;line-height:",[0,90],";margin:",[0,60]," ",[0,45]," ",[0,24],";opacity:.9;width:",[0,660],"}\n",],undefined,{path:"./free-novel/pages/login.wxss"});
}